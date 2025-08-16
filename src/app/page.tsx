'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Search } from 'lucide-react'
import MobileLayout from '@/components/MobileLayout'
import ProjectList from '@/components/ProjectList'
import DonationData from '@/components/DonationData'
import CheckTab from '@/components/CheckTab'
import TaxTab from '@/components/TaxTab'
import { projects } from '@/data/projects'

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('projects')
  const [searchQuery, setSearchQuery] = useState('')
  const [filteredProjects, setFilteredProjects] = useState(projects)

  useEffect(() => {
    const results = projects.filter((project) =>
      project.title.toLowerCase().includes(searchQuery.toLowerCase()),
    )
    setFilteredProjects(results)
  }, [searchQuery])

  const renderTabContent = () => {
    switch (activeTab) {
      case 'projects':
        return <ProjectList projects={filteredProjects} />
      case 'data':
        return <DonationData />
      case 'check':
        return <CheckTab />
      case 'tax':
        return <TaxTab />
      default:
        return <ProjectList projects={filteredProjects} />
    }
  }

  return (
    <MobileLayout>
      {/* User Profile */}
      <section className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 rounded-full bg-gray-300 overflow-hidden border-2 border-white shadow-md">
          <Image
            src="/assets/user_avatar.jpeg"
            alt="User Avatar"
            width={64}
            height={64}
            className="object-cover w-full h-full"
          />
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
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border-2 border-gray-300 rounded-full py-3 pl-6 pr-12 text-lg outline-none focus:border-purple-500 transition-colors"
          />
          <Search
            className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400"
            size={24}
          />
        </div>
      </section>

      {/* Tabs */}
      <nav className="flex justify-around border-b-2 border-gray-200 mb-6 text-gray-600 font-semibold">
        <button
          onClick={() => setActiveTab('projects')}
          className={`py-3 px-2 ${activeTab === 'projects' ? 'text-purple-600 border-b-4 border-purple-600' : ''}`}
        >
          โครงการ
        </button>
        <button
          onClick={() => setActiveTab('data')}
          className={`py-3 px-2 ${activeTab === 'data' ? 'text-purple-600 border-b-4 border-purple-600' : ''}`}
        >
          ข้อมูล
        </button>
        <button
          onClick={() => setActiveTab('check')}
          className={`py-3 px-2 ${activeTab === 'check' ? 'text-purple-600 border-b-4 border-purple-600' : ''}`}
        >
          ตรวจสอบ
        </button>
        <button
          onClick={() => setActiveTab('tax')}
          className={`py-3 px-2 ${activeTab === 'tax' ? 'text-purple-600 border-b-4 border-purple-600' : ''}`}
        >
          ยื่นภาษี
        </button>
      </nav>

      {/* Content based on active tab */}
      {renderTabContent()}
    </MobileLayout>
  )
}
