# What the equipment can do

## Recovering energy on a semi

**Trailer auxiliaries.** [BPW ePower](https://www.bpw.de/en/products/axle-running-gears/epower) supplies a buffer battery for trailer refrigeration. The [BPW axle guide, §2.8.5, printed p. 81](https://www.bpw.de/fileadmin/user_upload/Produkte/Running%20gears%20for%20commercial%20vehicles_AxleGuide_BPW_2024_en_BPW-AG36052401e.pdf#page=82) specifies two generators at 5.5 kW nominal and 8 kW maximum each. That gives **11 kW nominal and 16 kW maximum** at the generators. The battery charge limit and the total mechanical braking force at the tires are separate quantities.

**Traction battery.** [Daimler Truck’s Arlberg test](https://www.daimlertruck.com/en/newsroom/pressrelease/electric-semitrailer-tractor-in-the-alps-40-tons-eactros-crosses-the-arlberg-pass-in-tyrol-52075592) reports about 180 kWh recovered over a 111 km tour with a 40-tonne eActros 300 tractor and semitrailer. The route included 2,300 m of climbing and grades up to 13%. The trip total gives neither the recovery on any single descent nor the sustainable braking power.

## When the battery limits charging

- The [Freightliner eCascadia driver’s manual, pp. 11.2–11.3](https://dtnacontent-dtna.prd.freightliner.com/content/dam/public/dtna-servicelit/dtna/pdfs/en_us/freightliner/drivers-manuals/eCascadia%20Driver%27s%20Manual.pdf#page=145) describes running the A/C compressor, pumps and fans to consume power when the battery limits charging. It also warns that a fully charged battery precludes regeneration and that descent control can fall short on steep grades.
- [DAF’s XD Electric data sheet, p. 2](https://www.daf.com/-/media/files/document-library/infosheets/electric/daf-xd-electric-infosheet-xde-en-556205.pdf#page=2) describes a brake resistor for combination vehicles when storage capacity runs out. DAF gives no continuous resistor rating there.

For an independent example, [Danotherm’s WHBSA data sheet](https://www.danotherm.com/download/18.1e8fb7dd17f7bc35ec6d712/1648129324697/WHBSA.pdf#page=3) defines four different duties on p. 3. The [790 mm column of Table 5, p. 6](https://www.danotherm.com/download/18.1e8fb7dd17f7bc35ec6d712/1648129324697/WHBSA.pdf#page=6) gives all four for the **same WHBSA 200.790**.

| Permitted duty under the specified cooling conditions | Electrical power dissipated |
| --- | ---: |
| 10 seconds per minute, cool before the first cycle | 400 kW |
| 15 seconds per minute, cool before the first cycle | 364 kW |
| One exceptional 12-minute descent per day at most | 253 kW |
| Continuous | 119 kW |

The resistor weighs 51 kg dry. With 50% glycol in water and a 20 °C coolant temperature rise, the table lists 320 L/min at 253 kW and 150 L/min at 119 kW. The vehicle still has to reject the heat from that coolant. Neither manufacturer's sheet identifies this component as DAF's installed part.

## Fans and impellers

**Loading the engine.** A [compression-release brake](https://www.cummins.com/en-na/components/engine-braking-valvetrain/support/how-an-engine-brake-works) makes the wheels drive the engine as an air compressor. The [Cummins X15 Performance Series brochure, p. 4](https://mart.cummins.com/imagelibrary/data/assetfiles/0033023.pdf#page=4) gives over 450 braking hp at 1,500 rpm and up to 600 at 2,100 rpm. Those are engine ratings. The [300 kW comparison](README.md#where-does-the-energy-go-with-a-jake-brake) assumes a wheel-side value without assigning it to this engine.

**Turning a fan for its drag.** Detroit Diesel’s [DDEC VI manual, Engine Fan Braking, pp. 5-39 and 5-56](https://moodle.csrdn.qc.ca/pluginfile.php/354697/mod_folder/content/0/DDECVI%20Aplication_Installation%20Manual.pdf#page=268) describes engaging the cooling fan at high engine-brake settings. The fan can absorb another 20–40 hp (15–30 kW). This load is mechanical. If a measured wheel-braking figure already includes the fan, adding it again would double-count it.

**Cooling a resistor grid.** In the [Komatsu 860E-1K mining truck, p. 9](https://www.komatsu.com/content/dam/komatsu/sales-and-marketing-documents/brochures/trucks/860e/860e-1k-aess791-02.pdf#page=9), the wheel motors generate into an 18-element grid. A blower carries away the heat. Komatsu specifies up to 3,469 kW for the retarding system. The blower itself does not have to absorb 3,469 kW. For a highway example, [Daimler Truck’s eActros 600 specifications, p. 31](https://docmaster.supplier.daimlertruck.com/DMPublic/de/doc/ALD00001538.2024-05.EN.pdf#page=31) list a brake resistor without specifying its rating.

**Two fans turning opposite ways.** In a [Dresden test rig, pp. 2–5](https://www.fan2025.org/archives/fan2015/papers/fp-pdf-48-HEINRICH.pdf#page=2), the inner and outer parts of one motor each drove a fan. The second fan reduced swirl and increased static pressure. The motor torques oppose one another. Both rotors can still drive air the same way, so their axial thrusts can add. For grid cooling, compare pressure rise and flow through the actual restriction against fan power. A rearward jet would push the truck forward. The calculator assumes no net horizontal thrust.

**Two bladed wheels in coolant.** [Voith’s Aquatarder SWR, printed pp. 42–45](https://www.voith.com/corp-de/VT_PERSPECTIVES_01_12_EN.pdf#page=22) uses a shaft-driven rotor to accelerate coolant and a stationary second wheel to redirect it. The vehicle cooling system must reject the heat. This retarder can work alongside engine braking. It absorbs shaft power directly, so that share of braking never reaches the electrical bus.

## Winding and generator behavior

[Drive circuit basics, pp. 2–3](https://users.ece.utexas.edu/~valvano/Datasheets/StepperDriveBasic.pdf#page=2) derives the fixed-copper comparison for a stepper winding. At fixed mean turn length and copper resistivity, doubling the turns quadruples the resistance. At equal copper loss the current halves, preserving ampere-turns. Real windings can differ in fill, end-turn length and cooling.

The [maxon RE 40 catalogue, p. 163, rows 1, 4–6, 10 and 12](https://www.maxongroup.de/medias/sys_master/root/9398013394974/Cataloge-Page-EN-163.pdf) gives a small-machine comparison.

| Motor | Voltage | Nominal rpm | Terminal resistance | Torque constant | Max continuous current | Nominal torque |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 148867 | 24 V | 6,940 | 0.299 Ω | 30.2 mN·m/A | 6 A | 177 mN·m |
| 148877 | 48 V | 7,000 | 1.13 Ω | 60.3 mN·m/A | 3.17 A | 187 mN·m |

These are motor ratings. The catalogue gives no winding turn counts. [Maxon’s generator analysis, §§1.1–1.2](https://support.maxongroup.com/hc/en-us/articles/360004496254-maxon-Motors-as-Generators) explains why maximum current and maximum external power occur at different loads in the linear DC model. [Microchip, slides 8–11 and 17–18](https://ww1.microchip.com/downloads/en/devicedoc/regenerative%20braking%20of%20bldc%20motors.pdf#page=8) illustrates how a boost converter allows battery charging below the speed required by a passive rectifier.

## Road load

The [heavy-truck dynamics study, §2.2, equations 1–5 and Table 3](https://www.mdpi.com/1996-1073/15/7/2407) separates grade, drag, rolling resistance and wheel force. Its cargo cases use a rolling coefficient of 0.006. The [EPA GEM v3.5.1 guide, Table 13](https://www.epa.gov/sites/default/files/2020-12/documents/420b20055.pdf#page=16) gives 6.0 m² as a baseline drag area for a Class 8 high-roof sleeper hauling a long box trailer. The 80,000 lb example combines these assumptions with still air at 1.2 kg/m³. Actual truck mass, tires, air density and wind can change the result.
