'use client'

import { Menu, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import NotificationsDropdown from '@/components/notifications/notifications-dropdown'
import ProfileDropdown from '@/components/navbar/profile-dropdown'

interface NavbarProps {
  onMenuClick: () => void
}

export default function Navbar({ onMenuClick }: NavbarProps) {
  return (
    <nav className="h-16 border-b border-border bg-background px-4 md:px-6 flex items-center justify-between gap-4">
      {/* Left: Menu and Search */}
      <div className="flex items-center gap-4 flex-1">
        <Button
          variant="ghost"
          size="icon"
          onClick={onMenuClick}
          className="md:hidden"
        >
          <Menu className="h-5 w-5" />
        </Button>

        {/* Search Bar */}
        <div className="relative hidden sm:flex flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search..."
            className="pl-10 pr-4 h-9 text-sm"
          />
        </div>
      </div>

      {/* Right: Notifications and Profile */}
      <div className="flex items-center gap-2">
        <NotificationsDropdown />
        <ProfileDropdown />
      </div>
    </nav>
  )
}
