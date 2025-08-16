import Image from "next/image";
import { Search } from "lucide-react";
import Link from "next/link";
import MobileLayout from "@/components/MobileLayout";

export default function HomePage() {
  return (
    <MobileLayout>
      {/* User Profile */}
      <section className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 rounded-full bg-gray-300 overflow-hidden border-2 border-white shadow-md">
          <Image src="/assets/user_avatar.jpeg" alt="User Avatar" width={64} height={64} className="object-cover w-full h-full" />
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
        <Link href="/project/1">
          <div className="rounded-2xl overflow-hidden shadow-lg bg-white active:scale-95 transition-transform duration-200">
            <div className="relative h-48">
              <Image src="/assets/project_education.jpeg" alt="การศึกษา" fill className="object-cover" />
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
        </Link>

        {/* Card 2 */}
        <Link href="/project/2">
          <div className="rounded-2xl overflow-hidden shadow-lg bg-white active:scale-95 transition-transform duration-200">
            <div className="relative h-48">
              <Image src="/assets/project_flood.jpeg" alt="น้ำท่วมเชียงราย" fill className="object-cover" />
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
        </Link>
      </section>
    </MobileLayout>
  );
}
