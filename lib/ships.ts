export type ShipType = 'carrier' | 'destroyer' | 'submarine';

export interface Ship {
  id: string;
  name: string;
  type: ShipType;
  displayType: string;
  commissioned: number;
  displacement: string;
  length: string;
  propulsion: string;
  speed: string;
  armament: string;
  role: string;
  notableFeatures: string;
  short: string;
  /** Optional real photo shown on the homepage fleet card */
  profileImage?: string;
}

export const SHIPS: Ship[] = [
  {
    id: 'INS_Vikramaditya',
    name: 'INS Vikramaditya',
    type: 'carrier',
    displayType: 'Aircraft Carrier',
    commissioned: 2013,
    displacement: '~45,400 tons',
    length: '284 meters',
    propulsion: 'Steam turbines (180,000 shp)',
    speed: '30 knots',
    armament: 'MiG-29K fighters, Kamov helicopters, Kashtan CIWS',
    role: 'Fleet air defense & power projection',
    notableFeatures: 'Ski-jump launch system, angled flight deck',
    short: 'India\'s flagship aircraft carrier, capable of operating 30+ fixed-wing aircraft and helicopters.',
    profileImage: '/INS vikrant.jpg',
  },
  {
    id: 'INS_Kolkata',
    name: 'INS Kolkata',
    type: 'destroyer',
    displayType: 'Guided Missile Destroyer',
    commissioned: 2014,
    displacement: '~7,400 tons',
    length: '163 meters',
    propulsion: 'Gas turbine — COGAG configuration',
    speed: '30 knots',
    armament: 'BrahMos supersonic missiles, Barak-8 SAM, torpedoes, AK-630 CIWS',
    role: 'Anti-air, anti-surface and anti-submarine warfare',
    notableFeatures: 'Advanced stealth design, modern AESA radar systems',
    short: 'Lead ship of the Kolkata-class — the most capable stealth destroyer built in India.',
    profileImage: '/INS kolkata.avif',
  },
  {
    id: 'INS_Kursura',
    name: 'INS Kursura',
    type: 'submarine',
    displayType: 'Diesel-Electric Submarine',
    commissioned: 1969,
    displacement: '~1,950 tons',
    length: '91 meters',
    propulsion: 'Diesel-electric engines',
    speed: '16 knots (surface), 19 knots (submerged)',
    armament: 'N/A',
    role: 'Patrol, surveillance, and underwater warfare',
    notableFeatures: 'Preserved as a submarine museum in Visakhapatnam (Vizag). Crew Capacity: ~75 sailors',
    short: 'A diesel-electric submarine, now preserved as a museum ship in Visakhapatnam.',
    profileImage: '/INS kursura.jpg',
  },
  {
    id: 'INS_Visakhapatnam',
    name: 'INS Visakhapatnam',
    type: 'destroyer',
    displayType: 'Guided Missile Destroyer',
    commissioned: 2021,
    displacement: '~7,400 tons',
    length: '163 meters',
    propulsion: 'Gas turbines (COGAG system)',
    speed: '30 knots',
    armament: 'Advanced missile systems',
    role: 'Air defense, anti-surface warfare, anti-submarine warfare',
    notableFeatures: 'Stealth design and advanced missile systems. Aircraft Capacity: 2 helicopters',
    short: 'A modern guided missile destroyer built with stealth design and advanced missile systems.',
    profileImage: '/INS Viskahaptnam.avif',
  },
  {
    id: 'INS_Kalvari',
    name: 'INS Kalvari',
    type: 'submarine',
    displayType: 'Diesel-Electric Attack Submarine',
    commissioned: 2017,
    displacement: '~1,775 tons',
    length: '67 meters',
    propulsion: 'Diesel-electric engines',
    speed: '20 knots (submerged)',
    armament: 'Torpedo systems',
    role: 'Underwater surveillance and attack missions',
    notableFeatures: 'Advanced stealth technology and torpedo systems',
    short: 'A diesel-electric attack submarine featuring advanced stealth technology.',
    profileImage: '/INS Kalavari.jpg',
  },
  {
    id: 'INSV_Kaundinya',
    name: 'INSV Kaundinya',
    type: 'carrier',
    displayType: 'Ancient Stitched Sailing Ship',
    commissioned: 2023,
    displacement: 'N/A',
    length: '~20 meters',
    propulsion: 'Wind-powered sails',
    speed: 'Depends on wind conditions',
    armament: 'N/A',
    role: 'Demonstrating ancient Indian maritime technology',
    notableFeatures: 'Built using traditional stitched shipbuilding technique. Crew Capacity: Small sailing crew',
    short: 'A reconstructed ancient stitched sailing ship demonstrating traditional maritime technology.',
    profileImage: '/INS kaundinya.jpg',
  },
  {
    id: 'INS_Arihant',
    name: 'INS Arihant',
    type: 'submarine',
    displayType: 'Nuclear Ballistic Missile Submarine (SSBN)',
    commissioned: 2016,
    displacement: '~6,000 tons',
    length: '111 meters',
    propulsion: 'Pressurised water nuclear reactor (83 MW)',
    speed: '~24 knots (submerged)',
    armament: 'K-15 Sagarika (750 km) / K-4 (3,500 km) ballistic missiles',
    role: 'Strategic nuclear deterrence',
    notableFeatures: "India's first indigenous nuclear submarine — completes the nuclear triad",
    short: "India's first indigenously built nuclear-powered ballistic missile submarine — the cornerstone of India's sea-based nuclear deterrence.",
    profileImage: '/INS arihant.jpg',
  },
];

export const getShipById = (id: string): Ship | undefined =>
  SHIPS.find((s) => s.id === id);
