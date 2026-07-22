'use client'

import { useState, ReactNode } from 'react'
import Sidebar from './sidebar'
import Navbar from './navbar'
import DashboardContent from '@/components/dashboard/dashboard-content'

interface DashboardLayoutProps {
  children?: ReactNode
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="flex h-screen bg-background">
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col">
        <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <main className="flex-1 overflow-auto p-6">
          {children ? children : <DashboardContent />}
        </main>
      </div>
    </div>
  )
}
