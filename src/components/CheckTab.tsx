import { QrCode } from 'lucide-react'

export default function CheckTab() {
  return (
    <div className="pb-24">
      <div className="bg-white rounded-2xl p-6 shadow-md">
        <h3 className="text-xl font-bold text-gray-800 mb-4">ตรวจสอบสลิป</h3>
        <p className="text-gray-600 mb-6">
          กรุณาใส่ Transaction ID เพื่อตรวจสอบสถานะ
        </p>

        <div className="relative mb-4">
          <input
            type="text"
            placeholder="Transaction ID"
            className="w-full bg-gray-100 border-2 border-gray-200 rounded-lg py-3 px-4 text-lg outline-none focus:border-purple-500 transition-colors"
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
            <QrCode size={24} />
          </button>
        </div>

        <button className="w-full bg-purple-600 text-white font-bold py-3 rounded-lg hover:bg-purple-700 transition-colors">
          ตรวจสอบ
        </button>

        <div className="mt-6 text-center">
          <p className="text-gray-500">
            สถานะ: <span className="font-semibold text-gray-700">-</span>
          </p>
        </div>
      </div>
    </div>
  )
}
