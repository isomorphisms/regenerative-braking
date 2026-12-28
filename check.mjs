// Run with Node.js 18 or later. Read the actual calculator, without installing packages.
import {readFileSync} from 'node:fs';
import {runInNewContext, Script} from 'node:vm';
import assert from 'node:assert/strict';

const page = readFileSync(new URL('./descent.html', import.meta.url), 'utf8');
const [source, ui] = Array.from(page.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g), m => m[1]);
new Script(source + '\n' + ui);
const {steady, uniform_slowdown, descent} =
  runInNewContext(source + '\n({steady, uniform_slowdown, descent})');
const rig = {wheel_kw:500, force_kn:26, charge_kw:10, room_kwh:1, dump_kw:550};
const close = (actual, expected, tolerance = 1e-6) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, actual + ' differs from ' + expected);

const slow = steady(30), fast = steady(60);
close(slow.power_kw, 248.567527);
close(fast.power_kw, 445.032782);
close(slow.work_kwh, 49.713505);
close(fast.work_kwh, 44.503278);
close(slow.copper, 1.247857);
for (let speed = 15; speed <= 65; speed++) {
  const base = steady(speed);
  for (let i = 10; i <= 40; i++) {
    const n = i / 20, wound = steady(speed, n);
    close(wound.voltage / base.voltage, n);
    close(wound.current / base.current, 1 / n);
    close(wound.resistance, n * n);
    close(wound.copper, base.copper);
    close(wound.work_kwh, base.power_kw * 6 / speed);
  }
}

const pulse = uniform_slowdown(10);
close(pulse.first_kw, 1750.364832);
close(pulse.last_kw, 901.233552);
close(pulse.work_kwh, 3.700867);
close(pulse.distance, 201.168);
close(pulse.impulse_kn_s, 486.657439);
assert.ok(pulse.last_kn > pulse.first_kn && pulse.first_kn > rig.force_kn);

// Independently integrate in speed instead of time. Only valid for a monotone
// slowdown with the full requested braking available and room left in the bank.
function integral(wheel_kw) {
  const dv = 13.4112 / 100000;
  let seconds = 0, metres = 0, joules = 0;
  for (let i = 0; i < 100000; i++) {
    const v = 13.4112 + (i + 0.5) * dv;
    const force = Math.min(26000, 1000 * wheel_kw / v);
    const net = force - (19181.82111865334 - 3.6 * v * v);
    assert.ok(net > 0);
    const dt = 36287.3896 * dv / net;
    seconds += dt;
    metres += v * dt;
    joules += force * v * dt;
  }
  return {seconds, metres, work:joules / 3600000};
}

function balance(state) {
  const v = state.speed_mph * 0.44704;
  const kinetic_drop = 36287.3896 * (26.8224 ** 2 - v ** 2) / 2;
  const from_grade = 19181.82111865334 * state.metres;
  close(state.wheel_kwh, (from_grade + kinetic_drop) / 3600000 - state.drag_kwh, 0.00002);
  close(state.wheel_kwh, state.jake_kwh + state.bank_kwh + state.dump_kwh + state.loss_kwh);
  close(state.loss_kwh, (state.wheel_kwh - state.jake_kwh) * 0.1);
  assert.ok(state.jake_kwh >= 0 && state.jake_kwh <= state.wheel_kwh + 1e-9);
  assert.ok(state.bank_kwh >= 0 && state.dump_kwh >= -1e-10);
}

for (const wheel_kw of [450, 500, 600]) {
  const expected = integral(wheel_kw);
  const run = descent({...rig, wheel_kw});
  assert.equal(run.status, 'held');
  close(run.metres, 9656.064);
  close(run.filled_at.seconds, 360);
  close(run.bank_kwh, 1);
  const hit = run.reached_at;
  close(hit.seconds, expected.seconds, 0.0001);
  close(hit.metres, expected.metres, 0.001);
  close(hit.wheel_kwh, expected.work, 0.00001);
  close(hit.bank_kwh, hit.seconds / 360);
  close(hit.dump_kwh, 0.9 * expected.work - hit.bank_kwh, 0.00001);
  close(run.wheel_kwh - hit.wheel_kwh, (run.metres - hit.metres) * slow.force_kn / 3600);
  for (const state of [hit, run.filled_at, run]) balance(state);
  console.log(wheel_kw + ' kW', hit.seconds.toFixed(3) + ' s', (hit.metres / 1609.344).toFixed(3) + ' mi');
}

const weak = descent({...rig, wheel_kw:300});
assert.equal(weak.status, 'cannot_slow');
close(weak.margin_kw, -145.032782);
close(weak.metres, 0);
const short = descent({...rig, force_kn:17});
assert.equal(short.status, 'grade_ended');
assert.equal(short.reached_at, null);
close(short.metres, 9656.064);
balance(short);

const early = descent({...rig, room_kwh:0.01, dump_kw:395});
assert.equal(early.status, 'cannot_slow');
close(early.seconds, 3.6);
close(early.speed_mph, 59.958008);
close(early.metres, 96.527, 0.001);
close(early.bank_kwh, 0.01);
close(early.dump_kwh, 0.395);
balance(early);
const late = descent({...rig, room_kwh:10, charge_kw:250, dump_kw:200});
assert.equal(late.status, 'cannot_hold');
assert.ok(late.reached_at.seconds < late.filled_at.seconds);
close(late.margin_kw, 200 / 0.9 - slow.power_kw);
balance(late);

const full = descent({...rig, room_kwh:0});
assert.equal(full.status, 'held');
close(full.bank_kwh, 0);
close(full.dump_kwh, full.wheel_kwh * 0.9);
const only_bank = descent({...rig, charge_kw:500, room_kwh:60, dump_kw:0});
assert.equal(only_bank.status, 'held');
close(only_bank.dump_kwh, 0);
close(only_bank.bank_kwh, full.dump_kwh);
for (const change of [{charge_kw:0, dump_kw:0}, {force_kn:0}, {wheel_kw:0}]) {
  const stopped = descent({...rig, ...change});
  assert.equal(stopped.status, 'cannot_slow');
  close(stopped.wheel_kwh, 0);
}
// Same 500 kW total cap and 26 kN of tire force as the unassisted run.
// Engine power is outside the electrical path, including when the bank fills.
const paired = {...rig, wheel_kw:200, jake_kw:300, dump_kw:180};
for (const room_kwh of [1, 0.01, 0]) {
  const run = descent({...paired, room_kwh});
  const hit = run.reached_at;
  assert.equal(run.status, 'held');
  close(hit.seconds, full.reached_at.seconds);
  close(run.wheel_kwh, full.wheel_kwh);
  close(run.bank_kwh, room_kwh);
  close(run.peak_dump_kw, room_kwh === 1 ? 170 : 180);
  close(hit.jake_kwh, 300 * hit.seconds / 3600);
  close(hit.bank_kwh, Math.min(room_kwh, hit.seconds / 360));
  close(hit.dump_kwh, 0.9 * (hit.wheel_kwh - hit.jake_kwh) - hit.bank_kwh);
  // After the slowdown the engine can carry all the uncollected work.
  close(run.dump_kwh, hit.dump_kwh);
  close(run.jake_kwh - hit.jake_kwh,
    run.wheel_kwh - hit.wheel_kwh - (run.bank_kwh - hit.bank_kwh) / 0.9);
  balance(hit);
  balance(run);
  if (room_kwh) {
    balance(run.filled_at);
    close(run.filled_at.seconds, room_kwh * 360);
  }
}
const engine_only = descent({...paired, jake_kw:500, wheel_kw:0});
assert.equal(engine_only.status, 'held');
close(engine_only.jake_kwh, engine_only.wheel_kwh);
close(engine_only.bank_kwh + engine_only.dump_kwh + engine_only.loss_kwh, 0);
balance(engine_only);
const limited_generator = descent({...paired, charge_kw:500, room_kwh:100});
close(limited_generator.bank_kwh, 180 * limited_generator.seconds / 3600);
close(limited_generator.dump_kwh, 0);
balance(limited_generator);
// At the tire force limit the initial peak exceeds the first step average.
const force_limited = descent({...rig, jake_kw:300});
close(force_limited.peak_dump_kw, 0.9 * (26 * 26.8224 - 300) - 10);
const negligible_room = descent({...paired, room_kwh:1e-19, dump_kw:0, charge_kw:180});
assert.equal(negligible_room.status, 'cannot_slow');
close(negligible_room.peak_dump_kw, 0);
const shared = descent({...paired, force_kn:15});
assert.equal(shared.status, 'cannot_slow');
close(shared.margin_kw, 15 * 26.8224 - fast.power_kw);
// A 120 kW resistor can initially hold with extra bank acceptance, then fail.
const marginal = descent({...paired, dump_kw:120, charge_kw:15, room_kwh:0.015});
assert.equal(marginal.status, 'cannot_slow');
close(marginal.seconds, 3.6);
close(marginal.dump_kwh, 0.120);
close(marginal.jake_kwh, 0.300);
balance(marginal);

for (const bad of [NaN, Infinity, -1]) {
  assert.throws(() => descent({...rig, jake_kw:bad}), /nonnegative/);
  assert.throws(() => descent({...rig, charge_kw:bad}), /nonnegative/);
}
console.log('Passed winding, road load, pulse, distance, power, charge, saturation, Jake brake and energy checks.');
