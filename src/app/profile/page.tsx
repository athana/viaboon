'use client'

import MobileLayout from '@/components/MobileLayout'
import Image from 'next/image'
import { ChevronRight, Edit, Settings, LogOut, Gift } from 'lucide-react'
import Link from 'next/link'

export default function ProfilePage() {
  const handleLogout = () => {
    // In a real app, you'd handle proper logout logic
    alert('Logout button clicked!')
  }

  return (
    <MobileLayout>
      <div className="p-4">
        {/* Profile Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-24 h-24 rounded-full bg-gray-300 overflow-hidden border-4 border-white shadow-lg mb-4">
            <Image
              src="/assets/user_avatar.jpeg"
              alt="User Avatar"
              width={96}
              height={96}
              className="object-cover w-full h-full"
            />
          </div>
          <h1 className="font-bold text-2xl text-gray-800">สมหมาย ใจดี</h1>
          <p className="text-md text-gray-600">somsai.j@email.com</p>
        </div>

        {/* Menu Options */}
        <div className="space-y-3">
          <Link
            href="/profile/edit"
            className="w-full bg-white p-4 rounded-lg flex justify-between items-center shadow-sm text-left"
          >
            <div className="flex items-center">
              <Edit className="text-gray-600 mr-4" size={24} />
              <span className="font-semibold text-gray-700">Edit Profile</span>
            </div>
            <ChevronRight className="text-gray-400" />
          </Link>
          <Link
            href="/profile/history"
            className="w-full bg-white p-4 rounded-lg flex justify-between items-center shadow-sm text-left"
          >
            <div className="flex items-center">
              <Gift className="text-gray-600 mr-4" size={24} />
              <span className="font-semibold text-gray-700">
                Donation History
              </span>
            </div>
            <ChevronRight className="text-gray-400" />
          </Link>
          <Link
            href="/profile/settings"
            className="w-full bg-white p-4 rounded-lg flex justify-between items-center shadow-sm text-left"
          >
            <div className="flex items-center">
              <Settings className="text-gray-600 mr-4" size={24} />
              <span className="font-semibold text-gray-700">Settings</span>
            </div>
            <ChevronRight className="text-gray-400" />
          </Link>
          <button
            onClick={handleLogout}
            className="w-full bg-white p-4 rounded-lg flex justify-between items-center shadow-sm text-left mt-6"
          >
            <div className="flex items-center">
              <LogOut className="text-red-500 mr-4" size={24} />
              <span className="font-semibold text-red-500">Logout</span>
            </div>
            <ChevronRight className="text-red-400" />
          </button>
        </div>
      </div>
    </MobileLayout>
  )
}
