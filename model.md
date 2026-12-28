# Reproducing the descent

The [calculator](descent.html) has the physics and controls in one file. Save it locally and open it in a browser. No server, network connection or installation is needed. From a checkout with Node.js 18 or later, run `node check.mjs` at the repository root. The [checks](check.mjs) read the same physics used by the calculator.

## The road and the wheels

Use metres, seconds, newtons and watts internally. The loaded combination weighs 80,000 lb, so the mass m is 36,287.3896 kg. Standard gravity g is 9.80665 m/s². The angle θ is arctan(0.06) because grade is drop divided by horizontal run. Six **road** miles give 9,656.064 m along the slope and about 578 m of vertical drop.

We use a rolling resistance coefficient of 0.006, air density 1.2 kg/m³ and drag area 6 m². [Road-load sources](evidence.md#road-load) give context for the numbers. Still air makes the speed relative to the air the same as speed along the road.

Take downhill as positive. Before applying the retarder, the net downhill force at speed v in m/s is

    F(v) = mg sin θ − 0.006 mg cos θ − ½ × 1.2 × 6 × v²
         = 19,181.8211 N − (3.6 kg/m) v².

A constant speed requires wheel braking power F(v) v. A 300 kW mechanical limit allows at most 22.37 kN at 30 mph and 11.18 kN at 60 mph, even if ample torque is available. The second figure leaves a net 5.41 kN downhill, or 0.149 m/s² of acceleration. A steady hold at one speed tells us little about the ability to recover from a higher speed.

## Choosing the instantaneous braking force

For the baseline, the wheel power cap limits the generator and the wheel force cap limits the total at the tires. They are independent inputs. The bus has two loads. The auxiliary bank gets priority up to its charge limit while it has room. The resistor can absorb the surplus up to its own limit. At fixed wheel-to-bus efficiency η = 0.90 the greatest available wheel force is

    minimum of
        wheel force limit,
        wheel power limit / v,
        (available bank power + resistor power limit) / (η v).

Those terms have units of newtons. The division by η converts electrical acceptance back to mechanical input. With only a 10 kW bank and no dump load, 11.11 kW is the greatest wheel power this model can absorb while charging. A larger generator alone cannot fix that constraint.

Let B be the applied braking force. The acceleration is (F(v) − B) / m. Apply maximum B until reaching 30 mph, then apply F(v) to hold speed while possible. Stop at the first failure to slow or hold, or at six miles. No unmodeled brake supplies a shortfall. If a power deficit develops, the curve ends where it occurs. We do not extrapolate a runaway trajectory. The model never divides by zero speed.

For each interval, assign η times the wheel work first to the bank and then to the resistor. A full bank accepts zero. The following balances give independent checks.

    Wheel work = drop in kinetic energy + gravitational work − rolling work − drag work
    Wheel work = engine brake work + bank input + resistor heat + conversion losses

“Bank input” is energy delivered to the bank terminals. The model ignores internal battery loss. The fixed efficiency is an example, independent of the winding comparison. It is unsuitable for predicting real winding temperatures.

## Sharing the load with a Jake brake

The calculator treats the engine brake as a second mechanical load on the drivetrain. Its default is zero. Let G and J be the generator and engine limits in kW at the wheels. Let A be the bank acceptance in electrical kW, zero once full, and D the electrical dump capacity. At speed v in m/s, with shared force limit Fmax in kN,

    Available wheel kW = min(Fmax × v, J + min(G, (A + D) / η))

While slowing, request all available power. At the target speed, request only the power needed to hold it. If that exceeds capacity, stop the simulation. For a feasible request W in wheel kW,

    Bank input      = min(A, η G, η W)
    Engine brake    = min(J, W − bank input / η)
    Generator input = W − engine brake
    Resistor heat   = η × generator input − bank input
    Conversion loss = (1 − η) × generator input

This allocation maximizes charging first and minimizes resistor use second. It assumes continuously adjustable braking and immediate response. The two brakes share one force cap so adding a Jake brake cannot double available grip. The model omits gear changes, separate axle limits and thermal derating. Matching an engine catalogue rating to a road speed would require rpm, gearing, driveline losses and a brake curve.

The integrator applies the split to each step's work. The peak resistor load uses **instantaneous power at the start** of each step. Within a step the bank limit is fixed, and wheel power is constant or falls with speed. Splitting at battery saturation captures a possible jump in resistor load. The peak covers only simulated braking intervals. A run that fails at entry has no measured interval.

For the cooling estimate, dry air has [specific heat at constant pressure](https://power.larc.nasa.gov/docs/methodology/data/derived/met-derived-parameters/) of about 1.006 kJ/(kg·K). At a 50 K rise, heat removed per kg is 1.006 × 50 = 50.3 kJ/kg. Divide peak kW by 50.3 to get kg/s. The equal-energy speed from rest is √(2 × 50,300 J/kg) ≈ 317 m/s. This comparison ignores inlet velocity, compressibility and fan losses. It gives no thrust credit. Cooling auxiliaries are omitted from the bus loads. A blower fed from the bus would reduce the power left for the grid by its own draw.

## What the examples exercise

| Preset | Generator kW | Shared kN | Bank kW | Room kWh | Dump kW | Jake kW | Result |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| 500 kW example | 500 | 26 | 10 | 1 | 550 | 0 | Reaches 30 mph after 96.00 s. The bank fills at 360 s. Holds to the bottom. |
| 300 kW limit | 300 | 26 | 10 | 1 | 550 | 0 | Cannot slow at entry. Short by 145.03 kW at the wheels. |
| Bank fills early | 500 | 26 | 10 | 0.01 | 395 | 0 | Starts slowing but loses braking capacity after 96.53 m. |
| Loss at 30 mph | 500 | 26 | 250 | 10 | 200 | 0 | Reaches 30 mph. At 149.64 s the bank fills and the retarder falls 26.35 kW short. |
| Jake + generator | 200 | 26 | 10 | 1 | 180 | 300 | Same trajectory as 500 kW. Peak dump 170 kW. Total dump 4.013 kWh. |
| Jake + full bank | 200 | 26 | 10 | 0 | 180 | 300 | Same trajectory. Peak dump 180 kW. Total dump 4.279 kWh. |

In the first case the work to reach 30 mph is 12.755 kWh. Over the **whole** six miles it is 51.728 kWh, divided into 1.000 kWh to the bank, 45.555 kWh to the resistor and 5.173 kWh of conversion losses. The average over the full run does not give the peak required power.

## Numerical checks

The time calculation uses a midpoint update at intervals of up to 0.05 s. Bisection shortens a step at the first of three events, reaching the target speed, filling the bank or reaching the end of the grade. The fixed limits are assumed available for the whole event. In a real truck the cooling system and duty ratings have to justify that assumption.

The checks independently integrate the monotone slowdown in 100,000 equal **speed** intervals using dt = m |dv| / (B − F). Distance is the sum of v dt and wheel work is the sum of B v dt. For 450, 500 and 600 kW with 26 kN available, agreement must be within 0.0001 s and 0.001 m. These tolerances test arithmetic only. Road and component data are far less precise.

For the ten-second comparison, uniform deceleration a requires B = F(v) + ma. The work is the drop in kinetic energy plus the constant downhill pull after rolling resistance times distance, less the drag work 3.6 (v_start⁴ − v_end⁴) / (4a). This gives 2.71944 + 1.07188 − 0.09046 = 3.70086 kWh using rounded terms.

## Winding comparison

In the second experiment, take wheel force relative to the 60 mph reference as the shaft torque ratio q. The gear ratio and rolling radius stay fixed. For relative turn count n at fixed flux and equal copper volume, induced voltage scales as n times relative speed, current as q/n and resistance as n². Copper heating then scales as q². All 1,581 combinations on the two sliders are checked.

None of the example limits specify a production truck. A vehicle design needs measured torque and voltage envelopes, charge limits at the actual temperature and state of charge, axle-specific traction, cooling performance and integration with the service brakes. See the [equipment notes](evidence.md) for the limits that manufacturers do publish.
