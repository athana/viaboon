import MobileLayout from '@/components/MobileLayout'
import { ArrowLeft, User, Mail, Phone } from 'lucide-react'
import Link from 'next/link'

export default function EditProfilePage() {
  return (
    <MobileLayout>
      <div className="p-4">
        <div className="flex items-center mb-6">
          <Link href="/profile" className="mr-4">
            <ArrowLeft size={24} />
          </Link>
          <h1 className="text-2xl font-bold">Edit Profile</h1>
        </div>

        <div className="space-y-4">
          <div className="flex items-center">
            <User className="text-gray-500 mr-3" />
            <input
              type="text"
              defaultValue="สมหมาย ใจดี"
              className="w-full p-3 bg-gray-100 rounded-lg"
            />
          </div>
          <div className="flex items-center">
            <Mail className="text-gray-500 mr-3" />
            <input
              type="email"
              defaultValue="sommai.j@example.com"
              className="w-full p-3 bg-gray-100 rounded-lg"
            />
          </div>
          <div className="flex items-center">
            <Phone className="text-gray-500 mr-3" />
            <input
              type="tel"
              defaultValue="081-234-5678"
              className="w-full p-3 bg-gray-100 rounded-lg"
            />
          </div>
        </div>

        <div className="mt-8">
          <button className="w-full bg-purple-600 text-white font-bold py-3 rounded-lg hover:bg-purple-700 transition-colors">
            Save Changes
          </button>
        </div>
      </div>
    </MobileLayout>
  )
}
