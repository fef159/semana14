import Image from "next/image";
import Link from "next/link";
import { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.slug}`} className="group">
      <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
        <div className="relative h-56 overflow-hidden">
          <Image
            src={project.image}
            alt={project.title}
            fill
            loading="lazy"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>

        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600">
            {project.title}
          </h2>

          <p className="text-gray-600 mb-4 line-clamp-3">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {project.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="text-sm bg-gray-100 text-gray-700 px-2 py-1 rounded"
              >
                {tech}
              </span>
            ))}

            {project.technologies.length > 3 && (
              <span className="text-sm bg-gray-100 text-gray-700 px-2 py-1 rounded">
                +{project.technologies.length - 3}
              </span>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}