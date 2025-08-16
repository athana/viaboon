import Image from 'next/image'

const donors = [
  {
    name: 'สมจิต ดีใจ',
    amount: '+1,000',
    date: '02 ตุลาคม 2567',
    image: '/assets/donor_1.jpeg',
    color: 'bg-cyan-100/50',
  },
  {
    name: 'ชาติชาย',
    amount: '+5,000',
    date: '13 ตุลาคม 2567',
    image: '/assets/donor_2.jpeg',
    color: 'bg-cyan-100/50',
  },
  {
    name: 'มีชัย งามตา',
    amount: '+100',
    date: '30 สิงหาคม 2567',
    image: '/assets/donor_3.jpeg',
    color: 'bg-indigo-100/50',
  },
  {
    name: 'นพพล แสงทอง',
    amount: '+50',
    date: '30 สิงหาคม 2567',
    image: '/assets/donor_4.jpeg',
    color: 'bg-indigo-100/50',
  },
]

export default function DonationData() {
  return (
    <div className="pb-24">
      <div className="text-center mb-6">
        <p className="text-gray-500 text-lg">ยอดบริจาค</p>
        <h2 className="text-4xl font-bold text-gray-800">135,678 บาท</h2>
      </div>
      <div className="bg-white rounded-2xl p-4 flex items-center justify-between shadow-md mb-6">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mr-3">
            <Image
              src="/assets/logo.png"
              alt="Bank Logo"
              width={24}
              height={24}
            />
          </div>
          <span className="font-semibold text-gray-700">บัญชี 123-4-567-8</span>
        </div>
        <span className="text-yellow-500 text-2xl">✨</span>
      </div>

      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-gray-700">ผู้บริจาค</h3>
        <a href="#" className="text-sm text-purple-600 font-semibold">
          ดูทั้งหมด
        </a>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {donors.map((donor, index) => (
          <div
            key={index}
            className={`rounded-2xl p-4 shadow-sm overflow-hidden relative ${donor.color}`}
          >
            <div className="flex justify-between items-start">
              <Image
                src={donor.image}
                alt={donor.name}
                width={40}
                height={40}
                className="rounded-full"
              />
              <p className="text-sm font-bold text-cyan-600">{donor.amount}</p>
            </div>
            <div className="mt-8">
              <p className="font-semibold text-gray-800">{donor.name}</p>
              <p className="text-xs text-gray-500">{donor.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
