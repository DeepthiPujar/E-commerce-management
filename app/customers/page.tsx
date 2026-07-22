'use client'

import { useState } from 'react'
import DashboardLayout from '@/components/layout/dashboard-layout'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, Mail, Phone, MessageSquare } from 'lucide-react'

const customers = [
  { id: 1, name: 'John Doe', email: 'john@example.com', phone: '(555) 123-4567', orders: 8, status: 'Active', spent: '$2,450' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '(555) 234-5678', orders: 5, status: 'Active', spent: '$1,890' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', phone: '(555) 345-6789', orders: 12, status: 'VIP', spent: '$5,670' },
  { id: 4, name: 'Alice Williams', email: 'alice@example.com', phone: '(555) 456-7890', orders: 3, status: 'Inactive', spent: '$420' },
  { id: 5, name: 'Michael Brown', email: 'michael@example.com', phone: '(555) 567-8901', orders: 15, status: 'VIP', spent: '$7,200' },
  { id: 6, name: 'Sarah Davis', email: 'sarah@example.com', phone: '(555) 678-9012', orders: 6, status: 'Active', spent: '$1,560' },
]

export default function CustomersPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filteredCustomers] = useState(customers)

  const getStatusBadge = (status: string) => {
    if (status === 'VIP') return <Badge className="bg-purple-500/20 text-purple-700">VIP</Badge>
    if (status === 'Active') return <Badge className="bg-green-500/20 text-green-700">Active</Badge>
    return <Badge className="bg-gray-500/20 text-gray-700">Inactive</Badge>
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Customers</h1>
            <p className="text-muted-foreground mt-2">View and manage your customer base</p>
          </div>
          <Button className="gap-2">
            <Mail className="w-4 h-4" />
            Send Campaign
          </Button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search customers by name or email..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Customer Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-card rounded-lg border border-border p-4">
            <p className="text-muted-foreground text-sm">Total Customers</p>
            <p className="text-2xl font-bold mt-1">{filteredCustomers.length}</p>
          </div>
          <div className="bg-card rounded-lg border border-border p-4">
            <p className="text-muted-foreground text-sm">VIP Members</p>
            <p className="text-2xl font-bold mt-1">2</p>
          </div>
          <div className="bg-card rounded-lg border border-border p-4">
            <p className="text-muted-foreground text-sm">Active</p>
            <p className="text-2xl font-bold mt-1">4</p>
          </div>
          <div className="bg-card rounded-lg border border-border p-4">
            <p className="text-muted-foreground text-sm">Total Revenue</p>
            <p className="text-2xl font-bold mt-1">$19,190</p>
          </div>
        </div>

        {/* Customers Table */}
        <div className="bg-card rounded-lg border border-border overflow-hidden">
          <table className="w-full">
            <thead className="border-b border-border bg-muted/50">
              <tr>
                <th className="text-left px-6 py-3 font-semibold">Name</th>
                <th className="text-left px-6 py-3 font-semibold">Email</th>
                <th className="text-left px-6 py-3 font-semibold">Phone</th>
                <th className="text-left px-6 py-3 font-semibold">Orders</th>
                <th className="text-left px-6 py-3 font-semibold">Spent</th>
                <th className="text-left px-6 py-3 font-semibold">Status</th>
                <th className="text-center px-6 py-3 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.map((customer) => (
                <tr key={customer.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4 font-medium">{customer.name}</td>
                  <td className="px-6 py-4 text-muted-foreground">{customer.email}</td>
                  <td className="px-6 py-4 text-muted-foreground">{customer.phone}</td>
                  <td className="px-6 py-4">{customer.orders}</td>
                  <td className="px-6 py-4 font-semibold">{customer.spent}</td>
                  <td className="px-6 py-4">{getStatusBadge(customer.status)}</td>
                  <td className="px-6 py-4 flex items-center justify-center">
                    <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                      <MessageSquare className="w-4 h-4 text-muted-foreground" />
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
