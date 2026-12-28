# Can a generator slow a runaway semi?

An 80,000 lb tractor-trailer is already doing 60 mph down a 6% grade. Can we bring it back to 30 mph, hold it there, and charge the auxiliary battery with as much of the braking energy as the bank can accept? We can dissipate the rest as heat.

**A retarder that easily holds 30 mph can still let this truck accelerate at 60.** In the example below, the truck needs 445 kW of mechanical braking just to stay at 60 mph. With 300 kW available it picks up speed. With 500 kW available and enough wheel force, it reaches 30 mph after about 1.30 miles.

These are calculations for a hypothetical rig. They do not establish a safe descent speed, a component rating or the braking performance of a particular vehicle. The baseline gives no credit for service brakes or engine braking. [The Jake brake comparison](#where-does-the-energy-go-with-a-jake-brake) adds engine braking as a separate mechanical load.

- Download [descent.html](descent.html) using GitHub’s **Download raw file** button and open the saved file in a browser. The calculator works offline. Its second experiment lets you vary road speed and winding turns.
- [Equations and checks](model.md) give the assumptions, energy balance and reproduction procedure.
- [Equipment and primary sources](evidence.md) cover the BPW generator axle, an Alpine semi test, real full-battery strategies, a liquid-cooled brake resistor and winding data.

The August 7, 2025 question was about sustaining braking on a descent and choosing between more turns and heavier wire. The August 20 question asked whether a generator could absorb a short impulse the way a starter motor delivers one. The examples below use new assumptions to investigate those questions.

## Slowing down on the grade

Gravity pulls the combination downhill with 21.31 kN (4,791 lbf). At 60 mph the tires and still air take 4.72 kN of that. The retarder has to exert the remaining 16.59 kN to hold speed. To slow down it must exert more.

Suppose the retarder can deliver up to 26 kN at the tires. Give the electrical system enough capacity to accept the output and vary the mechanical power limit. Apply the greatest available retarding force until the truck reaches 30 mph.

| Wheel power limit | Time from 60 to 30 mph | Road distance | Work at wheels | Into bank | Into resistor |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 300 kW | Accelerates at first | — | — | — | — |
| 450 kW | 248.82 s | 3.698 mi | 30.840 kWh | 0.691 kWh | 27.065 kWh |
| 500 kW | 96.00 s | 1.296 mi | 12.755 kWh | 0.267 kWh | 11.213 kWh |
| 600 kW | 62.95 s | 0.792 mi | 8.927 kWh | 0.175 kWh | 7.860 kWh |

Why does the weaker brake absorb so much more energy for the same change in speed? **The truck has farther to fall.** At 450 kW it starts with less than 5 kW to spare and travels almost three extra miles compared with the 600 kW case. Gravity keeps supplying energy over that whole distance.

The bank in this example can accept 10 kW with at least 1 kWh of room. We assume 90% conversion from the wheels to the electrical bus. The remaining 10% of wheel work heats the drivetrain, generator and electronics. The last two columns cover only the slowdown.

## When the bank fills

The resistor gives the generator a load even with a full battery. This works only up to the electrical and thermal limits of the whole path.

At 500 kW of mechanical braking, 450 kW reaches the bus. A bank accepting 10 kW leaves **440 kW** for dissipation. When it fills, the system needs to dissipate all 450 kW to maintain the same braking power.

Try a smaller 395 kW dump load and leave just 0.01 kWh of room in the bank. The two loads initially accept a combined 405 kW, equivalent to 450 kW at the wheels. The truck begins slowing. After 3.6 seconds the bank fills at about 59.96 mph. The 395 kW load alone permits only 438.89 kW at the wheels. **The truck starts gaining speed again.** Counting all the energy the bank could store over a trip would miss this failure.

[BPW's ePower axle](evidence.md#recovering-energy-on-a-semi) already charges a buffer battery for trailer refrigeration. Its two generators together top out at 16 kW. That is useful auxiliary power but far below the scale of this example. [DAF uses a brake resistor](evidence.md#when-the-battery-limits-charging) on electric combinations when storage is unavailable. A resistor rated for a brief 400 kW pulse may have a continuous rating of just 119 kW, as the Danotherm example shows.

## Holding speed for six miles

| Constant speed | Retarding force | Wheel power | Time | Work at wheels |
| ---: | ---: | ---: | ---: | ---: |
| 30 mph | 18.53 kN | 248.57 kW | 12 min | 49.71 kWh |
| 60 mph | 16.59 kN | 445.03 kW | 6 min | 44.50 kWh |

These runs each start at the stated speed. At 30 mph the air does less braking. The generator must therefore exert about 12% more torque in the same gear even though it absorbs 44% less power. With constant flux and winding resistance the copper generates about 25% more heat per second. Temperature rise also depends on cooling and time. A lower gear can spin the generator faster and reduce the required shaft torque, subject to speed and voltage limits.

## Where does the energy go with a Jake brake?

Imagine blowing the cooling air straight up. The generator still brakes the wheels. At 60 mph, taking 145 kW off the driveline at the wheels exerts about **1,216 lbf** of retarding force even with zero horizontal thrust from the fan. An electrical load keeps current flowing through the generator. The fan can spend a small share of that power moving air across a resistor grid.

In the [calculator](descent.html), compare **500 kW example** with **Jake + generator**. Both have 500 kW available at the wheels and share the same 26 kN tire limit. In the second case, up to 300 kW comes from the engine brake and 200 kW from the generator. The 300 kW is an illustrative wheel-side limit held constant for this comparison. Actual braking varies with engine speed and gear.

First reserve enough generator power for what the bank can accept. Then use the Jake brake for as much of the remaining demand as possible. Only the shortfall requires generating electricity to dissipate in the resistor.

| Operating point | Total wheel demand | Resistor with 10 kW charging | Resistor with full bank |
| --- | ---: | ---: | ---: |
| Hold 60 mph | 445.03 kW | 120.53 kW | 130.53 kW |
| Start slowing at 60 mph | 500.00 kW | 170.00 kW | 180.00 kW |
| Hold 30 mph | 248.57 kW | 0 kW | 0 kW |

At 60 mph, only 54.97 kW of the initial 500 kW reduces kinetic energy. At 30 mph the generator can draw just 11.11 kW at the wheels to charge the bank at 10 kW. The engine absorbs the remaining 237.46 kW. Once the bank fills, the engine takes all 248.57 kW if available.

Both runs reach 30 mph in 96 seconds and put 1 kWh into the bank over six miles. The resistor heat falls from **45.56 to 4.01 kWh**. The engine brake now absorbs 46.16 kWh and the generator incurs less conversion loss. With a full bank from the start, the assisted run sends 4.28 kWh to the resistor.

### Two ways to put 180 kW into air

A kilogram of dry air warmed by 50 °C carries away about 50 kJ. To put that much energy into the same mass as directed motion alone, starting from rest, it would have to reach **317 m/s**. An air-cooled grid could reject 180 kW with about **3.58 kg/s** of air at that temperature rise. The fan has to overcome the pressure drop through the grid. Its electrical rating depends on the airflow, ducting and efficiency.

[Fan, impeller and truck examples](evidence.md#fans-and-impellers) show how a cooling fan can itself add braking, how a pair of bladed wheels can absorb power in coolant, and why counter-rotation is optional here. [The power balance](model.md#sharing-the-load-with-a-jake-brake) gives the assumptions behind the comparison.

## A starter motor in reverse

Could a generator absorb a large impulse in a short time, the way a starter delivers one?

Consider a **prescribed** uniform slowdown from 60 to 30 mph in ten seconds on this grade. The truck covers 201.17 m. Its momentum decreases by 487 kN·s. Gravity, rolling resistance and drag also contribute to the net impulse. The brakes together have to exert 65.26 kN initially, rising to 67.20 kN as drag falls.

Initial braking power is **1.75 MW**, average power is 1.33 MW, and total wheel work is only **3.70 kWh**. The 26 kN retarder in the first example cannot do this alone. A machine rated for a short pulse may also overheat on a twelve-minute descent even at much lower power.

## More turns or thicker wire?

Imagine two identical coils sharing the same magnetic field. Each carries 50 A. In series the terminals deliver 50 A at twice one coil's voltage. In parallel they deliver 100 A at one coil's voltage. Each conductor still carries 50 A. The shaft feels the same torque and the copper produces the same heat when the external load is matched to each connection.

The same comparison works for rewinding a fixed space with twice as many turns. Assume the same copper fill, mean turn length, flux, speed and copper temperature.

| After doubling the turns | Relative to the original winding |
| --- | ---: |
| Wire length | 2× |
| Conductor cross section | ½× |
| Resistance | 4× |
| Generated voltage | 2× |
| Torque per ampere | 2× |
| Current for the same torque | ½× |
| Resistive heating at that torque | 1× |

The turns trade current against voltage. With a simple rectifier feeding a battery, more turns can start charging at **lower** rpm. At high speed voltage limits may intervene. A controlled converter changes the range of speeds and loads that can be used. The same external resistor or battery will not necessarily produce the same torque after rewinding.

### Braking torque and recovered power

In a simple fixed-field DC generator at constant speed, induced voltage is E and winding resistance is R. Current I produces braking torque proportional to I. Electrical power leaving the terminals is I(E − IR). The largest terminal power in this idealized model occurs at I = E/(2R). At the theoretical short-circuit point I = E/R, the current is greater but the terminal voltage is zero. All the converted power heats the winding. Real current, saturation and temperature limits may intervene much earlier. This is a limiting case for the equations, not a test procedure.

## What would settle the design question?

- Measure the available shaft torque versus rpm, gear ratio, wheel radius, axle load and tire grip. For a cylindrical air gap of radius r and active length L, uniform average tangential stress gives torque 2πr²L times that stress. What stress can the magnetic circuit and winding sustain?
- Measure allowable current versus time and initial temperature. Separate winding losses, other conversion losses and the heat carried away by the resistor coolant.
- Obtain charge acceptance versus battery temperature and state of charge, including the converter and wiring limits. Check the full-bank case from the top of the grade.
- Check the duration of each power rating and what happens when a thermal limit, gear change, loss of grip or unavailable electrical load reduces retarding force. Actual vehicle assessment requires the full braking system and its controls.
