import { NextResponse } from 'next/server';

/** 
 * Curated specifications — authoritative fallback when Wikipedia 
 * doesn't have the detail level we need.
 */
const SHIP_DB: Record<string, any> = {
  INS_Vikramaditya: {
    displayName: 'INS Vikramaditya',
    type: 'Aircraft Carrier',
    commissioned: '2013',
    displacement: '~45,400 tons',
    length: '284 m',
    propulsion: 'Steam turbines — 180,000 shp',
    speed: '30 knots',
    armament: 'MiG-29K fighters, Kamov Ka-28/Ka-31 helicopters, Kashtan CIWS',
    role: 'Fleet air defense & power projection',
    notableFeatures: 'Ski-jump launch ramp · Angled flight deck · 30+ aircraft capacity',
  },
  INS_Kolkata: {
    displayName: 'INS Kolkata',
    type: 'Guided Missile Destroyer (Kolkata-class)',
    commissioned: '2014',
    displacement: '~7,400 tons',
    length: '163 m',
    propulsion: 'Gas turbines — COGAG configuration',
    speed: '30 knots',
    armament: 'BrahMos supersonic missiles · Barak-8 SAM · Torpedoes · AK-630 CIWS',
    role: 'Anti-air, anti-surface & anti-submarine warfare',
    notableFeatures: 'Advanced stealth hull · MF-STAR AESA radar · First Project-15A destroyer',
  },
  INS_Kursura: {
    displayName: 'INS Kursura',
    type: 'Diesel-Electric Submarine',
    commissioned: '1969',
    displacement: '~1,950 tons',
    length: '91 m',
    propulsion: 'Diesel-electric engines',
    speed: '16 knots (surface), 19 knots (submerged)',
    armament: 'N/A',
    role: 'Patrol, surveillance, and underwater warfare',
    notableFeatures: 'Now preserved as a submarine museum in Visakhapatnam (Vizag) · Crew Capacity: ~75 sailors',
  },
  INS_Visakhapatnam: {
    displayName: 'INS Visakhapatnam',
    type: 'Guided Missile Destroyer',
    commissioned: '2021',
    displacement: '~7,400 tons',
    length: '163 m',
    propulsion: 'Gas turbines (COGAG system)',
    speed: '30 knots',
    armament: 'Advanced missile systems',
    role: 'Air defense, anti-surface warfare, anti-submarine warfare',
    notableFeatures: 'Stealth design · Aircraft Capacity: 2 helicopters',
  },
  INS_Kalvari: {
    displayName: 'INS Kalvari',
    type: 'Diesel-Electric Attack Submarine',
    commissioned: '2017',
    displacement: '~1,775 tons',
    length: '67 m',
    propulsion: 'Diesel-electric engines',
    speed: '20 knots (submerged)',
    armament: 'Torpedo systems',
    role: 'Underwater surveillance and attack missions',
    notableFeatures: 'Advanced stealth technology',
  },
  INSV_Kaundinya: {
    displayName: 'INSV Kaundinya',
    type: 'Ancient Stitched Sailing Ship',
    commissioned: '2023',
    displacement: 'N/A',
    length: '~20 m',
    propulsion: 'Wind-powered sails',
    speed: 'Depends on wind conditions',
    armament: 'N/A',
    role: 'Demonstrating ancient Indian maritime technology',
    notableFeatures: 'Built using traditional stitched shipbuilding technique · Crew Capacity: Small sailing crew',
  },
  INS_Arihant: {
    displayName: 'INS Arihant',
    type: 'Nuclear Ballistic Missile Submarine (SSBN)',
    commissioned: '2016',
    displacement: '~6,000 tons',
    length: '111 m',
    propulsion: 'Pressurised water nuclear reactor — 83 MW',
    speed: '~24 knots (submerged)',
    armament: 'K-15 Sagarika (750 km) · K-4 ballistic missiles (3,500 km)',
    role: 'Strategic nuclear deterrence',
    notableFeatures: "India's first indigenous nuclear submarine · Completes nuclear triad",
  },
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const name = searchParams.get('name') ?? '';

  const local = SHIP_DB[name];
  if (!local) {
    return NextResponse.json({ error: 'Ship not found' }, { status: 404 });
  }

  // Try Wikipedia for the prose description
  let description = '';
  let thumbnail: string | null = null;
  try {
    const wikiRes = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(name)}`,
      { next: { revalidate: 3600 } }   // cache for 1 h
    );
    if (wikiRes.ok) {
      const wiki = await wikiRes.json();
      description = wiki.extract ?? '';
      thumbnail = wiki.thumbnail?.source ?? null;
    }
  } catch {
    // Wikipedia unreachable — use fallback description
  }

  if (!description) {
    const fallbackDesc: Record<string, string> = {
      INS_Vikramaditya: "INS Vikramaditya is a modified Kiev-class aircraft carrier and the flagship of the Indian Navy. Formerly known as Admiral Gorshkov, she was commissioned into the Indian Navy in 2013 after extensive refit in Russia.",
      INS_Kolkata: "INS Kolkata is the lead ship of the Kolkata-class guided-missile destroyers of the Indian Navy. She is one of the largest and most advanced destroyers of the Indian Navy, incorporating advanced stealth features and a powerful weapons suite.",
      INS_Arihant: "INS Arihant is India's first indigenously built nuclear-powered ballistic missile submarine. She was launched in 2009 and commissioned in 2016, completing India's nuclear triad of land, air and sea-based nuclear strike capability.",
      INS_Kursura: "INS Kursura (S20) was a Kalvari-class diesel-electric submarine of the Indian Navy. She was India's fifth submarine and is now serving as a museum ship in Visakhapatnam.",
      INS_Visakhapatnam: "INS Visakhapatnam is the lead ship of the Visakhapatnam-class stealth guided-missile destroyers of the Indian Navy.",
      INS_Kalvari: "INS Kalvari is the first of the six Scorpène-class submarines built for the Indian Navy. It is a diesel-electric attack submarine designed with advanced stealth features.",
      INSV_Kaundinya: "INSV Kaundinya is a reconstructed ancient stitched sailing ship built by the Indian Navy to demonstrate traditional Indian maritime technology.",
    };
    description = fallbackDesc[name] ?? '';
  }

  return NextResponse.json({
    name: local.displayName,
    type: local.type,
    description,
    thumbnail,
    specifications: {
      commissioned: local.commissioned,
      displacement: local.displacement,
      length: local.length,
      propulsion: local.propulsion,
      speed: local.speed,
      armament: local.armament,
      role: local.role,
      notableFeatures: local.notableFeatures,
    },
  });
}
