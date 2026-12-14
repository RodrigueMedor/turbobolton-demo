/* ==========================================================
   Launch catalog taxonomy. `slot` keeps the global navigation/data
   model ready for ATV / UTV without changing the surrounding layout
   in phase 2.
   ========================================================== */
export const LAUNCH_PILLARS = {
  offroad: {
    label: '4x4 Off-Road', cta: 'Shop 4x4 Parts', slot: 1,
    blurb: 'Suspension, armor, drivetrain, overland, wheels and recovery gear built for the trail.',
    routeTags: ['4x4-off-road', 'suspension', 'lift-kits', 'bumpers', 'winches', 'recovery', 'lighting', 'armor', 'drivetrain'],
    groups: {
      'Suspension & Lifts': ['Complete Lift Kits (2" – 6"+)', 'Leveling Kits', 'Shocks & Coilovers', 'Control Arms & Track Bars', 'Steering Stabilizers & Drag Links', 'Leaf Springs & Coil Springs'],
      'Armor & Protection': ['Front Winch Bumpers', 'Rear Bumpers', 'Rock Sliders & Nerf Bars', 'Skid Plates & Belly Pans', 'Differential Covers', 'Fender Flares & Wheel Well Liners'],
      'Drivetrain & Axles': ['Ring & Pinion Gears', 'Air / Electric / Mechanical Lockers', 'Chromoly Axles & U-Joints', 'Driveshafts & Slip Yoke Eliminators', 'Transfer Case Upgrades'],
      'Overland & Exterior': ['Roof Racks & Bed Racks', 'Tonneau Covers & Bed Storage', 'Snorkels & Air Compressors', 'Grilles & Hoods'],
    },
    brands: ['Fabtech', 'Rough Country', 'BDS Suspension', 'FOX Racing Shox', 'Bilstein', 'TeraFlex', 'Fab Fours', 'Addictive Desert Designs (ADD)', 'DV8 Offroad', 'ARB 4x4 Accessories', 'Rugged Ridge', 'AMP Research', 'TrailFX', 'Revolution Gear & Axle', 'Yukon Gear & Axle'],
  },
  diesel: {
    label: 'Diesel', menuLabel: 'Diesel Performance', cta: 'Shop Diesel Parts', slot: 2,
    blurb: 'Tuners, air, exhaust, fuel, turbo, transmission and towing upgrades for diesel trucks.',
    routeTags: ['diesel-performance', 'cummins', 'powerstroke', 'duramax', 'ecodiesel'],
    groups: {
      'Tuners & Electronics': ['Handheld Tuners & Programmers', 'Digital Monitors & Gauges', 'Throttle Sensitivity Boosters'],
      'Air & Exhaust': ['Cold Air Intakes', 'DPF-Back & Turbo-Back Exhaust Systems', 'Exhaust Manifolds & Up-Pipes', 'Intercoolers & Boost Tubes'],
      'Fuel & Turbo Systems': ['Lift Pumps & Air/Fuel Separators', 'Performance Fuel Injectors & CP3/CP4 Upgrades', 'Turbochargers & Rebuild Kits'],
      'Engine & Transmission': ['EGR Coolers & Upgrade Kits', 'Deep Transmission Pans & Coolers', 'Heavy-Duty Torque Converters', 'Head Studs & Valve Train'],
      'Towing & Hauling': ['Air Helper Springs & Onboard Air', 'Gooseneck & 5th Wheel Hitches', 'Heavy-Duty Ball Mounts & Sway Control'],
    },
    brands: ['Banks Power', 'ATS Diesel Performance', 'BD Diesel Performance', 'aFe POWER', 'S&B Filters', 'MBRP Exhaust', 'Bully Dog', 'Edge Products', 'FASS Fuel Systems', 'AirDog', 'Mishimoto', 'AutoMeter', 'B&W Trailer Hitches'],
  },
  atv_utv: { label: 'ATV / UTV', slot: 3, enabled: false, groups: {}, brands: [], routeTags: [] },
};

export const SUPPORT_MENUS = {
  wheels: { label: 'Wheels & Tires', groups: { Categories: ['Off-Road & Beadlock Wheels', 'Mud-Terrain (M/T) Tires', 'All-Terrain (A/T) & Hybrid Tires', 'Wheel Spacers & Adapters', 'Lug Nuts / Center Caps / TPMS Sensors', 'Heavy-Duty Tire Carriers'] }, brands: ['Fuel Off-Road', 'Method Race Wheels', 'Black Rhino Wheels', 'KMC Wheels', 'GRID Off-Road', '4Play Wheels', 'Mickey Thompson', 'Nitto Tire', 'Toyo Tires', 'BFGoodrich'] },
  recovery: { label: 'Recovery & Lighting', groups: { 'Recovery Gear': ['Electric & Hydraulic Winches', 'Winch Mounts & Fairleads', 'Synthetic Winch Lines & Steel Cables', 'Kinetic Ropes / Tow Straps / Shackles', 'Traction Boards & Off-Road Jacks'], 'Off-Road Lighting': ['LED Light Bars', 'LED Pod & Ditch Lights', 'Rock Lights & Chase Lights', 'Projector Headlights & LED Taillights', 'Switch Panels & Wiring Harnesses'] }, brands: ['WARN', 'Factor 55', 'Smittybilt', 'Superwinch', 'Overland Vehicle Systems (OVS)', 'Baja Designs', 'Rigid Industries', 'KC HiLiTES', 'Cali Raised LED', 'sPOD', 'ANZO USA'] },
};

export const pillarCfg = key => LAUNCH_PILLARS[key] || SUPPORT_MENUS[key] || null;
export const pillarTitle = cfg => cfg.menuLabel || cfg.label;

/* Demo catalog: which sample-product categories each pillar shows */
const PILLAR_CATS = {
  offroad: ['Suspension', 'Exterior', 'Wheels & Tires'],
  diesel: ['Engine', 'Exhaust', 'Electronics', 'Performance'],
  wheels: ['Wheels & Tires'],
  recovery: ['Exterior', 'Electronics'],
};
export const filterByPillar = (list, key) => (PILLAR_CATS[key] ? list.filter(p => PILLAR_CATS[key].includes(p.cat)) : list);
