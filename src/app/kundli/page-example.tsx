/**
 * Example Kundli Result Page
 * This shows how to use the KundliChart component with tabs
 */

'use client';

import React from 'react';
import KundliChart from '@/components/astrology/KundliChart';
import KundliTabs, { TabPanel } from '@/components/astrology/KundliTabs';
import ChartTabs, { ChartTabPanel } from '@/components/astrology/ChartTabs';
import { buildHousesFromPlanetaryPositions } from '@/lib/astrology/mappers';
import { PlanetaryPosition, HouseData } from '@/lib/astrology/types';

// Example data structure (this would come from your API)
interface KundliData {
  name: string;
  lagnaSign: string;
  lagnaNakshatra: string;
  planetaryPositions: PlanetaryPosition[];
  houses: { houseNumber: number; sign: string }[];
}

export default function KundliPage() {
  // Example data - replace with actual API call
  const kundliData: KundliData = {
    name: "John Doe",
    lagnaSign: "Libra",
    lagnaNakshatra: "Swati",
    houses: [
      { houseNumber: 1, sign: "Libra" },
      { houseNumber: 2, sign: "Scorpio" },
      { houseNumber: 3, sign: "Sagittarius" },
      { houseNumber: 4, sign: "Capricorn" },
      { houseNumber: 5, sign: "Aquarius" },
      { houseNumber: 6, sign: "Pisces" },
      { houseNumber: 7, sign: "Aries" },
      { houseNumber: 8, sign: "Taurus" },
      { houseNumber: 9, sign: "Gemini" },
      { houseNumber: 10, sign: "Cancer" },
      { houseNumber: 11, sign: "Leo" },
      { houseNumber: 12, sign: "Virgo" },
    ],
    planetaryPositions: [
      { planet: "Sun", sign: "Scorpio", degree: 15.5, house: 2, nakshatra: "Anuradha", pada: 2 },
      { planet: "Moon", sign: "Libra", degree: 8.3, house: 1, nakshatra: "Swati", pada: 1 },
      { planet: "Mars", sign: "Aries", degree: 22.1, house: 7, nakshatra: "Bharani", pada: 3 },
      { planet: "Mercury", sign: "Scorpio", degree: 18.7, house: 2, nakshatra: "Anuradha", pada: 2 },
      { planet: "Jupiter", sign: "Pisces", degree: 5.2, house: 6, nakshatra: "Uttara Bhadrapada", pada: 1 },
      { planet: "Venus", sign: "Libra", degree: 12.4, house: 1, nakshatra: "Swati", pada: 1 },
      { planet: "Saturn", sign: "Capricorn", degree: 28.9, house: 4, nakshatra: "Uttara Ashadha", pada: 4 },
      { planet: "Rahu", sign: "Cancer", degree: 10.6, house: 10, nakshatra: "Pushya", pada: 2 },
      { planet: "Ketu", sign: "Capricorn", degree: 10.6, house: 4, nakshatra: "Uttara Ashadha", pada: 2 },
    ],
  };

  // Build houses data from planetary positions
  const houses: HouseData[] = buildHousesFromPlanetaryPositions(
    kundliData.planetaryPositions,
    kundliData.houses
  );

  // Tab configuration
  const tabs = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'charts', label: 'Charts', icon: '🔮' },
    { id: 'dasha', label: 'Dasha', icon: '📅' },
    { id: 'predictions', label: 'Predictions', icon: '🔮' },
    { id: 'nakshatra', label: 'Nakshatra', icon: '⭐' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Kundli for {kundliData.name}
          </h1>
          <p className="text-gray-600">
            Lagna: <span className="font-semibold">{kundliData.lagnaSign}</span> | 
            Birth Nakshatra: <span className="font-semibold">{kundliData.lagnaNakshatra}</span>
          </p>
        </div>

        {/* Tabs */}
        <KundliTabs defaultTab="charts" tabs={tabs}>
          {/* Overview Tab */}
          <TabPanel tabId="overview">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold mb-4">Basic Information</h2>
                <dl className="space-y-3">
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Name</dt>
                    <dd className="mt-1 text-sm text-gray-900">{kundliData.name}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Lagna</dt>
                    <dd className="mt-1 text-sm text-gray-900">{kundliData.lagnaSign}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Birth Nakshatra</dt>
                    <dd className="mt-1 text-sm text-gray-900">{kundliData.lagnaNakshatra}</dd>
                  </div>
                </dl>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold mb-4">Planetary Positions</h2>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Planet</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Sign</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Degree</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">House</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nakshatra</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Pada</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {kundliData.planetaryPositions.map((planet, idx) => (
                        <tr key={idx}>
                          <td className="px-4 py-3 text-sm font-medium text-gray-900">{planet.planet}</td>
                          <td className="px-4 py-3 text-sm text-gray-700">{planet.sign}</td>
                          <td className="px-4 py-3 text-sm text-gray-700">{planet.degree.toFixed(2)}°</td>
                          <td className="px-4 py-3 text-sm text-gray-700">{planet.house}</td>
                          <td className="px-4 py-3 text-sm text-gray-700">{planet.nakshatra}</td>
                          <td className="px-4 py-3 text-sm text-gray-700">{planet.pada}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </TabPanel>

          {/* Charts Tab */}
          <TabPanel tabId="charts">
            <ChartTabs>
              {/* Lagna Chart (D1) */}
              <ChartTabPanel tabId="lagna">
                <div className="space-y-6">
                  {/* Kundli Chart */}
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <h2 className="text-xl font-semibold mb-4">Lagna Chart (D1)</h2>
                    <KundliChart
                      chartStyle="north"
                      lagnaSign={kundliData.lagnaSign}
                      houses={houses}
                    />
                  </div>

                  {/* Basic Information and Planetary Positions side by side */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Basic Information Card */}
                    <div className="bg-white rounded-lg shadow-md p-6">
                      <h3 className="text-lg font-semibold mb-4">Basic Information</h3>
                      <dl className="space-y-3">
                        <div>
                          <dt className="text-sm font-medium text-gray-500">Name</dt>
                          <dd className="mt-1 text-sm text-gray-900">{kundliData.name}</dd>
                        </div>
                        <div>
                          <dt className="text-sm font-medium text-gray-500">Lagna</dt>
                          <dd className="mt-1 text-sm text-gray-900">{kundliData.lagnaSign}</dd>
                        </div>
                        <div>
                          <dt className="text-sm font-medium text-gray-500">Birth Nakshatra</dt>
                          <dd className="mt-1 text-sm text-gray-900">{kundliData.lagnaNakshatra}</dd>
                        </div>
                      </dl>
                    </div>

                    {/* Planetary Positions Table */}
                    <div className="bg-white rounded-lg shadow-md p-6">
                      <h3 className="text-lg font-semibold mb-4">Planetary Positions</h3>
                      <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Planet</th>
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Sign</th>
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Degree</th>
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">House</th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {kundliData.planetaryPositions.map((planet, idx) => (
                              <tr key={idx}>
                                <td className="px-3 py-2 text-sm font-medium text-gray-900">{planet.planet}</td>
                                <td className="px-3 py-2 text-sm text-gray-700">{planet.sign}</td>
                                <td className="px-3 py-2 text-sm text-gray-700">{planet.degree.toFixed(2)}°</td>
                                <td className="px-3 py-2 text-sm text-gray-700">{planet.house}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              </ChartTabPanel>

              {/* Navamsa (D9) */}
              <ChartTabPanel tabId="navamsa">
                <div className="bg-white rounded-lg shadow-md p-6 text-center py-12">
                  <p className="text-gray-500 text-lg">Navamsa chart coming soon</p>
                </div>
              </ChartTabPanel>

              {/* More Charts */}
              <ChartTabPanel tabId="more">
                <div className="bg-white rounded-lg shadow-md p-6 text-center py-12">
                  <p className="text-gray-500 text-lg">More charts coming soon</p>
                </div>
              </ChartTabPanel>
            </ChartTabs>
          </TabPanel>

          {/* Dasha Tab */}
          <TabPanel tabId="dasha">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4">Dasha Timeline</h2>
              <p className="text-gray-500">Dasha information will be displayed here</p>
            </div>
          </TabPanel>

          {/* Predictions Tab */}
          <TabPanel tabId="predictions">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4">Predictions</h2>
              <p className="text-gray-500">Predictions will be displayed here</p>
            </div>
          </TabPanel>

          {/* Nakshatra Tab */}
          <TabPanel tabId="nakshatra">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4">Nakshatra Analysis</h2>
              <p className="text-gray-500">Nakshatra details will be displayed here</p>
            </div>
          </TabPanel>
        </KundliTabs>
      </div>
    </div>
  );
}

