import { kolkataExam } from './exams/kolkata';
import { visakhapatnamExam } from './exams/visakhapatnam';
import { kalvariExam } from './exams/kalvari';
import { kaundinyaExam } from './exams/kaundinya';
import { arihantExam } from './exams/arihant';

export interface MCQOption {
  id: string;
  text: string;
}

export interface ExamQuestion {
  id: string;
  question: string;
  options: MCQOption[];
  correctOptionId: string;
  points: number;
}

export interface ShipExam {
  shipId: string;
  passingScore: number;
  missionInstructions: string;
  precautions: string[];
  questions: ExamQuestion[];
}

// Extract kursura and vikramaditya from the local arrays and merge them with the imports.
const kursuraExam: ShipExam = {
    shipId: 'INS_Kursura',
    passingScore: 90,
    missionInstructions: "Congratulations, Cadet! You have demonstrated exceptional knowledge of the Foxtrot-class submarine's capabilities. You are hereby cleared for 'Operation Silent Hunter' — a deep-sea intelligence gathering mission in the Bay of Bengal.",
    precautions: [
      "Ensure all hull valves are strictly monitored during the 250m depth descent.",
      "Strict acoustic discipline must be maintained; limit internal metal-on-metal contact.",
      "Red night-vision lighting protocols must be initiated 30 minutes prior to periscope depth operations."
    ],
    questions: [
      { id: 'q1', question: 'Which country built the Foxtrot-class submarines like INS Kursura?', options: [{ id: 'a', text: 'United States' }, { id: 'b', text: 'Soviet Union' }, { id: 'c', text: 'United Kingdom' }, { id: 'd', text: 'France' }], correctOptionId: 'b', points: 10 },
      { id: 'q2', question: 'What is the maximum operational depth of INS Kursura?', options: [{ id: 'a', text: '100 metres' }, { id: 'b', text: '150 metres' }, { id: 'c', text: '250 metres' }, { id: 'd', text: '400 metres' }], correctOptionId: 'c', points: 10 },
      { id: 'q3', question: 'What type of propulsion system powers INS Kursura?', options: [{ id: 'a', text: 'Nuclear reactor' }, { id: 'b', text: 'Diesel-Electric' }, { id: 'c', text: 'Air-Independent Propulsion (AIP)' }, { id: 'd', text: 'Gas Turbine' }], correctOptionId: 'b', points: 10 },
      { id: 'q4', question: 'How many diesel engines does INS Kursura have for surface running?', options: [{ id: 'a', text: 'One' }, { id: 'b', text: 'Two' }, { id: 'c', text: 'Three' }, { id: 'd', text: 'Four' }], correctOptionId: 'c', points: 10 },
      { id: 'q5', question: 'What is the primary function of the aft engine room while submerged?', options: [{ id: 'a', text: 'To run diesel engines' }, { id: 'b', text: 'To generate oxygen' }, { id: 'c', text: 'To run the 1,350 HP electric motors silently' }, { id: 'd', text: 'To process sensor data' }], correctOptionId: 'c', points: 10 },
      { id: 'q6', question: 'During tactical conditions, what light colour is used in the control room to preserve night vision?', options: [{ id: 'a', text: 'Blue' }, { id: 'b', text: 'Green' }, { id: 'c', text: 'Amber' }, { id: 'd', text: 'Red' }], correctOptionId: 'd', points: 10 },
      { id: 'q7', question: 'What type of hull design does INS Kursura utilise to withstand deep-sea crushing forces?', options: [{ id: 'a', text: 'Single Hull' }, { id: 'b', text: 'Double Hull' }, { id: 'c', text: 'Titanium Shell' }, { id: 'd', text: 'Composite Hull' }], correctOptionId: 'b', points: 10 },
      { id: 'q8', question: 'How many personnel operate within the windowless Control Room of INS Kursura?', options: [{ id: 'a', text: '3 - 5 personnel' }, { id: 'b', text: '8 - 12 personnel' }, { id: 'c', text: '15 - 20 personnel' }, { id: 'd', text: 'Only the Commanding Officer' }], correctOptionId: 'b', points: 10 },
      { id: 'q9', question: 'Approximately how many analogue gauges comprise the primary instrument suite in the Control Room?', options: [{ id: 'a', text: 'Under 50' }, { id: 'b', text: 'Around 100' }, { id: 'c', text: 'Over 200' }, { id: 'd', text: 'None, it is fully digital' }], correctOptionId: 'c', points: 10 },
      { id: 'q10', question: 'For how long did INS Kursura serve the Indian Navy?', options: [{ id: 'a', text: '10 years' }, { id: 'b', text: '21 years' }, { id: 'c', text: '32 years (1969 to 2001)' }, { id: 'd', text: '45 years' }], correctOptionId: 'c', points: 10 },
      { id: 'q11', question: 'What is the primary material used in the construction of Kursura\'s inner pressure hull?', options: [{ id: 'a', text: 'Aluminium Alloy' }, { id: 'b', text: 'High-Tensile Steel' }, { id: 'c', text: 'Carbon Fibre' }, { id: 'd', text: 'Lead' }], correctOptionId: 'b', points: 10 },
      { id: 'q12', question: 'What is the maximum submerged speed of INS Kursura operating solely on electric motors?', options: [{ id: 'a', text: '8 knots' }, { id: 'b', text: '15 knots' }, { id: 'c', text: '22 knots' }, { id: 'd', text: '35 knots' }], correctOptionId: 'b', points: 10 },
      { id: 'q13', question: 'In which city is the INS Kursura currently preserved as a submarine museum?', options: [{ id: 'a', text: 'Mumbai' }, { id: 'b', text: 'Kochi' }, { id: 'c', text: 'Visakhapatnam' }, { id: 'd', text: 'Chennai' }], correctOptionId: 'c', points: 10 },
      { id: 'q14', question: 'How many torpedo tubes does a standard Foxtrot-class submarine have in its bow section?', options: [{ id: 'a', text: '4' }, { id: 'b', text: '6' }, { id: 'c', text: '8' }, { id: 'd', text: '10' }], correctOptionId: 'b', points: 10 },
      { id: 'q15', question: 'Which instrument is entirely relied upon by the helmsmen when operating under tactical conditions without visual aids?', options: [{ id: 'a', text: 'Active Sonar Pings' }, { id: 'b', text: 'Analogue depth and trim gauges' }, { id: 'c', text: 'GPS Satellites' }, { id: 'd', text: 'Laser rangefinders' }], correctOptionId: 'b', points: 10 },
      { id: 'q16', question: 'What generates the immense 2,000 horsepower rating per unit in the aft engine room?', options: [{ id: 'a', text: 'The stern battery banks' }, { id: 'b', text: 'The diesel engines' }, { id: 'c', text: 'The main reactor core' }, { id: 'd', text: 'The electric pumpjets' }], correctOptionId: 'b', points: 10 },
      { id: 'q17', question: 'What is the NATO reporting name for the Soviet Project 641 submarines, to which Kursura belongs?', options: [{ id: 'a', text: 'Kilo' }, { id: 'b', text: 'Foxtrot' }, { id: 'c', text: 'Romeo' }, { id: 'd', text: 'Whiskey' }], correctOptionId: 'b', points: 10 },
      { id: 'q18', question: 'During its operational life, Kursura played a crucial role during which war?', options: [{ id: 'a', text: '1961 Operation Vijay' }, { id: 'b', text: '1965 Indo-Pakistani War' }, { id: 'c', text: '1971 Indo-Pakistani War' }, { id: 'd', text: '1999 Kargil War' }], correctOptionId: 'c', points: 10 },
      { id: 'q19', question: 'What specific naval capability does a "Diesel-Electric" submarine lack compared to a nuclear submarine?', options: [{ id: 'a', text: 'The ability to fire torpedoes' }, { id: 'b', text: 'Indefinite underwater endurance without needing to surface or snorkel for air' }, { id: 'c', text: 'A functioning control room' }, { id: 'd', text: 'The ability to dive deeper than 50 metres' }], correctOptionId: 'b', points: 10 },
      { id: 'q20', question: 'Why must the engine room be secured and silent during a tactical dive?', options: [{ id: 'a', text: 'To prevent overheating' }, { id: 'b', text: 'To avoid detection by enemy passive sonar' }, { id: 'c', text: 'To conserve oxygen for the crew' }, { id: 'd', text: 'Because water pressure stops the crank shafts' }], correctOptionId: 'b', points: 10 },
      { id: 'q21', question: 'What sits directly outside the inner pressure hull of the INS Kursura?', options: [{ id: 'a', text: 'The Combat Information Center' }, { id: 'b', text: 'The outer hull layer' }, { id: 'c', text: 'The crew quarters' }, { id: 'd', text: 'The torpedo racks' }], correctOptionId: 'b', points: 10 },
      { id: 'q22', question: 'How are batteries recharged on the INS Kursura?', options: [{ id: 'a', text: 'By laying underwater cables at port' }, { id: 'b', text: 'By running the diesel engines near the surface' }, { id: 'c', text: 'By using dedicated nuclear fuel cells' }, { id: 'd', text: 'By deploying solar panels on the deck' }], correctOptionId: 'b', points: 10 },
      { id: 'q23', question: 'What is the primary visual identification feature of a Foxtrot class submarine?', options: [{ id: 'a', text: 'A completely flat deck' }, { id: 'b', text: 'A large, stepped conning tower (sail) housing periscopes and sensors' }, { id: 'c', text: 'Twin nuclear exhaust venting stacks' }, { id: 'd', text: 'A stealth-angled bow structure' }], correctOptionId: 'b', points: 10 },
      { id: 'q24', question: 'Which of the following describes the atmosphere inside the engine room while surfaced?', options: [{ id: 'a', text: 'Silent, air-conditioned, and bright' }, { id: 'b', text: 'Loud, hot, and oil-slicked' }, { id: 'c', text: 'Acoustically dampened and pressurized' }, { id: 'd', text: 'Filled with breathable oxygen mixture only' }], correctOptionId: 'b', points: 10 },
      { id: 'q25', question: 'What is the primary indicator of depth for the helmsman?', options: [{ id: 'a', text: 'Looking out of the periscope' }, { id: 'b', text: 'Analogue depth gauges in the Control Room' }, { id: 'c', text: 'Verbal communication from the engine room' }, { id: 'd', text: 'Digital HUD projections' }], correctOptionId: 'b', points: 10 }
    ]
};

const vikramadityaExam: ShipExam = {
    shipId: 'INS_Vikramaditya',
    passingScore: 90,
    missionInstructions: "Congratulations, Air Officer! You have proven your mastery of carrier operations. You are cleared to take command of Flight Operations during 'Exercise Blue Water', managing our MiG-29K interceptors and strike packages.",
    precautions: [
      "Cross-verify MR-360 Podkat radar sweeps every 3 minutes.",
      "Clear the hangar deck elevators prior to any deck-launch sequence.",
      "Monitor all 8 steam boilers rigidly to maintain 180,000 shp during aircraft recovery speeds."
    ],
    questions: [
      { id: 'q1', question: 'What is the primary offensive aircraft stationed in the hangar bay of INS Vikramaditya?', options: [{ id: 'a', text: 'F/A-18 Super Hornet' }, { id: 'b', text: 'MiG-29K Interceptor' }, { id: 'c', text: 'Dassault Rafale' }, { id: 'd', text: 'Sukhoi Su-30MKI' }], correctOptionId: 'b', points: 10 },
      { id: 'q2', question: 'What protects the aircraft stowed in the lower hangar bay from the corrosive ocean environment?', options: [{ id: 'a', text: 'Nothing, it is an open-air deck' }, { id: 'b', text: 'Reinforced steel bulkheads enclosing the cavernous internal space' }, { id: 'c', text: 'Titanium shrink-wrap around the aircraft' }, { id: 'd', text: 'Constantly running dehumidifier fans without walls' }], correctOptionId: 'b', points: 10 },
      { id: 'q3', question: 'How are aircraft transferred between the internal hangar and the flight deck?', options: [{ id: 'a', text: 'They are pushed up a ramp by tractors' }, { id: 'b', text: 'Via 2 heavy-duty internal elevators' }, { id: 'c', text: 'Using overhead deck cranes deployed over the side' }, { id: 'd', text: 'They fly out from side hatches' }], correctOptionId: 'b', points: 10 },
      { id: 'q4', question: 'What is the total shaft horsepower generated by the engine rooms of INS Vikramaditya?', options: [{ id: 'a', text: '40,000 shp' }, { id: 'b', text: '80,000 shp' }, { id: 'c', text: '180,000 shp' }, { id: 'd', text: '300,000 shp' }], correctOptionId: 'c', points: 10 },
      { id: 'q5', question: 'What kind of main propulsion system drives the INS Vikramaditya?', options: [{ id: 'a', text: 'Nuclear Reactors' }, { id: 'b', text: 'High-pressure Steam Boilers and Turbines' }, { id: 'c', text: 'Diesel Engine Generators only' }, { id: 'd', text: 'Aero-derivative Gas Turbines (COGAG)' }], correctOptionId: 'b', points: 10 },
      { id: 'q6', question: 'How many high-pressure steam boilers operate deep within the ship\'s bowels?', options: [{ id: 'a', text: 'Two' }, { id: 'b', text: 'Four' }, { id: 'c', text: 'Eight' }, { id: 'd', text: 'Twelve' }], correctOptionId: 'c', points: 10 },
      { id: 'q7', question: 'Where is the Combat Information Centre (CIC) located to protect it from damage?', options: [{ id: 'a', text: 'Exposed on the open flight deck' }, { id: 'b', text: 'Buried deep within the island superstructure and lower decks' }, { id: 'c', text: 'In the aft-most portion of the stern' }, { id: 'd', text: 'Directly inside the engine room' }], correctOptionId: 'b', points: 10 },
      { id: 'q8', question: 'What primary sensor feed is integrated into the CIC tactical consoles to track bogeys?', options: [{ id: 'a', text: 'Bow-mounted active sonar' }, { id: 'b', text: 'MR-360 Podkat 3D Radar' }, { id: 'c', text: 'Optical periscope cameras' }, { id: 'd', text: 'Ground-penetrating radar' }], correctOptionId: 'b', points: 10 },
      { id: 'q9', question: 'Unlike the bridge, the Combat Information Centre operates in what kind of environment?', options: [{ id: 'a', text: 'Windowless and dark, filled with glowing consoles' }, { id: 'b', text: 'Brightly sunlit with panoramic windows' }, { id: 'c', text: 'De-pressurized for fast evacuation' }, { id: 'd', text: 'Fully autonomous with no human operators' }], correctOptionId: 'a', points: 10 },
      { id: 'q10', question: 'What safety measure is placed in the Hangar Deck to prevent fires from spreading?', options: [{ id: 'a', text: 'Liquid nitrogen flood valves' }, { id: 'b', text: 'Fire-suppression curtains dividing the bay' }, { id: 'c', text: 'Ejecting troubled aircraft off the side automatically' }, { id: 'd', text: 'Sealing the deck in a vacuum' }], correctOptionId: 'b', points: 10 },
      { id: 'q11', question: 'How large is the crew operating INS Vikramaditya?', options: [{ id: 'a', text: 'Around 300 personnel' }, { id: 'b', text: 'Approximately 800 personnel' }, { id: 'c', text: 'Over 1,600 personnel' }, { id: 'd', text: 'Exactly 5,000 personnel' }], correctOptionId: 'c', points: 10 },
      { id: 'q12', question: 'In the event of an incoming anti-ship missile, who directs the friendly interceptors from the carrier?', options: [{ id: 'a', text: 'Air-traffic controllers inside the CIC' }, { id: 'b', text: 'The Chief Engineer in the boiler room' }, { id: 'c', text: 'The Deck Landing Officer' }, { id: 'd', text: 'Helmsmen inside the bridge' }], correctOptionId: 'a', points: 10 },
      { id: 'q13', question: 'What is the role of Kamov helicopters stored in the hangar?', options: [{ id: 'a', text: 'High-altitude strategic bombing' }, { id: 'b', text: 'Anti-Submarine Warfare (ASW) and Airborne Early Warning (AEW)' }, { id: 'c', text: 'Deep land penetration strikes' }, { id: 'd', text: 'Transporting main battle tanks' }], correctOptionId: 'b', points: 10 },
      { id: 'q14', question: 'What primary sensory cue do engineers rely on while working in the steam boiler rooms?', options: [{ id: 'a', text: 'Silence and vibration-free feedback' }, { id: 'b', text: 'Monitoring pressure gauges, dials, and turbine RPMs amidst loud environments' }, { id: 'c', text: 'AESA digital screens only' }, { id: 'd', text: 'Direct line-of-sight to the ocean exterior' }], correctOptionId: 'b', points: 10 },
      { id: 'q15', question: 'Before its acquisition by the Indian Navy, what class of ship was the INS Vikramaditya originally laid down as?', options: [{ id: 'a', text: 'Nimitz-class' }, { id: 'b', text: 'Kiev-class' }, { id: 'c', text: 'Centaur-class' }, { id: 'd', text: 'Invincible-class' }], correctOptionId: 'b', points: 10 },
      { id: 'q16', question: 'What specific type of launch system is used on Vikramaditya\'s flight deck?', options: [{ id: 'a', text: 'CATOBAR (Steam Catapults)' }, { id: 'b', text: 'STOBAR (Short Take-Off But Arrested Recovery with a ski-jump)' }, { id: 'c', text: 'EMALS (Electromagnetic)' }, { id: 'd', text: 'VTOL exclusively' }], correctOptionId: 'b', points: 10 },
      { id: 'q17', question: 'How is the combat intelligence gathered by the Podkat radar utilized?', options: [{ id: 'a', text: 'It is fed directly to the ship\'s propellers to avoid reefs' }, { id: 'b', text: 'It is analyzed by electronic warfare officers in the CIC' }, { id: 'c', text: 'It triggers automatic deployment of the anchor' }, { id: 'd', text: 'It is only recorded and never used in real-time' }], correctOptionId: 'b', points: 10 },
      { id: 'q18', question: 'What internal challenge must engineers constantly manage regarding the ship\'s propulsion?', options: [{ id: 'a', text: 'Maintaining extreme pressure in the 8 steam boilers' }, { id: 'b', text: 'Cooling the nuclear fuel rods' }, { id: 'c', text: 'Replacing the batteries every 24 hours' }, { id: 'd', text: 'Sailing directionally using the wind' }], correctOptionId: 'a', points: 10 },
      { id: 'q19', question: 'If an aircraft needs full avionics servicing, where is this performed?', options: [{ id: 'a', text: 'On the extreme edge of the flight deck' }, { id: 'b', text: 'In distinct maintenance zones within the hangar bay' }, { id: 'c', text: 'In the Operations Room' }, { id: 'd', text: 'Ashore, it cannot be done on the ship' }], correctOptionId: 'b', points: 10 },
      { id: 'q20', question: 'What is the "island" on the INS Vikramaditya?', options: [{ id: 'a', text: 'A small piece of land claimed by the vessel' }, { id: 'b', text: 'The tower-like superstructure on the flight deck housing the bridge and radars' }, { id: 'c', text: 'The secure vault for nuclear deterrents' }, { id: 'd', text: 'The isolated medical bay' }], correctOptionId: 'b', points: 10 },
      { id: 'q21', question: 'What powers the ship\'s four massive turbines to enable its 30-knot top speed?', options: [{ id: 'a', text: 'Pressurised Steam' }, { id: 'b', text: 'Jet Fuel' }, { id: 'c', text: 'Liquid Hydrogen' }, { id: 'd', text: 'High-voltage electric banks' }], correctOptionId: 'a', points: 10 },
      { id: 'q22', question: 'What environment characteristic differentiates the CIC from the bridge?', options: [{ id: 'a', text: 'The CIC has 360-degree windows' }, { id: 'b', text: 'The CIC requires absolute silence and is deeply chilled' }, { id: 'c', text: 'The captain steers the ship visually from the CIC' }, { id: 'd', text: 'The CIC relies purely on tactical data feeds without external windows' }], correctOptionId: 'd', points: 10 },
      { id: 'q23', question: 'What physical sensation characterizes the lower engineering spaces of the vessel?', options: [{ id: 'a', text: 'Intensely cold and quiet' }, { id: 'b', text: 'Intensely hot, with deafening roar of steam and marine fuel smell' }, { id: 'c', text: 'Completely motionless, damped by acoustic tiles' }, { id: 'd', text: 'Humming silently with pure electric power' }], correctOptionId: 'b', points: 10 },
      { id: 'q24', question: 'Why are the hangar deck bulkheads so heavily reinforced?', options: [{ id: 'a', text: 'To act as a secondary ramming hull' }, { id: 'b', text: 'To contain accidental aviation fuel detonations and support the flight deck weight' }, { id: 'c', text: 'To lower the center of gravity exclusively' }, { id: 'd', text: 'To block radiation from the nuclear plant' }], correctOptionId: 'b', points: 10 },
      { id: 'q25', question: 'Which of the following is true regarding INS Vikramaditya\'s overall status?', options: [{ id: 'a', text: 'It is a decommissioned museum ship' }, { id: 'b', text: 'It currently serves as the flagship of the Indian Navy' }, { id: 'c', text: 'It is a pure helicopter transport vessel' }, { id: 'd', text: 'It is an active ballistic missile submarine' }], correctOptionId: 'b', points: 10 }
    ]
};

export const EXAM_DATA: ShipExam[] = [
  kursuraExam,
  vikramadityaExam,
  kolkataExam,
  visakhapatnamExam,
  kalvariExam,
  kaundinyaExam,
  arihantExam,
];

export const getExamData = (shipId: string): ShipExam | undefined => {
  return EXAM_DATA.find((exam) => exam.shipId === shipId);
};
