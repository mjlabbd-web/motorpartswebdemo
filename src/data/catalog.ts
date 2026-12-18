import { MotorPart, PartCategory, VehicleOption, VehicleSelection } from '../types/store';

export const HERO_IMAGE = '/src/assets/images/hero_v8_engine_studio_1797616557701.jpg';
export const STORY_IMAGE = '/src/assets/images/story_us_foundry_hub_1797616558072.jpg';

export const CATEGORIES: PartCategory[] = [
  'All Parts',
  'Braking',
  'Engine & Intake',
  'Suspension',
  'Ignition & Electrical',
  'Exhaust & Cooling',
  'Lighting',
];

export const FREE_SHIPPING_THRESHOLD = 149;

export const VEHICLE_OPTIONS: VehicleOption[] = [
  {
    make: 'Ford',
    model: 'F-150',
    years: ['2024', '2023', '2022', '2021', '2020', '2019', '2018'],
    engines: ['3.5L EcoBoost V6', '5.0L Coyote V8', '2.7L EcoBoost V6'],
  },
  {
    make: 'Ford',
    model: 'Mustang GT',
    years: ['2024', '2023', '2022', '2021', '2020', '2019', '2018'],
    engines: ['5.0L Coyote V8'],
  },
  {
    make: 'Chevrolet',
    model: 'Silverado 1500',
    years: ['2024', '2023', '2022', '2021', '2020', '2019'],
    engines: ['5.3L EcoTec3 V8', '6.2L EcoTec3 V8', '3.0L Duramax I6'],
  },
  {
    make: 'Chevrolet',
    model: 'Camaro SS',
    years: ['2024', '2023', '2022', '2021', '2020', '2019', '2018'],
    engines: ['6.2L LT1 V8'],
  },
  {
    make: 'RAM',
    model: '1500',
    years: ['2024', '2023', '2022', '2021', '2020', '2019'],
    engines: ['5.7L HEMI V8', '3.6L Pentastar V6'],
  },
  {
    make: 'Jeep',
    model: 'Wrangler JL',
    years: ['2024', '2023', '2022', '2021', '2020', '2019', '2018'],
    engines: ['3.6L Pentastar V6', '2.0L Turbo I4'],
  },
  {
    make: 'Dodge',
    model: 'Challenger R/T',
    years: ['2023', '2022', '2021', '2020', '2019', '2018'],
    engines: ['5.7L HEMI V8', '6.4L 392 HEMI V8'],
  },
  {
    make: 'Toyota',
    model: 'Tundra',
    years: ['2024', '2023', '2022', '2021', '2020', '2019'],
    engines: ['3.4L i-FORCE V6', '5.7L i-FORCE V8'],
  },
];

export const MOTOR_PARTS: MotorPart[] = [
  {
    id: 'tl-bk-604',
    sku: 'TL-BK-604F',
    brand: 'Torchline Track',
    name: '6-Piston Slotted Big Brake Kit',
    category: 'Braking',
    shortSpec: '14.2" two-piece vented rotors · Forged monoblock calipers',
    description:
      'CNC-machined from 6061-T6 forged aluminum billet, our flagship front brake upgrade eliminates fade under heavy towing or repeated highway stops. Supplied with directional curved-vane slotted rotors, stainless braided DOT lines, and low-dust ceramic street/strip pads.',
    price: 1289,
    availability: 'In Stock',
    stockCount: 14,
    dispatchHub: 'Detroit, MI',
    warranty: '3-Year / 36,000 mi',
    weightLbs: 48.5,
    image: '/src/assets/images/product_brake_kit_1797616556988.jpg',
    imageAlt: 'Slotted ventilated brake rotor with vermilion-anodized 6-piston caliper',
    featured: true,
    variants: [
      { id: 'vermilion', label: 'Signal Vermilion', finishNote: 'Hard-anodized matte finish', priceDelta: 0 },
      { id: 'obsidian', label: 'Obsidian Graphite', finishNote: 'Thermal ceramic coating', priceDelta: 40 },
    ],
    specs: [
      { label: 'Rotor Diameter', value: '360 mm (14.2 in)' },
      { label: 'Rotor Thickness', value: '32 mm directional vented' },
      { label: 'Caliper Material', value: 'Forged 6061-T6 billet aluminum' },
      { label: 'Pad Compound', value: 'Ceramic carbon GG rated' },
      { label: 'Minimum Wheel Size', value: '18 in cleared barrel' },
      { label: 'Torque Spec (Bracket)', value: '125 ft-lbs' },
    ],
    compatibility: [
      { make: 'Ford', model: 'F-150', yearFrom: 2018, yearTo: 2024, engines: ['3.5L EcoBoost V6', '5.0L Coyote V8', '2.7L EcoBoost V6'] },
      { make: 'Ford', model: 'Mustang GT', yearFrom: 2018, yearTo: 2024, engines: ['5.0L Coyote V8'] },
      { make: 'Chevrolet', model: 'Silverado 1500', yearFrom: 2019, yearTo: 2024, engines: ['5.3L EcoTec3 V8', '6.2L EcoTec3 V8'] },
      { make: 'Chevrolet', model: 'Camaro SS', yearFrom: 2018, yearTo: 2024, engines: ['6.2L LT1 V8'] },
    ],
  },
  {
    id: 'tl-in-312',
    sku: 'TL-IN-312A',
    brand: 'Torchline Air',
    name: 'Mandrel-Bent Cold Air Intake System',
    category: 'Engine & Intake',
    shortSpec: '3.5" brushed aluminum tube · Dry-flow washable cone filter',
    description:
      'Engineered on our flow bench to reduce intake tract restriction by 31% compared to factory corrugated plastic boxes. Features TIG-welded sensor bungs, EPDM silicone couplers, and a powder-coated steel heat shield that seals directly against the hood liner.',
    price: 349,
    availability: 'In Stock',
    stockCount: 32,
    dispatchHub: 'Dallas, TX',
    warranty: 'Lifetime Filter Warranty',
    weightLbs: 9.2,
    image: '/src/assets/images/product_cold_air_intake_1797616558287.jpg',
    imageAlt: 'Brushed aluminum cold air intake pipe with conical filter and black heat shield',
    featured: true,
    variants: [
      { id: 'brushed', label: 'Brushed Aluminum', finishNote: 'Raw clear-anodized tube', priceDelta: 0 },
      { id: 'wrinkle', label: 'Wrinkle Black', finishNote: 'Heat-rejecting powder coat', priceDelta: 25 },
    ],
    specs: [
      { label: 'Tubing Diameter', value: '89 mm (3.5 in) 6063 aluminum' },
      { label: 'Airflow Gain', value: '+31% CFM vs OEM box' },
      { label: 'Filter Media', value: '6-layer oil-free synthetic cotton' },
      { label: 'Estimated Gain', value: '+14 HP / +18 lb-ft (dyno)' },
      { label: 'CARB Status', value: '50-State Street Legal (EO Pending)' },
      { label: 'Install Time', value: '45 minutes · bolt-on' },
    ],
    compatibility: [
      { make: 'Ford', model: 'F-150', yearFrom: 2018, yearTo: 2024, engines: ['3.5L EcoBoost V6', '5.0L Coyote V8'] },
      { make: 'RAM', model: '1500', yearFrom: 2019, yearTo: 2024, engines: ['5.7L HEMI V8'] },
      { make: 'Dodge', model: 'Challenger R/T', yearFrom: 2018, yearTo: 2023, engines: ['5.7L HEMI V8', '6.4L 392 HEMI V8'] },
      { make: 'Toyota', model: 'Tundra', yearFrom: 2019, yearTo: 2024, engines: ['3.4L i-FORCE V6', '5.7L i-FORCE V8'] },
    ],
  },
  {
    id: 'tl-su-880',
    sku: 'TL-SU-880C',
    brand: 'Torchline Chassis',
    name: 'Monotube Adjustable Coilover Set',
    category: 'Suspension',
    shortSpec: '24-way rebound damping · Cold-wound graphite springs',
    description:
      'High-pressure nitrogen-charged monotube dampers machined with copper-anodized locking perches and corrosion-resistant electroless nickel bodies. Delivers composed highway ride quality while eliminating body roll during spirited cornering or loaded bed travel.',
    price: 1140,
    availability: 'In Stock',
    stockCount: 9,
    dispatchHub: 'Reno, NV',
    warranty: '3-Year / Unlimited Mileage',
    weightLbs: 36.4,
    image: '/src/assets/images/product_coilover_suspension_1797616558365.jpg',
    imageAlt: 'Pair of monotube coilover shock absorbers with graphite springs and copper collars',
    featured: true,
    variants: [
      { id: 'street', label: 'Street Touring (8K/6K)', finishNote: 'Balanced daily compliance', priceDelta: 0 },
      { id: 'track', label: 'Heavy Duty / Track (10K/8K)', finishNote: 'Stiffer valving for corner load', priceDelta: 90 },
    ],
    specs: [
      { label: 'Damper Design', value: 'Nitrogen monotube 46 mm piston' },
      { label: 'Damping Adjustment', value: '24-click rebound & compression' },
      { label: 'Height Range', value: '-0.5 in to -2.25 in drop' },
      { label: 'Spring Material', value: 'SAE 9254 cold-wound steel' },
      { label: 'Top Mounts', value: 'Pillowball camber plates included' },
      { label: 'Corrosion Rating', value: '1,200 hr salt-spray passed' },
    ],
    compatibility: [
      { make: 'Ford', model: 'Mustang GT', yearFrom: 2018, yearTo: 2024, engines: ['5.0L Coyote V8'] },
      { make: 'Chevrolet', model: 'Camaro SS', yearFrom: 2018, yearTo: 2024, engines: ['6.2L LT1 V8'] },
      { make: 'Dodge', model: 'Challenger R/T', yearFrom: 2018, yearTo: 2023, engines: ['5.7L HEMI V8', '6.4L 392 HEMI V8'] },
      { make: 'Jeep', model: 'Wrangler JL', yearFrom: 2018, yearTo: 2024, engines: ['3.6L Pentastar V6', '2.0L Turbo I4'] },
    ],
  },
  {
    id: 'tl-ig-408',
    sku: 'TL-IG-408K',
    brand: 'Torchline Spark',
    name: 'High-Output Ignition Coil & Iridium Kit',
    category: 'Ignition & Electrical',
    shortSpec: 'Matched pack of 4–8 coils · Pre-gapped iridium plugs',
    description:
      'Direct OEM replacement coil-on-plug assemblies wound with German enameled copper wire and vacuum-potted epoxy resin for misfire-free operation up to 42 kV secondary output. Bundled with laser-welded fine-wire iridium spark plugs.',
    price: 229,
    availability: 'In Stock',
    stockCount: 54,
    dispatchHub: 'Detroit, MI',
    warranty: '3-Year / 36,000 mi',
    weightLbs: 4.1,
    image: '/src/assets/images/product_ignition_coils_1797616556537.jpg',
    imageAlt: 'Set of heavy-duty ignition coils with copper ceramic boots and iridium spark plugs',
    featured: true,
    variants: [
      { id: 'set4', label: '4-Cylinder / Bank Kit (4+4)', finishNote: 'Matches I4 / single bank', priceDelta: 0 },
      { id: 'set8', label: 'Full V8 Master Kit (8+8)', finishNote: 'Complete V8 tune-up set', priceDelta: 155 },
    ],
    specs: [
      { label: 'Max Output Voltage', value: '42,000 V peak' },
      { label: 'Primary Resistance', value: '0.58 Ohms' },
      { label: 'Spark Plug Gap', value: '0.044 in laser pre-gapped' },
      { label: 'Dielectric Boot', value: 'High-temp silicone rated 480°F' },
      { label: 'Connector Type', value: 'Factory Weather-Pack plug' },
      { label: 'Torque Spec (Plug)', value: '13 ft-lbs dry' },
    ],
    compatibility: [
      { make: 'Ford', model: 'F-150', yearFrom: 2018, yearTo: 2024, engines: ['3.5L EcoBoost V6', '5.0L Coyote V8', '2.7L EcoBoost V6'] },
      { make: 'Ford', model: 'Mustang GT', yearFrom: 2018, yearTo: 2024, engines: ['5.0L Coyote V8'] },
      { make: 'Chevrolet', model: 'Silverado 1500', yearFrom: 2019, yearTo: 2024, engines: ['5.3L EcoTec3 V8', '6.2L EcoTec3 V8'] },
      { make: 'RAM', model: '1500', yearFrom: 2019, yearTo: 2024, engines: ['5.7L HEMI V8', '3.6L Pentastar V6'] },
      { make: 'Jeep', model: 'Wrangler JL', yearFrom: 2018, yearTo: 2024, engines: ['3.6L Pentastar V6', '2.0L Turbo I4'] },
    ],
  },
  {
    id: 'tl-ex-520',
    sku: 'TL-EX-520S',
    brand: 'Torchline Foundry',
    name: '304 Stainless Tubular Exhaust Header',
    category: 'Exhaust & Cooling',
    shortSpec: '1-3/4" primary runners · 3/8" laser-cut flanges',
    description:
      'Equal-length mandrel-bent 304 stainless headers featuring purge-welded merge collectors and machined thick flanges to eliminate warping and exhaust ticks. Includes multi-layer steel gaskets and Grade 10.9 locking hardware.',
    price: 685,
    availability: 'In Stock',
    stockCount: 11,
    dispatchHub: 'Dallas, TX',
    warranty: '5-Year Structural',
    weightLbs: 26.8,
    imageAlt: 'Technical schematic diagram of a 4-into-1 tubular stainless exhaust header',
    schematic: 'exhaust_header',
    variants: [
      { id: 'raw', label: 'Brushed 304 Stainless', finishNote: 'Natural mill satin finish', priceDelta: 0 },
      { id: 'ceramic', label: 'Satin Titanium Ceramic', finishNote: 'Reduces bay temps up to 180°F', priceDelta: 160 },
    ],
    specs: [
      { label: 'Primary Tube Size', value: '1.75 in OD (16-gauge)' },
      { label: 'Collector Outlet', value: '3.0 in merge spike' },
      { label: 'Flange Thickness', value: '0.375 in CNC laser-cut' },
      { label: 'Alloy Grade', value: 'T-304 austenitic stainless' },
      { label: 'Gasket Included', value: 'Multi-layer embossed steel' },
      { label: 'Port Style', value: 'Direct OEM D-port match' },
    ],
    compatibility: [
      { make: 'Chevrolet', model: 'Silverado 1500', yearFrom: 2019, yearTo: 2024, engines: ['5.3L EcoTec3 V8', '6.2L EcoTec3 V8'] },
      { make: 'Chevrolet', model: 'Camaro SS', yearFrom: 2018, yearTo: 2024, engines: ['6.2L LT1 V8'] },
      { make: 'RAM', model: '1500', yearFrom: 2019, yearTo: 2024, engines: ['5.7L HEMI V8'] },
      { make: 'Dodge', model: 'Challenger R/T', yearFrom: 2018, yearTo: 2023, engines: ['5.7L HEMI V8', '6.4L 392 HEMI V8'] },
    ],
  },
  {
    id: 'tl-co-245',
    sku: 'TL-CO-245R',
    brand: 'Torchline Thermal',
    name: 'All-Aluminum Dual-Row Crossflow Radiator',
    category: 'Exhaust & Cooling',
    shortSpec: '52 mm brazed core · Integrated billet drain petcock',
    description:
      'Replaces leak-prone plastic factory end tanks with 100% TIG-welded aircraft aluminum construction. Dual-row louvered fin density lowers coolant operating temperatures by 18°F during summer grades and trailer towing.',
    price: 419,
    availability: 'In Stock',
    stockCount: 19,
    dispatchHub: 'Dallas, TX',
    warranty: '3-Year / Unlimited Mileage',
    weightLbs: 17.5,
    imageAlt: 'Technical schematic diagram of an all-aluminum dual-row crossflow radiator',
    schematic: 'radiator',
    variants: [
      { id: 'std', label: 'Standard Satin Alloy', finishNote: 'Raw TIG-welded aluminum', priceDelta: 0 },
      { id: 'trans', label: 'With Aux Trans Cooler', finishNote: 'Integrated internal heat exchanger', priceDelta: 55 },
    ],
    specs: [
      { label: 'Core Thickness', value: '52 mm (2.05 in) dual-row' },
      { label: 'Fin Density', value: '18 fins per inch louvered' },
      { label: 'Tank Material', value: '5052 TIG-welded aluminum' },
      { label: 'Pressure Cap', value: '1.3 bar billet included' },
      { label: 'Inlet / Outlet', value: '1.50 in / 1.75 in' },
      { label: 'Pressure Tested', value: '35 PSI factory certified' },
    ],
    compatibility: [
      { make: 'Ford', model: 'F-150', yearFrom: 2018, yearTo: 2024, engines: ['3.5L EcoBoost V6', '5.0L Coyote V8'] },
      { make: 'Chevrolet', model: 'Silverado 1500', yearFrom: 2019, yearTo: 2024, engines: ['5.3L EcoTec3 V8', '6.2L EcoTec3 V8', '3.0L Duramax I6'] },
      { make: 'Toyota', model: 'Tundra', yearFrom: 2019, yearTo: 2024, engines: ['3.4L i-FORCE V6', '5.7L i-FORCE V8'] },
      { make: 'Jeep', model: 'Wrangler JL', yearFrom: 2018, yearTo: 2024, engines: ['3.6L Pentastar V6'] },
    ],
  },
  {
    id: 'tl-su-192',
    sku: 'TL-SU-192U',
    brand: 'Torchline Chassis',
    name: 'Forged Upper Control Arm Pair',
    category: 'Suspension',
    shortSpec: 'Corrected ball-joint angle · Greaseable polyurethane bushings',
    description:
      'Essential alignment restoration for leveled or lifted trucks. Forged steel arms feature serviceable heavy-duty ball joints with protective dust boots and high-durometer fluted bushings for quiet, precise steering response.',
    price: 389,
    availability: 'Low Stock',
    stockCount: 4,
    dispatchHub: 'Reno, NV',
    warranty: '3-Year / 36,000 mi',
    weightLbs: 19.6,
    imageAlt: 'Technical schematic diagram of a forged automotive upper control arm with ball joint',
    schematic: 'control_arm',
    variants: [
      { id: 'stock', label: '0–1.5" Stock / Leveling', finishNote: 'Factory geometry match', priceDelta: 0 },
      { id: 'lifted', label: '2–3.5" Lift Geometry', finishNote: 'Extended caster angle correction', priceDelta: 45 },
    ],
    specs: [
      { label: 'Construction', value: 'Drop-forged 4130 chromoly steel' },
      { label: 'Bushing Material', value: '88A fluted polyurethane' },
      { label: 'Ball Joint', value: 'Greaseable sintered metal socket' },
      { label: 'Surface Finish', value: 'E-coat + matte graphite powder' },
      { label: 'Zerk Fittings', value: '4 stainless grease ports' },
      { label: 'Sold As', value: 'Matched left & right pair' },
    ],
    compatibility: [
      { make: 'Ford', model: 'F-150', yearFrom: 2018, yearTo: 2024, engines: ['3.5L EcoBoost V6', '5.0L Coyote V8', '2.7L EcoBoost V6'] },
      { make: 'Chevrolet', model: 'Silverado 1500', yearFrom: 2019, yearTo: 2024, engines: ['5.3L EcoTec3 V8', '6.2L EcoTec3 V8'] },
      { make: 'RAM', model: '1500', yearFrom: 2019, yearTo: 2024, engines: ['5.7L HEMI V8', '3.6L Pentastar V6'] },
      { make: 'Toyota', model: 'Tundra', yearFrom: 2019, yearTo: 2024, engines: ['3.4L i-FORCE V6', '5.7L i-FORCE V8'] },
    ],
  },
  {
    id: 'tl-ig-725',
    sku: 'TL-IG-725H',
    brand: 'Torchline Spark',
    name: '220-Amp High-Output Alternator',
    category: 'Ignition & Electrical',
    shortSpec: 'Hairpin stator winding · Direct bolt-in serpentine pulley',
    description:
      'Built for trucks and overland rigs running winches, auxiliary lighting, dual batteries, or heavy audio loads. Delivers 145 amps at hot idle and 220 amps peak without voltage droop, tested on a digital load bank prior to boxing.',
    price: 365,
    availability: 'In Stock',
    stockCount: 16,
    dispatchHub: 'Detroit, MI',
    warranty: '3-Year / Unlimited Mileage',
    weightLbs: 15.2,
    imageAlt: 'Technical schematic diagram of a high-output automotive alternator',
    schematic: 'alternator',
    variants: [
      { id: '220a', label: '220A Standard Pulley', finishNote: 'Direct factory belt fitment', priceDelta: 0 },
      { id: '260a', label: '260A Heavy-Duty Spec', finishNote: 'Twin rectifier diode bank', priceDelta: 85 },
    ],
    specs: [
      { label: 'Peak Output', value: '220 A @ 14.4 V regulated' },
      { label: 'Idle Output (800 RPM)', value: '145 A continuous' },
      { label: 'Bearings', value: 'Double-sealed high-speed SKF' },
      { label: 'Stator Design', value: '6-phase hairpin copper winding' },
      { label: 'Case Material', value: 'Die-cast ventilated A380 alloy' },
      { label: 'Test Sheet', value: 'Serialized dyno sheet in box' },
    ],
    compatibility: [
      { make: 'Ford', model: 'F-150', yearFrom: 2018, yearTo: 2024, engines: ['5.0L Coyote V8', '3.5L EcoBoost V6'] },
      { make: 'Chevrolet', model: 'Silverado 1500', yearFrom: 2019, yearTo: 2024, engines: ['5.3L EcoTec3 V8', '6.2L EcoTec3 V8'] },
      { make: 'RAM', model: '1500', yearFrom: 2019, yearTo: 2024, engines: ['5.7L HEMI V8'] },
      { make: 'Jeep', model: 'Wrangler JL', yearFrom: 2018, yearTo: 2024, engines: ['3.6L Pentastar V6'] },
    ],
  },
  {
    id: 'tl-lt-118',
    sku: 'TL-LT-118P',
    brand: 'Torchline Optics',
    name: 'Bi-LED Projector Headlight Pair',
    category: 'Lighting',
    shortSpec: '5800K sharp cutoff · DOT / SAE FMVSS-108 compliant',
    description:
      'Polycarbonate hard-coated lenses paired with die-cast aluminum heatsinks and precision optical glass projectors. Projects 2.8x usable road distance over halogen reflectors with a crisp horizontal cutoff that never glares oncoming drivers.',
    price: 549,
    availability: 'In Stock',
    stockCount: 22,
    dispatchHub: 'Reno, NV',
    warranty: '5-Year Seal & Diode',
    weightLbs: 14.8,
    imageAlt: 'Technical schematic diagram of a Bi-LED projector headlight housing',
    schematic: 'led_headlight',
    variants: [
      { id: 'obsidian_h', label: 'Obsidian Internal Bezel', finishNote: 'Darkened architectural reflector', priceDelta: 0 },
      { id: 'chrome_h', label: 'OEM Satin Chrome Bezel', finishNote: 'Factory-matched appearance', priceDelta: 0 },
    ],
    specs: [
      { label: 'Color Temperature', value: '5800 K neutral daylight' },
      { label: 'Luminous Flux', value: '6,400 lm / pair effective' },
      { label: 'Ingress Rating', value: 'IP68 pressure-equalized vent' },
      { label: 'Lens Coating', value: 'UV-cured anti-yellow hard coat' },
      { label: 'Compliance', value: 'DOT / SAE FMVSS-108 street legal' },
      { label: 'Harness', value: 'Plug-and-play OEM connector' },
    ],
    compatibility: [
      { make: 'Ford', model: 'F-150', yearFrom: 2018, yearTo: 2024, engines: ['3.5L EcoBoost V6', '5.0L Coyote V8', '2.7L EcoBoost V6'] },
      { make: 'Jeep', model: 'Wrangler JL', yearFrom: 2018, yearTo: 2024, engines: ['3.6L Pentastar V6', '2.0L Turbo I4'] },
      { make: 'Toyota', model: 'Tundra', yearFrom: 2019, yearTo: 2024, engines: ['3.4L i-FORCE V6', '5.7L i-FORCE V8'] },
      { make: 'Chevrolet', model: 'Silverado 1500', yearFrom: 2019, yearTo: 2024, engines: ['5.3L EcoTec3 V8', '6.2L EcoTec3 V8'] },
    ],
  },
];

export function doesPartFitVehicle(part: MotorPart, vehicle: VehicleSelection | null): boolean {
  if (!vehicle) return false;
  const yr = Number(vehicle.year);
  return part.compatibility.some(
    (rule) =>
      rule.make === vehicle.make &&
      rule.model === vehicle.model &&
      yr >= rule.yearFrom &&
      yr <= rule.yearTo &&
      (vehicle.engine === '' || rule.engines.includes(vehicle.engine))
  );
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export const TESTIMONIALS = [
  {
    quote:
      'We switched our bay over to Torchline rotors and coil kits after two straight winters of comebacks on cheap chain-store stock. Zero warped hats in 18 months and the fitment lookup saves our counter guys twenty minutes per ticket.',
    author: 'Ray Halvorsen',
    role: 'Shop Owner',
    company: 'Halvorsen Fleet & Auto, Grand Rapids, MI',
  },
  {
    quote:
      'Ordered the Dual-Row Radiator and 220A Alternator before lunch on a Tuesday and they hit our lift in Irving the next afternoon. Machining tolerance and included gaskets are legitimately factory-plus.',
    author: 'Denise Morales',
    role: 'Lead Technician',
    company: 'Lonestar Truck Works, Irving, TX',
  },
];
