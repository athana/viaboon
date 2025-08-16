import MobileLayout from '@/components/MobileLayout'
import Image from 'next/image'
import { Heart, Share2, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

import { projects } from '@/data/projects'

export function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }))
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const project = projects.find((p) => p.id === id)

  if (!project) {
    return (
      <MobileLayout>
        <div className="text-center py-10">
          <h1 className="text-2xl font-bold">Project not found</h1>
        </div>
      </MobileLayout>
    )
  }

  return (
    <MobileLayout>
      <div className="relative">
        {/* Back button */}
        <Link
          href="/"
          className="absolute top-4 left-4 z-10 bg-white/80 rounded-full p-2 shadow-md"
        >
          <ArrowLeft className="text-gray-800" size={24} />
        </Link>

        {/* Project Image */}
        <div className="relative h-64 w-full">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
          />
        </div>

        <div className="p-6 bg-white rounded-t-2xl -mt-4 relative">
          {/* Header */}
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-orange-400 rounded-md flex items-center justify-center mr-3">
                <span className="text-white font-bold text-xl">H</span>
              </div>
              <div>
                <p className="font-semibold text-gray-800">{project.tag}</p>
                <p className="text-sm text-gray-500">
                  สร้างอนาคตที่ดีขึ้น จาก &quot;การศึกษา&quot;
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <Heart className="text-gray-500" size={24} />
              <Share2 className="text-gray-500" size={24} />
            </div>
          </div>

          {/* Title and Description */}
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            {project.title}
          </h1>
          <p className="text-gray-600 mb-8">{project.description}</p>

          {/* Donate Button */}
          <button className="w-full bg-purple-600 text-white font-bold py-4 rounded-full text-lg shadow-lg hover:bg-purple-700 transition-transform transform hover:scale-105">
            ร่วมบริจาค
          </button>
        </div>
      </div>
    </MobileLayout>
  )
}
