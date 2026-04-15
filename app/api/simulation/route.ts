import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const scenario = searchParams.get('scenario');
  const shipId   = searchParams.get('ship') ?? 'any';

  // Per-ship engine failure context
  const engineDesc: Record<string, string> = {
    INS_Vikramaditya:
      'Steam turbine overheating detected in Boiler Room 3. Hull temperature rising above safe threshold.',
    INS_Kolkata:
      'Critical pressure drop in the port-side Rolls-Royce Spey gas turbine. COGAG system failing.',
    INS_Arihant:
      'WARNING: Reactor coolant pressure anomaly detected. Secondary loop temperature exceeding limits.',
  };

  if (scenario === 'engine_failure') {
    return NextResponse.json({
      id: 'engine_failure',
      title: '⚠ Critical Propulsion Failure',
      description:
        engineDesc[shipId] ??
        'A critical failure has been detected in the propulsion system. Immediate action required.',
      targetMesh: shipId === 'INS_Arihant' ? 'mesh_propulsion' : 'mesh_brahmos',
      initialState: { engineFailed: true },
      options: [
        {
          id: 'opt_restart',
          label: 'Force-Restart Propulsion',
          success: false,
          resultMessage:
            '❌ FAILURE: Emergency restart caused a catastrophic thermal spike. The vessel requires immediate dry-dock maintenance. Mission aborted.',
        },
        {
          id: 'opt_fuel',
          label: 'Isolate & Inspect Fuel/Coolant Lines',
          success: true,
          resultMessage:
            '✅ SUCCESS: Blockage found and cleared in primary fuel line. Propulsion restored to 60% capacity. Now sailing under reduced-power protocol.',
        },
        {
          id: 'opt_maint',
          label: 'Deploy Engineering Damage-Control Team',
          success: true,
          resultMessage:
            '✅ SUCCESS: Damage-control team has stabilised the system and prevented further damage. Ship is now operating on auxiliary power pending full repair.',
        },
      ],
    });
  }

  return NextResponse.json({ error: 'Scenario not found' }, { status: 404 });
}
