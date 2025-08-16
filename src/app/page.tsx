import Image from "next/image";
import {
  Bell,
  Home,
  Menu,
  Search,
  User,
  Wallet,
  BarChart,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="bg-gray-200 flex justify-center items-center min-h-screen font-sans">
      <div className="w-full max-w-sm bg-[#F9FAFB] rounded-3xl shadow-lg overflow-y-auto relative h-[844px] no-scrollbar">
        {/* Notch and status bar area */}
        <div className="absolute top-0 left-0 w-full h-10 bg-white rounded-t-3xl flex justify-center items-center pt-2">
          <div className="w-24 h-1.5 bg-gray-300 rounded-full"></div>
        </div>

        <div className="p-4 pt-12">
          {/* Header */}
          <header className="flex justify-between items-center mb-6">
            <Menu className="text-gray-700" size={28} />
            <div className="flex flex-col items-center">
              <Image
                src="/assets/logo.png"
                alt="VIA BOON Logo"
                width={48}
                height={48}
              />
            </div>
            <Bell className="text-gray-700" size={28} />
          </header>

          {/* User Profile */}
          <section className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-gray-300 overflow-hidden border-2 border-white shadow-md">
              <Image src="https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg" alt="User Avatar" width={64} height={64} className="object-cover w-full h-full" />
            </div>
            <div>
              <h1 className="font-bold text-xl text-gray-800">สมหมาย ใจดี</h1>
              <p className="text-md text-gray-600">ผู้บริจาค</p>
              <p className="text-sm text-gray-500">03:42 PM | 30.04.2021</p>
            </div>
          </section>

          {/* Search Bar */}
          <section className="mb-6">
            <div className="relative">
              <input
                type="text"
                placeholder="ค้นหาโครงการ"
                className="w-full bg-white border-2 border-gray-300 rounded-full py-3 pl-6 pr-12 text-lg outline-none focus:border-purple-500 transition-colors"
              />
              <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400" size={24} />
            </div>
          </section>

          {/* Tabs */}
          <nav className="flex justify-around border-b-2 border-gray-200 mb-6 text-gray-600 font-semibold">
            <button className="py-3 px-2 text-purple-600 border-b-4 border-purple-600">โครงการ</button>
            <button className="py-3 px-2">ข้อมูล</button>
            <button className="py-3 px-2">ตรวจสอบ</button>
            <button className="py-3 px-2">ยื่นภาษี</button>
          </nav>

          {/* Project Cards */}
          <section className="space-y-6 pb-24">
            {/* Card 1 */}
            <div className="rounded-2xl overflow-hidden shadow-lg bg-white">
              <div className="relative h-48">
                <Image src="https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg" alt="การศึกษา" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-4 flex flex-col justify-end">
                  <h2 className="text-white font-bold text-2xl">การศึกษา</h2>
                  <div className="flex items-center text-white/90 text-sm mt-2">
                    <span>9 May, 2024</span>
                    <span className="mx-2">|</span>
                    <span>10PM - 01AM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="rounded-2xl overflow-hidden shadow-lg bg-white">
              <div className="relative h-48">
                <Image src="https://images.pexels.com/photos/1467435/pexels-photo-1467435.jpeg" alt="น้ำท่วมเชียงราย" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-4 flex flex-col justify-end">
                  <h2 className="text-white font-bold text-2xl">น้ำท่วมเชียงราย</h2>
                  <div className="flex items-center text-white/90 text-sm mt-2">
                    <span>9 May, 2024</span>
                    <span className="mx-2">|</span>
                    <span>10PM - 01AM</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Bottom Navigation */}
        <footer className="absolute bottom-0 left-0 w-full bg-white/80 backdrop-blur-sm rounded-b-3xl p-2">
          <div className="flex justify-around items-center h-20 bg-white rounded-full shadow-inner">
            <button className="p-4 rounded-full bg-purple-100 text-purple-600">
              <Home size={28} />
            </button>
            <button className="p-4 text-gray-400">
              <Wallet size={28} />
            </button>
            <button className="p-4 text-gray-400">
              <BarChart size={28} />
            </button>
            <button className="p-4 text-gray-400">
              <User size={28} />
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}

