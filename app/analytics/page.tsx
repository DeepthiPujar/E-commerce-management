'use client'

import DashboardLayout from '@/components/layout/dashboard-layout'
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const chartData = [
  { month: 'Jan', sales: 4000, revenue: 2400, customers: 240 },
  { month: 'Feb', sales: 3000, revenue: 1398, customers: 221 },
  { month: 'Mar', sales: 2000, revenue: 9800, customers: 229 },
  { month: 'Apr', sales: 2780, revenue: 3908, customers: 200 },
  { month: 'May', sales: 1890, revenue: 4800, customers: 221 },
  { month: 'Jun', sales: 2390, revenue: 3800, customers: 250 },
  { month: 'Jul', sales: 3490, revenue: 4300, customers: 210 },
  { month: 'Aug', sales: 3800, revenue: 5200, customers: 280 },
]

const trafficData = [
  { name: 'Direct', value: 35 },
  { name: 'Organic', value: 45 },
  { name: 'Referral', value: 12 },
  { name: 'Social', value: 8 },
]

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444']

export default function AnalyticsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
          <p className="text-muted-foreground mt-2">View detailed analytics and insights</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-card rounded-lg border border-border p-6">
            <p className="text-muted-foreground text-sm">Page Views</p>
            <p className="text-3xl font-bold mt-2">24,582</p>
            <p className="text-green-600 text-sm mt-2">↑ 12.5% from last month</p>
          </div>
          <div className="bg-card rounded-lg border border-border p-6">
            <p className="text-muted-foreground text-sm">Conversion Rate</p>
            <p className="text-3xl font-bold mt-2">3.24%</p>
            <p className="text-green-600 text-sm mt-2">↑ 0.8% from last month</p>
          </div>
          <div className="bg-card rounded-lg border border-border p-6">
            <p className="text-muted-foreground text-sm">Avg Session Duration</p>
            <p className="text-3xl font-bold mt-2">4m 32s</p>
            <p className="text-red-600 text-sm mt-2">↓ 5% from last month</p>
          </div>
          <div className="bg-card rounded-lg border border-border p-6">
            <p className="text-muted-foreground text-sm">Bounce Rate</p>
            <p className="text-3xl font-bold mt-2">42.3%</p>
            <p className="text-green-600 text-sm mt-2">↓ 3.2% from last month</p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Sales & Revenue Chart */}
          <div className="bg-card rounded-lg border border-border p-6">
            <h3 className="text-lg font-semibold mb-4">Sales & Revenue Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" stroke="#3b82f6" fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Traffic Sources */}
          <div className="bg-card rounded-lg border border-border p-6">
            <h3 className="text-lg font-semibold mb-4">Traffic Sources</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={trafficData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {trafficData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Customer Acquisition */}
          <div className="bg-card rounded-lg border border-border p-6 lg:col-span-2">
            <h3 className="text-lg font-semibold mb-4">Customer Acquisition</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="customers" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
