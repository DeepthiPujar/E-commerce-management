'use client'

import { useState } from 'react'
import DashboardLayout from '@/components/layout/dashboard-layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { User, Mail, Phone, MapPin, Save, Camera } from 'lucide-react'

export default function ProfilePage() {
  const [profile, setProfile] = useState({
    name: 'Admin User',
    email: 'admin@store.com',
    phone: '(555) 123-4567',
    company: 'My E-Commerce Store',
    address: '123 Business St',
    city: 'New York',
    state: 'NY',
    zipcode: '10001',
    bio: 'Managing e-commerce operations',
  })

  const [isEditing, setIsEditing] = useState(false)
  const [tempProfile, setTempProfile] = useState(profile)

  const handleChange = (field: string, value: string) => {
    setTempProfile(prev => ({ ...prev, [field]: value }))
  }

  const handleSave = () => {
    setProfile(tempProfile)
    setIsEditing(false)
    alert('Profile updated successfully!')
  }

  const handleCancel = () => {
    setTempProfile(profile)
    setIsEditing(false)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-4xl">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Profile</h1>
          <p className="text-muted-foreground mt-2">Manage your personal information and account settings</p>
        </div>

        {/* Profile Header */}
        <div className="bg-card rounded-lg border border-border p-8">
          <div className="flex items-center gap-8">
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
                {profile.name.charAt(0)}
              </div>
              <button className="absolute bottom-0 right-0 p-2 bg-primary text-white rounded-full hover:bg-primary/90">
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <div>
              <h2 className="text-2xl font-bold">{profile.name}</h2>
              <p className="text-muted-foreground">{profile.company}</p>
              <p className="text-sm text-muted-foreground mt-2">{profile.email}</p>
            </div>
          </div>
        </div>

        {/* Profile Form */}
        <div className="bg-card rounded-lg border border-border p-6 space-y-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <User className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold">Personal Information</h3>
            </div>
            {!isEditing && (
              <Button onClick={() => setIsEditing(true)} variant="outline">
                Edit Profile
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium mb-2">Full Name</label>
              <Input
                value={isEditing ? tempProfile.name : profile.name}
                onChange={(e) => handleChange('name', e.target.value)}
                disabled={!isEditing}
                className={!isEditing ? 'bg-muted' : ''}
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-2">Email Address</label>
              <Input
                type="email"
                value={isEditing ? tempProfile.email : profile.email}
                onChange={(e) => handleChange('email', e.target.value)}
                disabled={!isEditing}
                className={!isEditing ? 'bg-muted' : ''}
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium mb-2">Phone Number</label>
              <Input
                value={isEditing ? tempProfile.phone : profile.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                disabled={!isEditing}
                className={!isEditing ? 'bg-muted' : ''}
              />
            </div>

            {/* Company */}
            <div>
              <label className="block text-sm font-medium mb-2">Company Name</label>
              <Input
                value={isEditing ? tempProfile.company : profile.company}
                onChange={(e) => handleChange('company', e.target.value)}
                disabled={!isEditing}
                className={!isEditing ? 'bg-muted' : ''}
              />
            </div>

            {/* Address */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-2">Address</label>
              <Input
                value={isEditing ? tempProfile.address : profile.address}
                onChange={(e) => handleChange('address', e.target.value)}
                disabled={!isEditing}
                className={!isEditing ? 'bg-muted' : ''}
              />
            </div>

            {/* City */}
            <div>
              <label className="block text-sm font-medium mb-2">City</label>
              <Input
                value={isEditing ? tempProfile.city : profile.city}
                onChange={(e) => handleChange('city', e.target.value)}
                disabled={!isEditing}
                className={!isEditing ? 'bg-muted' : ''}
              />
            </div>

            {/* State */}
            <div>
              <label className="block text-sm font-medium mb-2">State</label>
              <Input
                value={isEditing ? tempProfile.state : profile.state}
                onChange={(e) => handleChange('state', e.target.value)}
                disabled={!isEditing}
                className={!isEditing ? 'bg-muted' : ''}
              />
            </div>

            {/* Zipcode */}
            <div>
              <label className="block text-sm font-medium mb-2">Zip Code</label>
              <Input
                value={isEditing ? tempProfile.zipcode : profile.zipcode}
                onChange={(e) => handleChange('zipcode', e.target.value)}
                disabled={!isEditing}
                className={!isEditing ? 'bg-muted' : ''}
              />
            </div>

            {/* Bio */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-2">Bio</label>
              <textarea
                value={isEditing ? tempProfile.bio : profile.bio}
                onChange={(e) => handleChange('bio', e.target.value)}
                disabled={!isEditing}
                rows={4}
                className={`w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${
                  !isEditing ? 'bg-muted' : 'bg-background'
                }`}
              />
            </div>
          </div>

          {/* Action Buttons */}
          {isEditing && (
            <div className="flex gap-3 justify-end pt-4 border-t border-border">
              <Button variant="outline" onClick={handleCancel}>
                Cancel
              </Button>
              <Button onClick={handleSave} className="gap-2">
                <Save className="w-4 h-4" />
                Save Changes
              </Button>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
