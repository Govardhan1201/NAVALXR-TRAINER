/**
 * Ship Details — Structured cinematic sections for the
 * animate-on-scroll deep-dive page for each ship.
 * Focuses on the INTERIOR compartments and systems of the ships.
 */

export interface ShipSection {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  body: string;
  image: string;
  imageAlt: string;
  stats?: { label: string; value: string }[];
  imagePosition?: 'left' | 'right';
}

export interface ShipDetails {
  shipId: string;
  heroTagline: string;
  heroDescription: string;
  sections: ShipSection[];
}


// Function to generate a stylish UI terminal-like placeholder for sections lacking images
const getSchematicImage = (title: string, subtitle: string) => {
  const encTitle = encodeURIComponent(`[ ${title.toUpperCase()} ]`);
  const encSub = encodeURIComponent(subtitle);
  return `https://placehold.co/1200x800/09090b/06b6d4?text=${encTitle}%0A---------+%E2%9C%A6+---------%0A${encSub}%0A%0A%3E_+SYSTEM_DATA_LOADED&font=mono`;
};


export const SHIP_DETAILS: ShipDetails[] = [

  // ══════════════════════════════════════════════════════════════
  // INS KURSURA — Diesel-Electric Submarine (Museum Ship)
  // ══════════════════════════════════════════════════════════════
  {
    shipId: 'INS_Kursura',
    heroTagline: 'The Iron Shark of the Indian Ocean',
    heroDescription:
      "INS Kursura (S20) served the Indian Navy from 1969 to 2001 — three decades beneath the sea. Built in Leningrad, she was one of India's Foxtrot-class submarines and now stands immortalised as a museum ship on the shores of Visakhapatnam.",
    sections: [
      {
        id: 'hull',
        index: '01',
        title: 'The Pressure Hull',
        subtitle: 'Engineering in Steel',
        body: `The outer hull of INS Kursura hides the true living space — the inner pressure hull. Forged from high-tensile steel in Leningrad, it is built to withstand crushing depths of 250 metres. Every piece of machinery, every bunk, and every sailor is tightly packed within this cylindrical steel tomb. The immense pressure of the deep sea constantly squeezes this hull, requiring absolute structural perfection.`,
        image: '/interiors/kursura_hull.png',
        imageAlt: 'Interior showing submarine hull pressure bulkheads',
        imagePosition: 'right',
        stats: [
          { label: 'Hull Type', value: 'Double Hull' },
          { label: 'Material', value: 'High-Tensile Steel' },
          { label: 'Max Depth', value: '250 metres' },
        ],
      },
      {
        id: 'control',
        index: '02',
        title: 'The Control Room',
        subtitle: 'Nerve Centre of the Boat',
        body: `At the heart of INS Kursura's interior lies the control room — a claustrophobic nerve centre crammed with analogue instruments, depth gauges, trim controls, and navigation charts. The Commanding Officer and helmsmen operated from this windowless compartment, relying entirely on instruments to understand the world outside. Under tactical conditions, this room operated under red light to preserve the crew's night vision when using the periscope.`,
        image: '/interiors/kursura_control.png',
        imageAlt: 'Submarine control room interior with analogue instruments',
        imagePosition: 'left',
        stats: [
          { label: 'Crew in Control', value: '8 – 12 personnel' },
          { label: 'Instruments', value: '200+ analogue gauges' },
          { label: 'Lighting', value: 'Red light (night vision)' },
        ],
      },
      {
        id: 'propulsion-kursura',
        index: '03',
        title: 'Diesel-Electric Propulsion',
        subtitle: 'The Aft Engine Room',
        body: `The aft section of the submarine is dedicated to its massive machinery. Deep inside, INS Kursura houses three 2,000-horsepower diesel engines for surface running and recharging batteries, paired with three massive high-capacity electric motors for silent submerged operations. The engine room is an incredibly loud, hot, and oil-slicked environment when surfaced, but transforms into a space of deadly, humming silence when the boat dives and switches to electric power.`,
        image: '/interiors/kursura_engine.png',
        imageAlt: 'Diesel engine room interior of a submarine',
        imagePosition: 'right',
        stats: [
          { label: 'Diesel Engines', value: '3 × 2,000 HP' },
          { label: 'Electric Motors', value: '3 × 1,350 HP' },
          { label: 'Submerged Speed', value: '15 knots' },
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // INS VIKRAMADITYA — Aircraft Carrier
  // ══════════════════════════════════════════════════════════════
  {
    shipId: 'INS_Vikramaditya',
    heroTagline: "India's Floating Airbase",
    heroDescription:
      "Unlike the flat expanse of the flight deck, the true life of INS Vikramaditya happens deep inside her steel belly. She is a floating city of 1,600 personnel, housing complex machinery, massive aircraft hangars, and comprehensive command centres.",
    sections: [
      {
        id: 'hangar-deck',
        index: '01',
        title: 'The Hangar Deck',
        subtitle: 'The Internal Aviation City',
        body: `Immediately below the flight deck lies the massive hangar bay — a cavernous internal space heavily reinforced with steel bulkheads. This is where the MiG-29K fighters and Kamov helicopters are maintained, repaired, and stored away from the corrosive salt spray of the ocean. Heavy-duty internal elevators transfer aircraft between this bay and the flight deck. The hangar is equipped with overhead cranes, fire-suppression curtains, and distinct maintenance zones for avionics, engines, and weaponry.`,
        image: '/interiors/carrier_hangar.png',
        imageAlt: 'Internal hangar deck of an aircraft carrier',
        imagePosition: 'right',
        stats: [
          { label: 'Location', value: 'Directly below flight deck' },
          { label: 'Function', value: 'Aircraft maintenance & storage' },
          { label: 'Elevators', value: '2 heavy-duty aircraft lifts' },
        ],
      },
      {
        id: 'cic-vikramaditya',
        index: '02',
        title: 'Combat Information Centre',
        subtitle: 'The Digital Brain',
        body: `Buried deep within the island superstructure and lower decks is the Combat Information Centre (CIC). Unlike the bridge where the captain steers the ship visually, the CIC is a windowless, dark room filled with glowing tactical consoles. Here, radar operators, electronic warfare officers, and air-traffic controllers manage the airspace for hundreds of miles around the carrier, tracking enemy bogeys and directing friendly MiG-29K interceptors to their targets.`,
        image: '/interiors/carrier_cic.png',
        imageAlt: 'Interior radar and command screens of the CIC',
        imagePosition: 'left',
        stats: [
          { label: 'Primary Role', value: 'Tactical air control' },
          { label: 'Radar Integration', value: 'MR-360 Podkat 3D feeds' },
          { label: 'Environment', value: 'Windowless, climate-controlled' },
        ],
      },
      {
        id: 'engine-room-vik',
        index: '03',
        title: 'Steam Boiler Rooms',
        subtitle: 'The Beating Heart',
        body: `Far below the waterline are the main engineering spaces. INS Vikramaditya's interior houses eight high-pressure steam boilers and four massive steam turbines. The environment here is intensely hot, filled with the deafening roar of pressurised steam and the smell of marine fuel. Engineers work in shifts deep in the ship's bowels, monitoring pressure gauges, valves, and turbine RPMs to ensure the carrier can generate the 180,000 shaft horsepower needed to stay moving.`,
        image: '/interiors/carrier_boiler.png',
        imageAlt: 'Internal boiler and turbine room machinery',
        imagePosition: 'right',
        stats: [
          { label: 'Boilers', value: '8 high-pressure steam boilers' },
          { label: 'Turbines', value: '4 massive steam turbines' },
          { label: 'Total Output', value: '180,000 shp' },
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // INS KOLKATA — Guided Missile Destroyer
  // ══════════════════════════════════════════════════════════════
  {
    shipId: 'INS_Kolkata',
    heroTagline: 'Steel Fist of the Indian Navy',
    heroDescription:
      "Inside the sleek, stealthy exterior of INS Kolkata lies an incredibly dense network of advanced electronics, cramped crew quarters, and automated machinery that makes her one of the deadliest ships afloat.",
    sections: [
      {
        id: 'cic-kolkata',
        index: '01',
        title: 'Operations Room',
        subtitle: 'The Tactical Nerve Centre',
        body: `The Operations Room is the tactical heart of INS Kolkata. Hidden deep within the superstructure to protect it from battle damage, it features rows of multi-function display consoles running the indigenous Combat Management System. From these screens, warfare officers can see everything the ship's advanced AESA radar detects. It is inside this room that the final commands to launch BrahMos or Barak-8 missiles are authorised and executed.`,
        image: '/interiors/carrier_cic.png',
        imageAlt: 'Interior Operations Room with tactical consoles',
        imagePosition: 'right',
        stats: [
          { label: 'System', value: 'Indigenous Combat Management' },
          { label: 'Integration', value: 'Radar, Sonar, EW systems' },
          { label: 'Function', value: 'Targeting and weapon launch' },
        ],
      },
      {
        id: 'missile-mag',
        index: '02',
        title: 'Vertical Launch Magazine',
        subtitle: 'Weapons Below Deck',
        body: `While the missile hatches are visible on the weather deck, the true scale of Kolkata's firepower is hidden internally. The Vertical Launch System (VLS) magazines extend multiple decks deep into the ship's interior. Thick blast-proof bulkheads surround these areas to prevent a catastrophic explosion if the ship is hit. Specialized internal venting systems are implemented to channel the immense exhaust gases and fire safely out of the ship when a BrahMos missile ignites within its tube.`,
        image: '/interiors/destroyer_vls.jpg',
        imageAlt: 'Internal representation of a tight VLS / Magazine space',
        imagePosition: 'left',
        stats: [
          { label: 'Compartments', value: 'Forward and mid-ship silos' },
          { label: 'Safety', value: 'Armoured bulkheads & gas venting' },
          { label: 'Contents', value: 'BrahMos & Barak-8 missiles' },
        ],
      },
      {
        id: 'gas-turbines',
        index: '03',
        title: 'COGAG Machinery Room',
        subtitle: 'Automated Power',
        body: `Inside the lower hull, isolated by noise-dampening acoustic enclosures, sit the four massive Ukrainian M36E gas turbine engines. The machinery rooms of INS Kolkata are highly automated compared to older ships. An Integrated Power Management System allows engineers in a sound-proof, air-conditioned internal control booth to monitor engine vitals across hundreds of sensors, drastically reducing the need for personnel to be physically present in the dangerously loud turbine compartments.`,
        image: '/interiors/ship_engine_room.jpg',
        imageAlt: 'Internal gas turbine machinery space',
        imagePosition: 'right',
        stats: [
          { label: 'Engines', value: '4 × Gas Turbines inside hull' },
          { label: 'Control', value: 'Automated Power Management Booth' },
          { label: 'Acoustics', value: 'Sound-dampening enclosures' },
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // INS VISAKHAPATNAM — Project 15B Destroyer
  // ══════════════════════════════════════════════════════════════
  {
    shipId: 'INS_Visakhapatnam',
    heroTagline: 'The Pride of Vizag',
    heroDescription:
      "Underneath her radar-evading geometry, the interior of INS Visakhapatnam represents the pinnacle of automation in the Indian Navy, featuring fully integrated digital networks and advanced internal damage control systems.",
    sections: [
      {
        id: 'integrated-bridge',
        index: '01',
        title: 'The Integrated Bridge',
        subtitle: 'Commanding the Vessel',
        body: `The enclosed bridge of INS Visakhapatnam looks more like a starship than a traditional naval vessel. The traditional brass wheels and paper charts are gone, replaced by an Integrated Bridge System (IBS) with flat digital ECDIS (Electronic Chart Display) panels and joystick steering. Heavy armoured glass protects the bridge crew, and the interior is kept completely dark during night operations to allow the officers to spot distant ship lights across the ocean.`,
        image: '/interiors/carrier_cic.png',
        imageAlt: 'Interior integrated bridge and digital consoles',
        imagePosition: 'right',
        stats: [
          { label: 'Navigation', value: 'Digital ECDIS charts' },
          { label: 'Steering', value: 'Electronic joystick/helm' },
          { label: 'Protection', value: 'Armoured, glare-proof glass' },
        ],
      },
      {
        id: 'damage-control',
        index: '02',
        title: 'Damage Control Centre',
        subtitle: 'Surviving a Hit',
        body: `Hidden deep inside the hull is the Damage Control Headquarters (HQ1). In the event of battle damage, fire, or flooding, this internal room takes charge of saving the ship. Visakhapatnam is equipped with an Automated Power Management and Damage Control System. Screens show detailed internal schematics of the ship, highlighting temperature spikes or water ingress in specific compartments. From here, officers can internally lock down watertight doors or trigger remote fire suppression systems.`,
        image: '/interiors/kursura_engine.png',
        imageAlt: 'Internal control center representing HQ1 damage control',
        imagePosition: 'left',
        stats: [
          { label: 'System', value: 'Automated Damage Control' },
          { label: 'Features', value: 'Remote watertight door lockdown' },
          { label: 'Sensors', value: 'Internal fire and flood monitors' },
        ],
      },
      {
        id: 'crew-quarters',
        index: '03',
        title: 'Crew Mess & Quarters',
        subtitle: 'Life Below Decks',
        body: `The interior of the ship must sustain over 300 sailors for 45 days at sea. Compared to older ships, the internal habitability of Visakhapatnam is vastly improved. The crew bunks are ergonomically designed to maximise tight spatial constraints in the hull, and the central galley (kitchen) operates 24/7 to produce hundreds of meals in highly confined spaces. The mess areas are arguably the most important internal compartments for maintaining crew morale during long, tense deployments.`,
        image: '/interiors/ship_mess.jpg',
        imageAlt: 'Internal crew mess and dining galley areas',
        imagePosition: 'right',
        stats: [
          { label: 'Capacity', value: '~350 sailors' },
          { label: 'Endurance', value: 'Food and supplies for 45 days' },
          { label: 'Facilities', value: 'Bunks, Galley, Medical Ward' },
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // INS KALVARI — Scorpène-class Attack Submarine
  // ══════════════════════════════════════════════════════════════
  {
    shipId: 'INS_Kalvari',
    heroTagline: 'Tiger Shark of the Deep',
    heroDescription:
      "Inside INS Kalvari lies one of the most confined, high-tech environments in the military world. Packed with silence-focused engineering, every inch of her interior is designed for stealth and lethality.",
    sections: [
      {
        id: 'torpedo-room',
        index: '01',
        title: 'The Torpedo Room',
        subtitle: 'Weapons and Bunks',
        body: `The forward compartment of INS Kalvari's interior is dominated by six massive 533mm torpedo tubes and the complex hydraulic loading mechanisms required to arm them. Space is so tight internally that some off-duty crew members actually sleep in bunks slung directly above or alongside the racks of heavy-weight Black Shark torpedoes and Exocet missiles. Handling these two-tonne weapons inside a violently pitching submarine requires immense skill and specialized internal hoists.`,
        image: '/interiors/kursura_control.png',
        imageAlt: 'Internal torpedo room and weapons stowage',
        imagePosition: 'right',
        stats: [
          { label: 'Tubes', value: '6 forward internal tubes' },
          { label: 'Loading', value: 'Hydraulic handling system' },
          { label: 'Shared Usage', value: 'Serves as crew berthing' },
        ],
      },
      {
        id: 'aip-machinery',
        index: '02',
        title: 'AIP Machinery Compartment',
        subtitle: 'The Silent Heart',
        body: `Further aft lies the highly secretive Air-Independent Propulsion (AIP) compartment. Inside this section, chemical fuel cells generate electricity without the need for external oxygen. To maintain acoustic stealth, every pump, pipe, and motor inside this compartment is mounted on elastic shock-absorbing 'rafts' to prevent any internal vibration from touching the metal hull and radiating out into the ocean. It is an engineering marvel of internal isolation.`,
        image: '/interiors/kursura_engine.png',
        imageAlt: 'Internal machinery and AIP compartment inside a submarine',
        imagePosition: 'left',
        stats: [
          { label: 'Technology', value: 'Fuel-cell based AIP' },
          { label: 'Stealth feature', value: 'Elastic raft mounting' },
          { label: 'Isolation', value: 'Zero hull-metal contact' },
        ],
      },
      {
        id: 'optronic-control',
        index: '03',
        title: 'Digital Control Room',
        subtitle: 'Submarine Integrated Control',
        body: `Unlike the analogue gauges of older submarines, Kalvari's internal control room is dominated by glowing LCD screens of the SUBICS combat management system. There is no traditional optical periscope tube coming down through the ceiling; instead, the commander looks at high-definition digital monitors fed by external optronic masts. The diving officers 'fly' the submarine through the water using electronic joysticks, staring at internal gyroscopic readouts.`,
        image: '/interiors/kursura_control.png',
        imageAlt: 'Digital submarine control room interior',
        imagePosition: 'right',
        stats: [
          { label: 'System', value: 'SUBICS Combat Management' },
          { label: 'Vision', value: 'Digital Optronic screens' },
          { label: 'Controls', value: 'Fly-by-wire joysticks' },
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // INSV KAUNDINYA — Ancient Stitched Sailing Vessel
  // ══════════════════════════════════════════════════════════════
  {
    shipId: 'INSV_Kaundinya',
    heroTagline: 'Sailing Through Two Thousand Years',
    heroDescription:
      "Stepping inside the hull of INSV Kaundinya is like stepping back 2,000 years. The interior is a marvel of ancient carpentry, containing no modern electronics or metal reinforcements.",
    sections: [
      {
        id: 'interior-hull',
        index: '01',
        title: 'The Stitched Inner Hull',
        subtitle: 'Coir and Wood',
        body: `Looking closely at the interior frame, one can see the masterwork of the ancient 'stitched' shipbuilding method. Instead of metal rivets, the internal teak ribs are bound to the overlapping hull planks by thousands of thick coir (coconut fibre) ropes threaded through hand-drilled holes. Inside the ship, the air smells of the fish oil and natural resins used to waterproof the gaps. The flexibility of these internal rope joints allows the ship's entire body to flex safely under the strain of ocean waves.`,
        image: '/interiors/kursura_hull.png',
        imageAlt: 'Interior view of stitched wooden hull ribs and coir ropes',
        imagePosition: 'right',
        stats: [
          { label: 'Fastenings', value: 'Coir rope knots' },
          { label: 'Internal Ribs', value: 'Hand-carved teak frames' },
          { label: 'Waterproofing', value: 'Natural resins and fish oil' },
        ],
      },
      {
        id: 'cargo-hold',
        index: '02',
        title: 'The Central Cargo Hold',
        subtitle: 'Wealth of the Ancients',
        body: `Below the main deck lies the primary internal space — the cargo hold. Historically, this dark, cramped internal belly would be packed to the brim with highly lucrative trade goods bound for Arabia or Southeast Asia: heavy sacks of black pepper, bolts of fine cotton, and amphorae holding fresh water. Today, the crew uses this same sparse internal space to stow modern provisions and sleep on humble bedrolls, just as mariners did two millennia ago.`,
        image: '/interiors/ship_mess.jpg',
        imageAlt: 'Interior cargo hold of the wooden sailing ship',
        imagePosition: 'left',
        stats: [
          { label: 'Historical Cargo', value: 'Spices, textiles, gems' },
          { label: 'Space', value: 'Confined, low-clearance' },
          { label: 'Decking', value: 'Removable wooden grating' },
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // INS ARIHANT — Nuclear Ballistic Missile Submarine
  // ══════════════════════════════════════════════════════════════
  {
    shipId: 'INS_Arihant',
    heroTagline: 'Destroyer of Enemies',
    heroDescription:
      "The interior of INS Arihant is the most heavily guarded space in the Indian military — a complex, highly classified labyrinth containing a miniaturised nuclear reactor and the controls for India's strategic deterrent.",
    sections: [
      {
        id: 'reactor-compartment',
        index: '01',
        title: 'Nuclear Reactor Compartment',
        subtitle: 'The 83 MW Heart',
        body: `The most restricted area inside INS Arihant is the nuclear reactor compartment. Heavily shielded by thick layers of lead, steel, and water to protect the crew from radiation, the compartment houses an 83-megawatt Pressurised Water Reactor (PWR). Inside, uranium fuel rods heat water under immense pressure, converting it to steam. Naval engineers monitor this internal reactor from a heavily shielded manoeuvring room, constantly checking primary coolant loops and core temperatures.`,
        image: '/interiors/carrier_boiler.png',
        imageAlt: 'Internal nuclear reactor shielding and systems representation',
        imagePosition: 'right',
        stats: [
          { label: 'Core', value: '83 MW PWR inside pressure hull' },
          { label: 'Shielding', value: 'Lead, steel, and pure water' },
          { label: 'Control', value: 'Shielded Manoeuvring Room' },
        ],
      },
      {
        id: 'silo-compartment',
        index: '02',
        title: 'Missile Silo Compartment',
        subtitle: 'The Deterrent Within',
        body: `Walking through the central interior of the submarine, crew members pass entirely through the "missile alley" — the compartment housing the massive vertical launch tubes that cut straight through the submarine from the ceiling to the floor. Inside these towering internal cylinders sit the nuclear-tipped K-15 or K-4 ballistic missiles. The launch console inside this compartment requires strict protocols, involving cryptographic codes and simultaneous key-turns by senior officers to initiate a firing sequence.`,
        image: '/interiors/kursura_hull.png',
        imageAlt: 'Internal view of submarine ballistic missile launch tubes',
        imagePosition: 'left',
        stats: [
          { label: 'Structure', value: '4 large vertical silos' },
          { label: 'Security', value: 'Multi-officer cryptographic locks' },
          { label: 'Contents', value: 'K-series SLBMs' },
        ],
      },
      {
        id: 'arihant-control',
        index: '03',
        title: 'Command & Control Room',
        subtitle: 'Navigating the Abyss',
        body: `The internal command room of Arihant is larger than those on conventional submarines due to the ship's massive size (6,000 tons). It acts as both the tactical intelligence centre and the navigation hub. Inside this compartment, the crew monitors long-range sonar arrays to ensure no enemy attack submarines are tailing them. Strategic communication systems remain constantly tuned to extremely low frequency (ELF) radio waves — the only way to receive internal launch orders from the Prime Minister while remaining deep underwater.`,
        image: '/interiors/carrier_cic.png',
        imageAlt: 'Interior of nuclear submarine command center',
        imagePosition: 'right',
        stats: [
          { label: 'Comms', value: 'ELF receiver inside hull' },
          { label: 'Role', value: 'Submarine navigation & defense' },
          { label: 'Sensors', value: 'Advanced sonar processing consoles' },
        ],
      },
    ],
  },
];

export const getShipDetails = (shipId: string): ShipDetails | undefined =>
  SHIP_DETAILS.find((d) => d.shipId === shipId);
