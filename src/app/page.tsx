import KPICard from './components/KPICard';
import SalesOverviewChart from './components/SalesOverviewChart';
import TopPerformingCategoriesChart from './components/TopPerformingCategoriesChart';
import StoreRevenueDistributionChart from './components/StoreRevenueDistributionChart';
import RecentActivityFeed from './components/RecentActivityFeed';

import kpiData from '@/data/kpi-data.json';

export default function Dashboard() {
  return (
    <main className="p-4 sm:p-6 lg:p-8">
      <h1 className="text-3xl font-bold text-brand-text mb-6">Dashboard</h1>
      
      {/* Top KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {kpiData.map((kpi, index) => (
          <KPICard key={index} title={kpi.title} value={kpi.value} isReal={kpi.real} />
        ))}
      </div>

      {/* Main Content Area and Right Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left and Middle Sections */}
        <div className="lg:col-span-2 space-y-8">
          {/* Sales Overview Chart */}
          <div className="h-[400px]">
            <SalesOverviewChart />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Top Performing Categories */}
            <div className="h-[400px]">
                <TopPerformingCategoriesChart />
            </div>
            
            {/* Store Revenue Distribution */}
            <div className="h-[400px]">
                <StoreRevenueDistributionChart />
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="lg:col-span-1">
          <RecentActivityFeed />
        </div>
      </div>
    </main>
  );
}
