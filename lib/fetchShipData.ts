export interface ShipData {
  name: string;
  description: string;
  type: string;
  thumbnail?: string;
  specifications: {
    displacement: string;
    speed: string;
    weapons: string;
  };
}

export async function fetchShipData(name: string): Promise<ShipData | null> {
  try {
    const res = await fetch(`/api/ship?name=${encodeURIComponent(name)}`);
    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    console.error("Failed to fetch ship data", err);
    return null;
  }
}
