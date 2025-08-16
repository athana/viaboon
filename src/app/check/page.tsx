import MobileLayout from '@/components/MobileLayout'
import { Search, CheckCircle } from 'lucide-react'

export default function CheckPage() {
  return (
    <MobileLayout>
      <div className="p-4 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          Verify Donation
        </h1>
        <p className="text-gray-600 mb-8">
          Enter your transaction ID to check the status of your donation.
        </p>

        {/* Verification Input */}
        <div className="relative mb-8">
          <input
            type="text"
            placeholder="Transaction ID"
            className="w-full bg-white border-2 border-gray-300 rounded-full py-3 pl-6 pr-12 text-lg outline-none focus:border-purple-500 transition-colors"
          />
          <Search
            className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400"
            size={24}
          />
        </div>

        {/* Status Display */}
        <div className="bg-green-50 border-2 border-green-200 p-6 rounded-xl flex flex-col items-center">
          <CheckCircle className="text-green-500 mb-4" size={48} />
          <h2 className="text-xl font-semibold text-green-800">Verified</h2>
          <p className="text-green-700 mt-2">
            Your donation to &apos;Education for Kids&apos; has been
            successfully recorded.
          </p>
        </div>
      </div>
    </MobileLayout>
  )
}
