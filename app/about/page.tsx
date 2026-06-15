import type { Metadata } from "next";
import Image from "next/image";
import { personalInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "Sobre mí",
  description: `Conoce más sobre ${personalInfo.name}, ${personalInfo.title}.`,
};

export default function AboutPage() {
  const skills = [
    "JavaScript / TypeScript",
    "React & Next.js",
    "Node.js & Express",
    "PostgreSQL & MongoDB",
    "Tailwind CSS",
    "Git & GitHub",
    "Docker",
    "SEO",
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Sobre mí</h1>

      <div className="grid lg:grid-cols-3 gap-8 mb-12">
        <div className="lg:col-span-1">
          <div className="relative w-full aspect-square rounded-lg overflow-hidden">
            <Image
              src={personalInfo.avatar}
              alt={personalInfo.name}
              fill
              loading="lazy"
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
        </div>

        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Hola, soy {personalInfo.name}
          </h2>

          <div className="prose text-gray-700 space-y-4">
            <p>
              Soy un desarrollador full stack apasionado por crear experiencias
              web modernas, rápidas y accesibles. Me especializo en construir
              aplicaciones escalables utilizando tecnologías actuales.
            </p>

            <p>
              Mi enfoque está en escribir código limpio, mantenible y eficiente.
              Siempre busco aplicar buenas prácticas de desarrollo, rendimiento
              y posicionamiento SEO.
            </p>

            <p>
              Cuando no estoy programando, me gusta aprender nuevas tecnologías,
              mejorar mis proyectos y explorar soluciones creativas para
              problemas reales.
            </p>
          </div>
        </div>
      </div>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Habilidades técnicas
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {skills.map((skill) => (
            <div
              key={skill}
              className="bg-white p-4 rounded-lg shadow text-center hover:shadow-lg transition"
            >
              <p className="font-semibold text-gray-800">{skill}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}