/**
 * Sub-tabs for Charts section
 */

'use client';

import React, { useState } from 'react';

interface ChartTabsProps {
  children: React.ReactNode;
}

const chartSubTabs = [
  { id: 'lagna', label: 'Lagna Chart (D1)' },
  { id: 'navamsa', label: 'Navamsa (D9)' },
  { id: 'more', label: 'More Charts' },
];

export default function ChartTabs({ children }: ChartTabsProps) {
  const [activeTab, setActiveTab] = useState('lagna');

  return (
    <div className="w-full">
      {/* Sub-tab Navigation */}
      <div className="border-b border-gray-200 mb-4">
        <nav className="flex space-x-1" aria-label="Chart Tabs">
          {chartSubTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                px-4 py-2 text-sm font-medium
                border-b-2 transition-colors
                ${
                  activeTab === tab.id
                    ? 'border-purple-600 text-purple-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Sub-tab Content */}
      <div>
        {React.Children.map(children, (child) => {
          if (React.isValidElement(child) && child.props.tabId === activeTab) {
            return child;
          }
          return null;
        })}
      </div>
    </div>
  );
}

/**
 * Chart Tab Panel
 */
interface ChartTabPanelProps {
  tabId: string;
  children: React.ReactNode;
}

export function ChartTabPanel({ tabId, children }: ChartTabPanelProps) {
  return <div data-chart-tab-id={tabId}>{children}</div>;
}

