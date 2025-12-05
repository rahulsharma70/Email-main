/**
 * Tabbed Interface for Kundli Results
 */

'use client';

import React, { useState } from 'react';
import { TabItem } from '@/lib/astrology/types';

interface KundliTabsProps {
  defaultTab?: string;
  children: React.ReactNode;
  tabs: TabItem[];
}

export default function KundliTabs({
  defaultTab = 'charts',
  children,
  tabs,
}: KundliTabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTab);

  return (
    <div className="w-full">
      {/* Tab Navigation */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="flex space-x-1 overflow-x-auto" aria-label="Tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                px-4 py-3 text-sm font-medium whitespace-nowrap
                border-b-2 transition-colors
                ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }
              `}
            >
              {tab.icon && <span className="mr-2">{tab.icon}</span>}
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {React.Children.map(children, (child, index) => {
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
 * Tab Panel Component
 */
interface TabPanelProps {
  tabId: string;
  children: React.ReactNode;
}

export function TabPanel({ tabId, children }: TabPanelProps) {
  return <div data-tab-id={tabId}>{children}</div>;
}

