import KPICard from '@/app/components/KPICard';
import SalesOverviewChart from '@/app/components/SalesOverviewChart';
import TopPerformingCategoriesChart from '@/app/components/TopPerformingCategoriesChart';
import StoreRevenueDistributionChart from '@/app/components/StoreRevenueDistributionChart';
import RecentActivityFeed from '@/app/components/RecentActivityFeed';
import Header from '@/app/components/Header';
import Sidebar from '@/app/components/Sidebar';

import kpiData from '@/data/kpi-data.json';

export default function DashboardPage() {
  return (
    <div className="flex bg-background min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col ml-64">
        <Header />
        <main className="p-4 sm:p-6 lg:p-8 flex-1">
          {/* Top KPI Cards Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {kpiData.map((kpi, index) => (
              <KPICard key={index} title={kpi.title} value={kpi.value} isReal={kpi.real} />
            ))}
          </div>

          {/* Main Content Area and Right Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div className="h-[400px]">
                <SalesOverviewChart />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="h-[400px]">
                  <TopPerformingCategoriesChart />
                </div>
                <div className="h-[400px]">
                  <StoreRevenueDistributionChart />
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <RecentActivityFeed />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
