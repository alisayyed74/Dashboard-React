import React from 'react';
import StatsGrid from './StatsGrid';
import ChartSection from './ChartSection';
import TableSection from './TableSection';
import ActivityFeed from './ActivityFeed';
import SalesByRegion from './SalesByRegion';
import RecentTransaction from './RecentTransactions'
import TopVIPCustomers from './TopVIPCustomers';

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Status Grid */}
      <StatsGrid />

      {/* Chart Section */}
      <ChartSection />

      {/* Table + ActivityFeed Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-white p-4 rounded-lg shadow">
          <TableSection />
        </div>
        <div className="xl:col-span-1">
          <ActivityFeed />
        </div>
      </div>
       <div>
        {/* Sales by Region */}
      <SalesByRegion />
       </div>
      <div>
        <RecentTransaction/>
      </div>
      <div>
        <TopVIPCustomers/>
      </div>
    </div>
  );
}
