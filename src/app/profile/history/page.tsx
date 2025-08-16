import MobileLayout from '@/components/MobileLayout'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { donationHistory } from '@/data/donations'

export default function DonationHistoryPage() {
  return (
    <MobileLayout>
      <div className="p-4">
        <div className="flex items-center mb-6">
          <Link href="/profile" className="mr-4">
            <ArrowLeft size={24} />
          </Link>
          <h1 className="text-2xl font-bold">Donation History</h1>
        </div>

        <div className="space-y-4">
          {donationHistory.map((donation) => (
            <div
              key={donation.id}
              className="bg-white p-4 rounded-lg shadow-sm flex justify-between items-center"
            >
              <div>
                <p className="font-bold text-gray-800">
                  {donation.projectName}
                </p>
                <p className="text-sm text-gray-500">{donation.date}</p>
                <p
                  className={`text-sm font-semibold ${donation.status === 'สำเร็จ' ? 'text-green-600' : 'text-yellow-600'}`}
                >
                  {donation.status}
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold text-lg text-gray-800">
                  {donation.amount.toLocaleString()} ฿
                </p>
                <Link
                  href={`/project/${donation.projectId}`}
                  className="text-xs text-purple-600 hover:underline"
                >
                  View Project
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </MobileLayout>
  )
}
