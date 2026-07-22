'use client'

import { Badge } from '@/components/ui/badge'

const recentOrders = [
  {
    id: '#ORD-001',
    customer: 'John Smith',
    product: 'Laptop',
    amount: '$1,299.00',
    status: 'Delivered',
  },
  {
    id: '#ORD-002',
    customer: 'Sarah Johnson',
    product: 'Wireless Mouse',
    amount: '$29.99',
    status: 'Processing',
  },
  {
    id: '#ORD-003',
    customer: 'Mike Davis',
    product: 'USB-C Cable',
    amount: '$12.99',
    status: 'Shipped',
  },
  {
    id: '#ORD-004',
    customer: 'Emma Wilson',
    product: 'Mechanical Keyboard',
    amount: '$89.99',
    status: 'Delivered',
  },
  {
    id: '#ORD-005',
    customer: 'James Brown',
    product: '4K Monitor',
    amount: '$399.99',
    status: 'Processing',
  },
]

function getStatusColor(status: string) {
  switch (status) {
    case 'Delivered':
      return 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
    case 'Processing':
      return 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200'
    case 'Shipped':
      return 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200'
    default:
      return 'bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200'
  }
}

export function RecentOrdersTable() {
  return (
    <div className="bg-card rounded-lg border border-border shadow-sm">
      <div className="p-6 border-b border-border">
        <h2 className="text-lg font-semibold">Recent Orders</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="px-6 py-3 text-left text-sm font-semibold text-muted-foreground">
                Order ID
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-muted-foreground">
                Customer
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-muted-foreground">
                Product
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-muted-foreground">
                Amount
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-muted-foreground">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((order) => (
              <tr
                key={order.id}
                className="border-b border-border last:border-0 hover:bg-accent/50 transition-colors"
              >
                <td className="px-6 py-4 text-sm font-medium text-foreground">
                  {order.id}
                </td>
                <td className="px-6 py-4 text-sm text-foreground">
                  {order.customer}
                </td>
                <td className="px-6 py-4 text-sm text-foreground">
                  {order.product}
                </td>
                <td className="px-6 py-4 text-sm font-semibold text-foreground">
                  {order.amount}
                </td>
                <td className="px-6 py-4 text-sm">
                  <Badge className={getStatusColor(order.status)}>
                    {order.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
