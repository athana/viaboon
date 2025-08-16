import MobileLayout from '@/components/MobileLayout'
import Image from 'next/image'
import { DollarSign, Zap, BarChart2 } from 'lucide-react'

export default function DataPage() {
  return (
    <MobileLayout>
      <div className="p-4">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          Donation Insights
        </h1>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white p-4 rounded-xl shadow-md flex flex-col items-center">
            <DollarSign className="text-green-500 mb-2" size={32} />
            <p className="text-lg font-semibold text-gray-700">฿12,500</p>
            <p className="text-sm text-gray-500">Total Donated</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-md flex flex-col items-center">
            <Zap className="text-yellow-500 mb-2" size={32} />
            <p className="text-lg font-semibold text-gray-700">15</p>
            <p className="text-sm text-gray-500">Projects</p>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-white p-4 rounded-xl shadow-md mb-6">
          <div className="flex items-center mb-4">
            <BarChart2 className="text-purple-600 mr-2" size={24} />
            <h2 className="text-lg font-semibold text-gray-700">
              Monthly Donations
            </h2>
          </div>
          <div className="relative h-48 w-full">
            <Image
              src="/assets/chart_donations.jpeg"
              alt="Donation Chart"
              fill
              className="object-cover rounded-lg"
            />
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <h2 className="text-lg font-semibold text-gray-700 mb-4">
            Recent Activity
          </h2>
          <div className="space-y-3">
            <div className="bg-white p-3 rounded-lg flex justify-between items-center shadow-sm">
              <div>
                <p className="font-semibold">Education for Kids</p>
                <p className="text-sm text-gray-500">May 20, 2024</p>
              </div>
              <p className="font-bold text-green-600">+ ฿500</p>
            </div>
            <div className="bg-white p-3 rounded-lg flex justify-between items-center shadow-sm">
              <div>
                <p className="font-semibold">Flood Relief</p>
                <p className="text-sm text-gray-500">May 18, 2024</p>
              </div>
              <p className="font-bold text-green-600">+ ฿1,200</p>
            </div>
          </div>
        </div>
      </div>
    </MobileLayout>
  )
}
