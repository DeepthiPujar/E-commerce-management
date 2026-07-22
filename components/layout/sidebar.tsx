'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  BarChart3,
  Settings,
  ChevronLeft,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

interface SidebarProps {
  open: boolean
  setOpen: (open: boolean) => void
}

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/' },
  { icon: Package, label: 'Products', href: '/products' },
  { icon: ShoppingCart, label: 'Orders', href: '/orders' },
  { icon: Users, label: 'Customers', href: '/customers' },
  { icon: BarChart3, label: 'Analytics', href: '/analytics' },
  { icon: Settings, label: 'Settings', href: '/settings' },
]

export default function Sidebar({ open, setOpen }: SidebarProps) {
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/'
    }
    return pathname.startsWith(href)
  }

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          'hidden md:flex md:flex-col bg-sidebar text-sidebar-foreground border-r border-border transition-all duration-300',
          open ? 'w-64' : 'w-20'
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-border">
          {open && <h1 className="text-xl font-bold">Admin</h1>}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setOpen(!open)}
            className="hidden md:flex"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-2 px-2">
            {menuItems.map((item) => {
              const active = isActive(item.href)
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className={cn(
                      'flex items-center gap-3 px-3 py-2 rounded-lg transition-colors',
                      active
                        ? 'bg-primary text-white font-medium'
                        : 'hover:bg-accent text-sidebar-foreground'
                    )}
                  >
                    <item.icon className="h-5 w-5 flex-shrink-0" />
                    {open && <span className="text-sm font-medium">{item.label}</span>}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </aside>

      {/* Mobile Sidebar */}
      {open && (
        <aside className="md:hidden fixed inset-0 z-40 bg-background/80 backdrop-blur-sm">
          <div className="flex flex-col w-64 h-full bg-sidebar text-sidebar-foreground border-r border-border">
            <div className="flex items-center justify-between h-16 px-4 border-b border-border">
              <h1 className="text-xl font-bold">Admin</h1>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setOpen(false)}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
            </div>

            <nav className="flex-1 overflow-y-auto py-4">
              <ul className="space-y-2 px-2">
                {menuItems.map((item) => {
                  const active = isActive(item.href)
                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className={cn(
                          'flex items-center gap-3 px-3 py-2 rounded-lg transition-colors',
                          active
                            ? 'bg-primary text-white font-medium'
                            : 'hover:bg-accent text-sidebar-foreground'
                        )}
                        onClick={() => setOpen(false)}
                      >
                        <item.icon className="h-5 w-5 flex-shrink-0" />
                        <span className="text-sm font-medium">{item.label}</span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>
          </div>
        </aside>
      )}
    </>
  )
}
