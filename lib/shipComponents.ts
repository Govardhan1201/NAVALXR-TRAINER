import type { ShipType } from './ships';

export interface ShipComponentData {
  id: string;
  name: string;
  description: string;
}

// ─── INS_Kursura (Foxtrot-class Submarine) ───
// Derived from mesh locations:
// geometry_0: Upper Hull / Deck
// geometry_0.001: Sail / Conning Tower (High Y, Forward)
// geometry_0.002: Aft Propellers / Rudder (Far Aft)
// geometry_0.003: Main Pressure Hull (Full length)
// geometry_0.004: Forward Sonar / Bow (Low Y, Forward)
// geometry_0.005: Deck Hatch / Casing (Mid)
// geometry_0.006: Snorkel & Periscope Masts (High Y, Mid-Aft)
const kursuraComponents: Record<string, ShipComponentData> = {
  'geometry_0': {
    id: 'geometry_0',
    name: 'Upper Free-Flooding Deck',
    description: 'The flat upper deck casing of the submarine, designed to allow water to free-flood when diving, reducing buoyancy and ensuring quick submersion.'
  },
  'geometry_0.001': {
    id: 'geometry_0.001',
    name: 'Conning Tower (Sail)',
    description: 'The raised "fin" structure on top of the sub. Houses the snorkel mast, communications antennas, and attack periscopes while providing surface stability.'
  },
  'geometry_0.002': {
    id: 'geometry_0.002',
    name: 'Triple-Screw Aft Propellers',
    description: 'Houses the 1,350 hp electric propulsion motors linked to the triple screw propellers, allowing totally silent underwater movement.'
  },
  'geometry_0.003': {
    id: 'geometry_0.003',
    name: 'Main Pressure Hull',
    description: 'The primary high-tensile steel shell designed to withstand massive oceanic crushing forces at dive depths up to 250 meters. Houses the crew and critical machinery.'
  },
  'geometry_0.004': {
    id: 'geometry_0.004',
    name: 'Forward Sonar & Torpedo Bow',
    description: 'The nose of the submarine housing the sensitive acoustic sonar arrays and the six 533mm heavy-weight torpedo launch tubes.'
  },
  'geometry_0.005': {
    id: 'geometry_0.005',
    name: 'Aft Engineering Casing',
    description: 'Access hatches and exhaust vents for the three massive 2,000 hp diesel generators used to recharge the battery banks while surfaced.'
  },
  'geometry_0.006': {
    id: 'geometry_0.006',
    name: 'Optical Periscope & Masts',
    description: 'The retractable sensor masts used for gathering visual intel and intercepting enemy radio signals without exposing the submarine.'
  }
};

// ─── INS_Vikramaditya (Kiev-class Carrier) ───
// Length spans X-axis
// geometry_0: Flight Deck (High Y)
// geometry_0.001: Island Superstructure (High Y, Offset)
// geometry_0.002: Lower Hull / Boiler Rooms
// geometry_0.003: STOBAR Ski-Jump Bow
// geometry_0.004: Main Armored Hull / Hangar
const vikramadityaComponents: Record<string, ShipComponentData> = {
  'geometry_0': {
    id: 'geometry_0',
    name: 'Angled Flight Deck',
    description: 'The vast reinforced tarmac enabling STOBAR (Short Take-Off But Arrested Recovery) operations for fully-loaded MiG-29K interceptors and Kamov helicopters.'
  },
  'geometry_0.001': {
    id: 'geometry_0.001',
    name: 'Command Island Superstructure',
    description: 'The starboard command tower managing all air-traffic control operations, equipped with the 3D radar arrays and complex electronic warfare (EW) jammers.'
  },
  'geometry_0.002': {
    id: 'geometry_0.002',
    name: 'Lower Hull & Engineering',
    description: 'Contains eight modernized high-pressure steam boilers and four steam turbines generating a massive 180,000 shaft horsepower for 30-knot sprints.'
  },
  'geometry_0.003': {
    id: 'geometry_0.003',
    name: '14.3° Ski-Jump Bow',
    description: 'The dramatically sloped bow replacing traditional steam catapults, allowing fighter jets to launch with heavy payloads under their own engine thrust.'
  },
  'geometry_0.004': {
    id: 'geometry_0.004',
    name: 'Main Hull & Internal Hangar',
    description: 'The cavernous lower deck storing aircraft when not in use. Protected by reinforced blast bulkheads and massive heavy-duty elevators.'
  }
};

// ─── INS_Kolkata (Guided Missile Destroyer) ───
// geometry_0: Main Outer Hull
// geometry_0.001: Forward Superstructure / Bridge
// geometry_0.002: Lower Hull / Underbelly
// geometry_0.003: Main Mast / MF-STAR Radar
// geometry_0.004: Weather Deck
// geometry_0.005: Forward VLS / Gun Mount
// geometry_0.006: Aviation Hangar / Helideck
const kolkataComponents: Record<string, ShipComponentData> = {
  'geometry_0': {
    id: 'geometry_0',
    name: 'Stealth Hull Form',
    description: 'Advanced angled hull design utilizing radar-absorbent materials (RAM) to dramatically decrease the destroyer\'s radar cross-section against enemy targeting systems.'
  },
  'geometry_0.001': {
    id: 'geometry_0.001',
    name: 'Enclosed Bridge Structure',
    description: 'The operational command center integrating HUMSA NG sonar feeds and directing the ship using the indigenous Network Centric Combat Management System.'
  },
  'geometry_0.002': {
    id: 'geometry_0.002',
    name: 'Lower Sonar Dome & Keel',
    description: 'The underwater hydrodynamic profile housing the massive HUMSA-NG active/passive bow sonar array used to hunt hostile stealth submarines.'
  },
  'geometry_0.003': {
    id: 'geometry_0.003',
    name: 'MF-STAR AESA Radar Mast',
    description: 'The EL/M-2248 multi-function solid-state phased-array radar, providing 360-degree continuous tracking of hundreds of aerial targets simultaneously.'
  },
  'geometry_0.004': {
    id: 'geometry_0.004',
    name: 'Main Weather Deck',
    description: 'The primary topside deck layered with non-slip coating, securing life rafts, rigid-hulled inflatable boats (RHIBs), and torpedo launcher tubes.'
  },
  'geometry_0.005': {
    id: 'geometry_0.005',
    name: 'Forward Weapons Array (VLS & Gun)',
    description: 'Houses the supersonic BrahMos cruise missile silos and the 76mm Super Rapid Gun Mount capable of firing 120 rounds per minute.'
  },
  'geometry_0.006': {
    id: 'geometry_0.006',
    name: 'Aviation Hangar & Helideck',
    description: 'Aft enclosed structures securing the twin multi-role helicopters (Sea King or ALH Dhruv) equipped with dunking sonars and anti-sub torpedoes.'
  }
};

// ─── INS_Visakhapatnam (Project 15B Destroyer) ───
// geometry_0: Main Hull
// geometry_0.001: Forward Superstructure / Bridge
// geometry_0.002: Main Mast / Radar
// geometry_0.003: Aft Propellers / Propulsor
// geometry_0.004: Aviation Hangar
// geometry_0.005: Upper Stealth Hull
// geometry_0.006: Weather Deck
const visakhapatnamComponents: Record<string, ShipComponentData> = {
  'geometry_0': {
    id: 'geometry_0',
    name: 'DMR-249A Steel Hull',
    description: 'Next-generation stealth hull composed of DMR-249A specialized steel, engineered for ultimate survivability and minimal acoustic wake signatures.'
  },
  'geometry_0.001': {
    id: 'geometry_0.001',
    name: 'Command Bridge / CIC',
    description: 'The heavily armored and fully digital command post operating the entirely network-centric operations (NCO) architecture.'
  },
  'geometry_0.002': {
    id: 'geometry_0.002',
    name: 'Integrated Radar Arrays',
    description: 'Seamlessly embedded AESA arrays that flush against the mast structure to maintain maximum stealth whilst providing total situational awareness.'
  },
  'geometry_0.003': {
    id: 'geometry_0.003',
    name: 'COGAG Propulsion Screws',
    description: 'The massive twin Zorya gas turbine propellers driving the 7,400-tonne warship to sprint speeds exceeding 30 knots.'
  },
  'geometry_0.004': {
    id: 'geometry_0.004',
    name: 'Helicopter Recovery Hangar',
    description: 'Reinforced aft enclosure securing ASW helicopters safely even in severe rough-sea pitching states.'
  },
  'geometry_0.005': {
    id: 'geometry_0.005',
    name: 'VLS Missile Superstructure',
    description: 'Conceals the vertically-launched BrahMos and Barak-8 missile blocks within radar-deflecting faceted angles.'
  },
  'geometry_0.006': {
    id: 'geometry_0.006',
    name: 'Flush Weather Deck',
    description: 'Smoothed topside decking designed specifically to hide deck-machinery from enemy radar ping returns.'
  }
};

// ─── INSV_Kaundinya (Ancient Sailing Vessel) ───
// geometry_0: Main Wooden Hull
// geometry_0.001: Sails & Rigging
// geometry_0.002: Rear Helm / Rudder
// geometry_0.003: Main Deck / Cargo
// geometry_0.004: Keel / Bottom
const kaundinyaComponents: Record<string, ShipComponentData> = {
  'geometry_0': {
    id: 'geometry_0',
    name: 'Stitched Coir Hull',
    description: 'The ancient foundational ship-building method: wooden planks literally sewn tightly together by massive coir ropes rather than metallic nails.'
  },
  'geometry_0.001': {
    id: 'geometry_0.001',
    name: 'Cotton Canvas Sails',
    description: 'Huge ancient sails intricately rigged to catch the violent Indian Ocean monsoon trade winds to push the heavy vessel forward.'
  },
  'geometry_0.002': {
    id: 'geometry_0.002',
    name: 'Aft Helm & Steering',
    description: 'The rear steering block controlling the colossal wooden rudder blade dictating the vessel\'s path amidst strong currents.'
  },
  'geometry_0.003': {
    id: 'geometry_0.003',
    name: 'Main Navigation & Cargo Deck',
    description: 'Topside wooden grating allowing mariners to trim the sails, navigate via ancient celestial instruments, and access the spice cargo holds below.'
  },
  'geometry_0.004': {
    id: 'geometry_0.004',
    name: 'Teak Structural Keel',
    description: 'Thick, unyielding ribs carved from dense teak wood serving as the spine, allowing the whole vessel to flex dynamically with oceanic swells.'
  }
};

// ─── INS_Arihant (Nuclear Ballistic Submarine) ───
// geometry_0: Main Hull / Casing
// geometry_0.001: Aft Propulsor (Far Aft Z)
// geometry_0.002: Sail / Conning Tower (High Y)
// geometry_0.003: Missile Silo Deck (Mid-Aft)
// geometry_0.004: Forward Sonar Dome (Forward)
// geometry_0.005: Outer Hydrodynamic Shell
const arihantComponents: Record<string, ShipComponentData> = {
  'geometry_0': {
    id: 'geometry_0',
    name: 'Pressure Hull (Titanium/Steel)',
    description: 'The primary high-pressure inner shell ensuring the survival of the crew during extreme-depth stealth patrols.'
  },
  'geometry_0.001': {
    id: 'geometry_0.001',
    name: 'Aft Pump-Jet Propulsor',
    description: 'Advanced, heavily classified enclosed pump-jet propulsion effectively eliminating cavitation noise created by standard exposed propeller blades.'
  },
  'geometry_0.002': {
    id: 'geometry_0.002',
    name: 'Control Sail & Comms Mast',
    description: 'Houses the strategic extremely-low frequency (ELF) communication arrays necessary to receive nuclear launch codes while submerged.'
  },
  'geometry_0.003': {
    id: 'geometry_0.003',
    name: 'Vertical Launch Silos (Missile Alley)',
    description: 'Four enormous vertical silos physically bisecting the submarine capable of launching twelve K-15 or four colossal K-4 nuclear ballistic missiles.'
  },
  'geometry_0.004': {
    id: 'geometry_0.004',
    name: 'Forward Sonar Dome',
    description: 'Houses the massive spherical active/passive sonar array and six 533mm torpedo tubes loaded with active-wire guided weapons.'
  },
  'geometry_0.005': {
    id: 'geometry_0.005',
    name: 'Outer Hydrodynamic Acoustic Shell',
    description: 'The massive tear-drop shaped exterior covering coated in anechoic (sound-absorbing) rubber tiles, engineered to glide silently.'
  }
};

export const componentsByShipId: Record<string, Record<string, ShipComponentData>> = {
  INS_Kursura: kursuraComponents,
  INS_Vikramaditya: vikramadityaComponents,
  INS_Kolkata: kolkataComponents,
  INS_Visakhapatnam: visakhapatnamComponents,
  INSV_Kaundinya: kaundinyaComponents,
  INS_Arihant: arihantComponents,
  INS_Kalvari: kursuraComponents, // Default fallback
};

export const getComponentData = (shipId: string, componentId: string): ShipComponentData => {
  const shipComps = componentsByShipId[shipId] || {};
  
  // Try exact match first
  let matchedComp = shipComps[componentId];

  // If three.js removed the dot from original BLEND/GLB names (e.g. geometry_0.001 -> geometry_0001)
  if (!matchedComp) {
    const normalize = (str: string) => str.replace(/\.00/g, '00').toLowerCase();
    const target = normalize(componentId);
    
    for (const key in shipComps) {
      if (normalize(key) === target) {
        matchedComp = shipComps[key];
        break;
      }
    }
  }

  return (
    matchedComp || {
      id: componentId,
      name: `Classified Component Data`,
      description: `Structural Section ID [${componentId}] detected. Detailed technical schematics remain restricted by Naval High Command clearance. Ensure required access before interrogating deeper system layers.`
    }
  );
};
