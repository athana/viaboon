import { FileText } from 'lucide-react'

export default function TaxTab() {
  return (
    <div className="pb-24">
      <div className="bg-white rounded-2xl p-6 shadow-md text-center">
        <div className="flex justify-center mb-4">
          <FileText size={48} className="text-purple-400" />
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">ยื่นภาษี</h3>
        <p className="text-gray-600 mb-6">
          คุณสามารถดาวน์โหลดเอกสารการบริจาคเพื่อใช้ในการลดหย่อนภาษีได้จากที่นี่
        </p>

        <button className="w-full bg-gray-300 text-gray-500 font-bold py-3 rounded-lg cursor-not-allowed">
          เร็วๆ นี้
        </button>

        <p className="text-xs text-gray-400 mt-4">
          ฟีเจอร์นี้ยังไม่เปิดให้บริการ
        </p>
      </div>
    </div>
  )
}
