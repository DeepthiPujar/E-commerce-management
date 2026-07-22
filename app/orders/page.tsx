'use client'

import { useState } from 'react'
import DashboardLayout from '@/components/layout/dashboard-layout'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, Eye, Download } from 'lucide-react'

const orders = [
  { id: '#ORD-001', customer: 'John Doe', date: '2024-07-20', total: '$342.50', items: 3, status: 'Delivered' },
  { id: '#ORD-002', customer: 'Jane Smith', date: '2024-07-21', total: '$125.00', items: 1, status: 'Processing' },
  { id: '#ORD-003', customer: 'Bob Johnson', date: '2024-07-21', total: '$89.99', items: 2, status: 'Shipped' },
  { id: '#ORD-004', customer: 'Alice Williams', date: '2024-07-19', total: '$450.00', items: 5, status: 'Delivered' },
  { id: '#ORD-005', customer: 'Michael Brown', date: '2024-07-22', total: '$210.50', items: 2, status: 'Processing' },
  { id: '#ORD-006', customer: 'Sarah Davis', date: '2024-07-18', total: '$560.75', items: 4, status: 'Delivered' },
]

export default function OrdersPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filteredOrders] = useState(orders)

  const getStatusBadge = (status: string) => {
    if (status === 'Delivered') return <Badge className="bg-green-500/20 text-green-700">Delivered</Badge>
    if (status === 'Processing') return <Badge className="bg-blue-500/20 text-blue-700">Processing</Badge>
    return <Badge className="bg-amber-500/20 text-amber-700">Shipped</Badge>
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Orders</h1>
            <p className="text-muted-foreground mt-2">View and manage customer orders</p>
          </div>
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export Orders
          </Button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search orders by ID, customer name..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Orders Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-card rounded-lg border border-border p-4">
            <p className="text-muted-foreground text-sm">Total Orders</p>
            <p className="text-2xl font-bold mt-1">{filteredOrders.length}</p>
          </div>
          <div className="bg-card rounded-lg border border-border p-4">
            <p className="text-muted-foreground text-sm">Revenue</p>
            <p className="text-2xl font-bold mt-1">$2,178.74</p>
          </div>
          <div className="bg-card rounded-lg border border-border p-4">
            <p className="text-muted-foreground text-sm">Pending Orders</p>
            <p className="text-2xl font-bold mt-1">2</p>
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-card rounded-lg border border-border overflow-hidden">
          <table className="w-full">
            <thead className="border-b border-border bg-muted/50">
              <tr>
                <th className="text-left px-6 py-3 font-semibold">Order ID</th>
                <th className="text-left px-6 py-3 font-semibold">Customer</th>
                <th className="text-left px-6 py-3 font-semibold">Date</th>
                <th className="text-left px-6 py-3 font-semibold">Items</th>
                <th className="text-left px-6 py-3 font-semibold">Total</th>
                <th className="text-left px-6 py-3 font-semibold">Status</th>
                <th className="text-center px-6 py-3 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4 font-medium">{order.id}</td>
                  <td className="px-6 py-4">{order.customer}</td>
                  <td className="px-6 py-4 text-muted-foreground">{order.date}</td>
                  <td className="px-6 py-4">{order.items} items</td>
                  <td className="px-6 py-4 font-semibold">{order.total}</td>
                  <td className="px-6 py-4">{getStatusBadge(order.status)}</td>
                  <td className="px-6 py-4 flex items-center justify-center">
                    <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                      <Eye className="w-4 h-4 text-muted-foreground" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  )
}
