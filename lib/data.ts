import { Project, PersonalInfo } from "@/types";

export const projects: Project[] = [
  {
    slug: "ecommerce-platform",
    title: "E-commerce Platform",
    description:
      "Plataforma de comercio electrónico desarrollada con Next.js, Stripe y PostgreSQL.",
    image:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=1200&auto=format&fit=crop",
    technologies: ["Next.js", "TypeScript", "Stripe", "PostgreSQL", "Tailwind"],
    demoUrl: "https://demo.example.com",
    githubUrl: "https://github.com/usuario/ecommerce",
    featured: true,
  },
  {
    slug: "task-manager",
    title: "Task Manager App",
    description:
      "Aplicación de gestión de tareas con autenticación, tiempo real y diseño responsive.",
    image:
      "https://images.unsplash.com/photo-1618477388954-7852f32655ec?q=80&w=1200&auto=format&fit=crop",
    technologies: ["React", "Node.js", "Socket.io", "MongoDB"],
    demoUrl: "https://tasks.example.com",
    githubUrl: "https://github.com/usuario/task-manager",
    featured: true,
  },
  {
    slug: "weather-dashboard",
    title: "Weather Dashboard",
    description:
      "Dashboard interactivo del clima con gráficos, pronósticos y consumo de API externa.",
    image:
      "https://images.unsplash.com/photo-1605379399642-870262d3d051?q=80&w=1200&auto=format&fit=crop",
    technologies: ["Next.js", "Chart.js", "OpenWeather API"],
    githubUrl: "https://github.com/usuario/weather-app",
    featured: false,
  },
];

export const personalInfo: PersonalInfo = {
  name: "Anderson Miguel",
  title: "Full Stack Developer",
  description:
    "Desarrollador apasionado por crear aplicaciones web modernas, rápidas y optimizadas para SEO.",
  email: "ztkiller2005xd@gmail.com",
  github: "https://github.com/tuusuario",
  linkedin: "https://linkedin.com/in/tuusuario",
  siteUrl: "https://my-portfolio.vercel.app",
  avatar:
    "https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?q=80&w=1200&auto=format&fit=crop",
};