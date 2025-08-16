import Image from 'next/image'
import Link from 'next/link'

interface Project {
  id: string
  title: string
  image: string
  date: string
  time: string
}

interface ProjectListProps {
  projects: Project[]
}

export default function ProjectList({ projects }: ProjectListProps) {
  if (projects.length === 0) {
    return (
      <section className="text-center py-10">
        <p className="text-gray-600">No projects found.</p>
      </section>
    )
  }

  return (
    <section className="space-y-6 pb-24">
      {projects.map((project) => (
        <Link href={`/project/${project.id}`} key={project.id}>
          <div className="rounded-2xl overflow-hidden shadow-lg bg-white active:scale-95 transition-transform duration-200">
            <div className="relative h-48">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-4 flex flex-col justify-end">
                <h2 className="text-white font-bold text-2xl">
                  {project.title}
                </h2>
                <div className="flex items-center text-white/90 text-sm mt-2">
                  <span>{project.date}</span>
                  <span className="mx-2">|</span>
                  <span>{project.time}</span>
                </div>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </section>
  )
}
