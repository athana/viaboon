import MobileLayout from '@/components/MobileLayout';
import { ArrowLeft, Bell, Lock, Globe } from 'lucide-react';
import Link from 'next/link';

export default function SettingsPage() {
  return (
    <MobileLayout>
      <div className="p-4">
        <div className="flex items-center mb-6">
          <Link href="/profile" className="mr-4">
            <ArrowLeft size={24} />
          </Link>
          <h1 className="text-2xl font-bold">Settings</h1>
        </div>

        <div className="space-y-3">
          <div className="bg-white p-4 rounded-lg flex justify-between items-center shadow-sm">
            <div className="flex items-center">
              <Bell className="text-gray-600 mr-4" size={24}/>
              <span className="font-semibold text-gray-700">Notifications</span>
            </div>
            {/* This would be a toggle switch in a real app */}
            <div className="w-12 h-6 bg-gray-300 rounded-full p-1 flex items-center cursor-pointer">
              <div className="w-5 h-5 bg-white rounded-full shadow-md transform translate-x-5"></div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg flex justify-between items-center shadow-sm">
            <div className="flex items-center">
              <Lock className="text-gray-600 mr-4" size={24}/>
              <span className="font-semibold text-gray-700">Privacy</span>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg flex justify-between items-center shadow-sm">
            <div className="flex items-center">
              <Globe className="text-gray-600 mr-4" size={24}/>
              <span className="font-semibold text-gray-700">Language</span>
            </div>
            <span className="text-gray-500">English</span>
          </div>
        </div>
      </div>
    </MobileLayout>
  );
}
