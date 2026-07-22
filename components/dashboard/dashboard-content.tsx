'use client'

import { DashboardCards } from './dashboard-cards'
import { ChartsSection } from './charts-section'
import { RecentOrdersTable } from './recent-orders-table'

export default function DashboardContent() {
  return (
    <div className="p-4 md:p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-balance">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Welcome back! Here's your store performance.
        </p>
      </div>

      {/* Dashboard Cards */}
      <DashboardCards />

      {/* Charts Section */}
      <ChartsSection />

      {/* Recent Orders Table */}
      <RecentOrdersTable />
    </div>
  )
}
