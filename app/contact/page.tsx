import type { Metadata } from "next";
import { personalInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contacto",
  description: `Contacta con ${personalInfo.name} para proyectos, colaboración o consultas profesionales.`,
  openGraph: {
    title: "Contacto | Portafolio",
    description: `Página de contacto de ${personalInfo.name}.`,
  },
};

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <section className="max-w-3xl mx-auto bg-white rounded-lg shadow p-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Contacto</h1>

        <p className="text-gray-600 mb-8">
          Puedes contactarme para proyectos web, colaboración profesional o
          consultas relacionadas con desarrollo de software.
        </p>

        <div className="space-y-4 mb-8">
          <p>
            <strong>Email:</strong>{" "}
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-blue-600 hover:underline"
            >
              {personalInfo.email}
            </a>
          </p>

          <p>
            <strong>GitHub:</strong>{" "}
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              {personalInfo.github}
            </a>
          </p>

          <p>
            <strong>LinkedIn:</strong>{" "}
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              {personalInfo.linkedin}
            </a>
          </p>
        </div>

        <form className="space-y-4">
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Nombre
            </label>
            <input
              type="text"
              placeholder="Escribe tu nombre"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Correo
            </label>
            <input
              type="email"
              placeholder="correo@ejemplo.com"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Mensaje
            </label>
            <textarea
              placeholder="Escribe tu mensaje"
              rows={5}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <button
            type="button"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Enviar mensaje
          </button>
        </form>
      </section>
    </div>
  );
}