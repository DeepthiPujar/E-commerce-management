'use client'

import { useState } from 'react'
import Link from 'next/link'
import { User, Settings, LogOut, ChevronDown } from 'lucide-react'

export default function ProfileDropdown() {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted transition-colors"
      >
        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
          A
        </div>
        <ChevronDown className="w-4 h-4 text-muted-foreground" />
      </button>

      {open && (
        <>
          <div
            className="fixed inset-0 z-30"
            onClick={() => setOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-56 bg-card rounded-lg border border-border shadow-lg z-40 py-1">
            {/* Profile Info */}
            <div className="px-4 py-3 border-b border-border">
              <p className="font-semibold">Admin User</p>
              <p className="text-xs text-muted-foreground">admin@store.com</p>
            </div>

            {/* Menu Items */}
            <Link
              href="/profile"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-4 py-2 hover:bg-muted transition-colors text-sm"
            >
              <User className="w-4 h-4" />
              View Profile
            </Link>
            <Link
              href="/settings"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-4 py-2 hover:bg-muted transition-colors text-sm"
            >
              <Settings className="w-4 h-4" />
              Settings
            </Link>

            {/* Logout */}
            <div className="border-t border-border mt-1">
              <button
                onClick={() => setOpen(false)}
                className="w-full flex items-center gap-3 px-4 py-2 hover:bg-muted transition-colors text-sm text-red-600"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
