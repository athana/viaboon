import Image from 'next/image';
import Link from 'next/link';

const projects = [
  {
    id: '1',
    title: 'การศึกษา',
    image: '/assets/project_education.jpeg',
    date: '9 May, 2024',
    time: '10PM - 01AM',
  },
  {
    id: '2',
    title: 'น้ำท่วมเชียงราย',
    image: '/assets/project_flood.jpeg',
    date: '9 May, 2024',
    time: '10PM - 01AM',
  },
];

export default function ProjectList() {
  return (
    <section className="space-y-6 pb-24">
      {projects.map((project) => (
        <Link href={`/project/${project.id}`} key={project.id}>
          <div className="rounded-2xl overflow-hidden shadow-lg bg-white active:scale-95 transition-transform duration-200">
            <div className="relative h-48">
              <Image src={project.image} alt={project.title} fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-4 flex flex-col justify-end">
                <h2 className="text-white font-bold text-2xl">{project.title}</h2>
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
  );
}
