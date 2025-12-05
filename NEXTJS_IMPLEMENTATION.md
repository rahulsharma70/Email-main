# Next.js Implementation Guide

This document shows the TypeScript/React components for the Kundli chart functionality.

## File Structure

```
src/
├── app/
│   └── kundli/
│       └── page-example.tsx          # Example usage page
├── components/
│   └── astrology/
│       ├── KundliChart.tsx           # Main chart component
│       ├── KundliTabs.tsx            # Tab navigation component
│       └── ChartTabs.tsx             # Sub-tabs for charts
└── lib/
    └── astrology/
        ├── types.ts                  # TypeScript interfaces
        └── mappers.ts                # Data transformation functions
```

## Key Components

### 1. TypeScript Interfaces (`src/lib/astrology/types.ts`)

Defines all data structures:
- `ChartStyle`: "north" | "south"
- `HouseData`: House structure with planets
- `PlanetaryPosition`: Planet data from API
- `KundliChartProps`: Props for chart component

### 2. Data Mapper (`src/lib/astrology/mappers.ts`)

Function: `buildHousesFromPlanetaryPositions()`
- Converts planetary positions array into 12 houses structure
- Maps planet names to abbreviations (Su, Mo, Ma, etc.)
- Maps sign names to abbreviations (Ar, Ta, Ge, etc.)

### 3. KundliChart Component (`src/components/astrology/KundliChart.tsx`)

**Features:**
- North Indian diamond layout (with TODO for exact geometry)
- South Indian square grid layout
- Highlights Lagna (1st house) with blue border/background
- Shows house number, sign abbreviation, and planet badges
- Responsive design with Tailwind CSS

**Props:**
```typescript
{
  chartStyle: "north" | "south";
  lagnaSign: string;
  houses: HouseData[];
}
```

### 4. Tab Components

**KundliTabs** (`src/components/astrology/KundliTabs.tsx`):
- Main tab navigation (Overview, Charts, Dasha, Predictions, Nakshatra)
- Defaults to "Charts" tab when horoscope is generated

**ChartTabs** (`src/components/astrology/ChartTabs.tsx`):
- Sub-tabs within Charts section
- Lagna Chart (D1) - shows KundliChart
- Navamsa (D9) - placeholder
- More Charts - placeholder

## Usage Example

See `src/app/kundli/page-example.tsx` for complete implementation:

1. **Data Structure**: Example KundliData with planetary positions
2. **Mapping**: Uses `buildHousesFromPlanetaryPositions()` to create houses
3. **Layout**: 
   - Header with name and Lagna info
   - Tabs navigation
   - Charts tab with sub-tabs
   - Chart displayed above Basic Info and Planetary Positions table

## Integration with Python Backend

To integrate with your existing Flask backend:

1. **API Endpoint**: Create `/api/kundli/calculate` that returns:
```json
{
  "name": "John Doe",
  "lagnaSign": "Libra",
  "lagnaNakshatra": "Swati",
  "planetaryPositions": [...],
  "houses": [...]
}
```

2. **Fetch Data**: Use `fetch()` or `axios` in your page component
3. **Transform**: Use `buildHousesFromPlanetaryPositions()` to prepare data for chart

## Styling

All components use Tailwind CSS:
- No inline styles
- Responsive design (mobile-first)
- Consistent color scheme (blue/purple gradients)
- Hover effects and transitions

## Next Steps

1. Refine North Indian diamond geometry (marked with TODO)
2. Add Navamsa chart calculation and display
3. Implement Dasha timeline visualization
4. Add predictions content
5. Enhance Nakshatra analysis display

