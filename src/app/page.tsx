"use client";

import { Hero } from "@/components/Hero";
import { BentoGrid } from "@/components/BentoGrid";
import { ProjectCard } from "@/components/ProjectCard";
import { motion } from "framer-motion";
import { Briefcase, Code, Mail, User, Zap, MessageCircle } from "lucide-react";

export default function Home() {
  const projects = [
    {
      title: "Reservia",
      description: "Plataforma SaaS para la gestión de citas y reservas con arquitectura Multi-tenant, motor de programación inteligente y enfoque en la optimización de operaciones.",
      tech: ["PHP", "SQL", "MVC", "TailwindCSS"],
      category: "SaaS & Full Stack",
      image: "/projects/reservia.png",
      link: "https://reservia.garciacore.com/" // Sustituye con tu URL real
    },
    {
      title: "Predictor de Precios de Mercado",
      description: "Aplicación web para el análisis predictivo de precios agrícolas mediante modelos de aprendizaje automático, optimizando la toma de decisiones en el campo.",
      tech: ["Python", "Django", "Scikit-Learn", "Pandas"],
      category: "Data Science",
      image: "/projects/market.jpg"
      // link omitido por ser privado
    },
 
    {
      title: "Mariachi Gallos de Acámbaro",
      description: "Solución web profesional para la gestión de cotizaciones y presencia digital, con integración de contenido multimedia y diseño responsivo.",
      tech: ["HTML", "CSS", "JavaScript"],
      category: "Web Development",
      image: "/projects/mariachi.png",
      link: "https://mariachigallosdeacambaro.netlify.app/"
    }
  ];

  const experience = [
    {
      company: "JUMAPA Celaya",
      role: "Desarrollador Full Stack",
      period: "Septiembre 2024 - Actualidad",
      tasks: ["Desarrollo del portal de proveedores", "Sistema integral de obra pública", "Módulos financieros y administrativos"]
    },
    {
      company: "Celay S.A. de C.V.",
      role: "Soporte TI",
      period: "Julio 2023 - Septiembre 2024",
      tasks: ["Desarrollo de herramientas de control", "Análisis y visualización de datos", "Administración de sistemas ERP"]
    }
  ];

  return (
    <main className="relative bg-background">
      {/* Navegación */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-8 py-6 backdrop-blur-md border-b border-white/5">
        <div className="font-display font-bold text-xl tracking-tighter text-white">
          JG<span className="text-accent">.</span>
        </div>
        <div className="hidden md:flex gap-8 text-xs font-mono text-slate-400 uppercase tracking-widest">
          <a href="#about" className="hover:text-accent transition-colors">// Perfil</a>
          <a href="#stack" className="hover:text-accent transition-colors">// Tecnologías</a>
          <a href="#projects" className="hover:text-accent transition-colors">// Proyectos</a>
          <a href="#contact" className="hover:text-accent transition-colors">// Contacto</a>
        </div>
      </nav>

      <Hero />

      {/* Sobre mí */}
      <section id="about" className="py-24 px-4 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 space-y-6">
            <h2 className="text-4xl font-display font-bold text-white flex items-center gap-3">
              <User className="text-accent w-8 h-8" /> Perfil Profesional
            </h2>
            <p className="text-slate-400 leading-relaxed text-lg italic border-l-2 border-accent/20 pl-6">
              "Ingeniero en Sistemas con 2 años de experiencia en la construcción de soluciones web y de escritorio, adaptable a diversos entornos tecnológicos."
            </p>
            <p className="text-slate-400 leading-relaxed">
              He participado en todas las fases del ciclo de desarrollo, entregando soluciones estables y escalables en stacks como .NET, Java y PHP. Mi enfoque principal es la mejora continua y el aporte de valor técnico a través de la ingeniería de software y el análisis de datos.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
              <div>
                <h3 className="text-white font-display font-bold mb-4 uppercase text-xs tracking-widest text-accent">Educación</h3>
                <div className="border-l border-white/10 pl-4 py-1">
                  <p className="text-sm font-bold text-white">Ingeniería en Sistemas Computacionales</p>
                  <p className="text-xs text-slate-500">Especialidad en Ciencia de Datos</p>
                  <p className="text-xs text-slate-500">TecNM Celaya | 2019 - 2023</p>
                </div>
              </div>
              <div>
                <h3 className="text-white font-display font-bold mb-4 uppercase text-xs tracking-widest text-accent">Idiomas</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300">Español</span>
                    <span className="text-accent">Nativo</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300">Inglés</span>
                    <span className="text-accent">Intermedio B1+</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300">Alemán</span>
                    <span className="text-accent">Básico</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-4">
            <div className="glass-card p-6 text-center">
              <p className="text-3xl font-display font-bold text-accent">2+</p>
              <p className="text-xs font-mono text-slate-500 uppercase">Años Exp</p>
            </div>
            <div className="glass-card p-6 text-center">
              <p className="text-3xl font-display font-bold text-accent">Web</p>
              <p className="text-xs font-mono text-slate-500 uppercase">Expertise</p>
            </div>
            <div className="glass-card p-6 text-center">
              <p className="text-3xl font-display font-bold text-accent">Desk</p>
              <p className="text-xs font-mono text-slate-500 uppercase">Systems</p>
            </div>
            <div className="glass-card p-6 text-center">
              <p className="text-3xl font-display font-bold text-accent">Data</p>
              <p className="text-xs font-mono text-slate-500 uppercase">Analyst</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tecnologías */}
      <section id="stack" className="py-24 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto px-4 mb-16">
          <h2 className="text-4xl font-display font-bold text-white mb-4 flex items-center gap-3">
            <Zap className="text-accent w-8 h-8" /> Ecosistema Técnico
          </h2>
          <p className="text-slate-400 font-mono text-sm tracking-tighter uppercase">
            Sólida capacidad de adaptación a múltiples entornos de desarrollo y análisis.
          </p>
        </div>
        <BentoGrid />
      </section>

      {/* Proyectos */}
      <section id="projects" className="py-24 px-4 max-w-6xl mx-auto">
        <h2 className="text-4xl font-display font-bold text-white mb-16 text-center">Proyectos Desarrollados</h2>
        <div className="grid grid-cols-1 gap-8">
          {projects.map((p, i) => (
            <ProjectCard key={i} {...p} />
          ))}
        </div>
      </section>

      {/* Experiencia */}
      <section className="py-24 bg-white/[0.02]">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-display font-bold text-white mb-16 flex items-center gap-3">
            <Briefcase className="text-accent w-8 h-8" /> Experiencia Profesional
          </h2>

          <div className="space-y-12">
            {experience.map((exp, i) => (
              <motion.div
                key={i}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative pl-8 border-l border-accent/30"
              >
                <div className="absolute w-3 h-3 bg-accent rounded-full -left-[6.5px] top-2 shadow-[0_0_10px_rgba(0,242,255,0.8)]" />

                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-display font-bold text-white">
                      {exp.role}
                    </h3>

                    <p className="text-accent font-mono text-sm">
                      {exp.company}
                    </p>
                  </div>

                  <span className="text-xs font-mono text-slate-500 bg-white/5 px-3 py-1 rounded-full border border-white/10">
                    {exp.period}
                  </span>
                </div>

                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {exp.tasks.map((t, j) => (
                    <li
                      key={j}
                      className="text-slate-400 text-sm flex items-center gap-2"
                    >
                      <Code className="w-3 h-3 text-accent" />
                      {t}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section
        id="contact"
        className="py-32 px-4 text-center overflow-hidden relative"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[160px] pointer-events-none" />

        <h2 className="text-6xl font-display font-bold text-white mb-8 tracking-tighter">
          Construyamos algo <span className="text-accent">increíble</span>
        </h2>

        <p className="text-slate-400 max-w-xl mx-auto mb-12 text-lg">
          Disponible para colaborar en proyectos tecnológicos, plataformas
          digitales y soluciones de alto impacto.
        </p>

        <a
          href="https://wa.me/524611086760?text=Hola%20José%2C%20vi%20tu%20portafolio%20y%20me%20gustaría%20platicar%20sobre%20un%20proyecto."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-10 py-5 bg-accent text-black font-bold rounded-full hover:scale-105 transition-transform shadow-[0_0_30px_rgba(0,242,255,0.3)]"
        >
          <MessageCircle className="w-5 h-5" />
          Contactar por WhatsApp
        </a>

        <div className="mt-20 text-xs font-mono text-slate-600 tracking-[0.5em] uppercase">
          JGARCIAG • PORTAFOLIO 2026
        </div>
      </section>
    </main>
  );
}