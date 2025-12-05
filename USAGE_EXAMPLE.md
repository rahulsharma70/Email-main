# Usage Example - KundliChart Component

## Quick Start

```tsx
import KundliChart from "@/components/astrology/KundliChart";
import { buildHousesFromPlanetaryPositions } from "@/lib/astrology/mappers";

const KundliResultPage = () => {
  // You will get this data from your backend / API.
  const planetRows: PlanetRow[] = [
    { planet: "Sun", sign: "Scorpio", degree: 15.5, house: 2, nakshatra: "Anuradha", pada: 2 },
    { planet: "Moon", sign: "Libra", degree: 8.3, house: 1, nakshatra: "Swati", pada: 1 },
    // ... more planets
  ];

  const houses = buildHousesFromPlanetaryPositions(planetRows);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Kundli for RAHUL SHARMA</h2>
        <p className="text-sm text-gray-600">
          Lagna: Libra | Birth Nakshatra: Swati (Pada 1)
        </p>
      </div>
      
      {/* Tabs wrapper here (Overview | Charts | Dasha | Predictions | Nakshatra) */}
      
      {/* Inside Charts tab: */}
      <KundliChart chartStyle="north" lagnaSign="Libra" houses={houses} />
      
      {/* Below chart: Basic Info + Planetary Positions tables, etc. */}
    </div>
  );
};
```

## Data Structure

### PlanetRow Interface
```typescript
interface PlanetRow {
  planet: string;      // "Sun", "Moon", "Mars", etc.
  sign: string;        // "Libra", "Capricorn"
  degree: number;      // 0–30
  house: number;       // 1–12
  nakshatra: string;   // "Swati"
  pada: number;        // 1–4
}
```

### HouseData Interface
```typescript
interface HouseData {
  houseNumber: number;
  sign: string;
  planets: string[];   // ["Su", "Mo", "Me"]
}
```

## Component Props

```typescript
<KundliChart
  chartStyle="north"  // or "south"
  lagnaSign="Libra"   // Lagna sign name
  houses={houses}      // Array of 12 HouseData objects
/>
```

## Features

- **North Indian Style**: Diamond layout with diagonal lines
- **Lagna Highlighting**: House 1 (Lagna) is highlighted with amber background
- **Planet Abbreviations**: Automatically converts planet names to abbreviations (Su, Mo, Ma, etc.)
- **Responsive**: Works on mobile and desktop
- **Clean Design**: Simple, clean grid layout

## Integration with Backend

1. Fetch planetary positions from your API
2. Transform data to `PlanetRow[]` format
3. Use `buildHousesFromPlanetaryPositions()` to create houses array
4. Pass to `KundliChart` component

## Example API Response Mapping

```typescript
// Your API returns:
const apiResponse = {
  planets: [
    { name: "Sun", sign: "Scorpio", degree: 15.5, house: 2, nakshatra: "Anuradha", pada: 2 },
    // ...
  ]
};

// Transform to PlanetRow[]
const planetRows: PlanetRow[] = apiResponse.planets.map(p => ({
  planet: p.name,
  sign: p.sign,
  degree: p.degree,
  house: p.house,
  nakshatra: p.nakshatra,
  pada: p.pada,
}));

// Build houses
const houses = buildHousesFromPlanetaryPositions(planetRows);
```

