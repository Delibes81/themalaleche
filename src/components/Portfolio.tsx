import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink } from 'lucide-react';
import Image from 'next/image';

const projects = [
  {
    title: 'Nova Hestia',
    category: 'Inmobiliaria',
    description: 'Portal inmobiliario con búsqueda de propiedades, diseñado y programado de cero.',
    tech: ['React', 'TypeScript', 'Supabase', 'APIs'],
    link: 'https://www.novahestia.com/',
    image: '/nova-hestia-screenshot.png'
  },
  {
    title: 'MFTS',
    category: 'Soporte TI · Microsoft Partner',
    description: 'Infraestructura, seguridad y redes explicadas sin tecnicismos.',
    tech: ['React', 'TypeScript', 'Vite', 'Netlify'],
    link: 'https://mftsv4.netlify.app/',
    image: '/MFTStmb.png'
  },
  {
    title: 'Pronamed',
    category: 'Herbolaria y suplementos',
    description: 'Sitio y catálogo para una marca de suplementos y remedios herbolarios, conectado a su ERP.',
    tech: ['React', 'Tailwind CSS', 'Fidelius ERP'],
    link: 'https://pronamedv21.netlify.app/',
    image: '/pnm min.png'
  },

];

export default function Portfolio() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="portafolio" ref={ref} className="relative py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-gray-300" />
            <span className="font-label text-gray-600 text-xs">
              Nº 03 — Lotes
            </span>
            <div className="w-8 h-px bg-gray-300" />
          </div>
          <h2 className="font-display text-3xl md:text-5xl text-gray-900">
            Lotes que ya no saben a cartón.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative bg-gray-50 border border-gray-200 hover:border-gray-300 transition-all duration-500 overflow-hidden"
            >
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="block h-full">
                <div className="aspect-video bg-gradient-to-br from-gray-200 to-transparent relative overflow-hidden">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,0,0.05),transparent_50%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  )}
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-label text-xs text-gray-500">
                      {project.category}
                    </span>
                    <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-gray-900 transition-colors" />
                  </div>

                  <h3 className="font-display text-xl text-gray-900 mb-3">
                    {project.title}
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed mb-4 font-light">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="font-label text-[10px] border border-gray-300 px-2 py-1 text-gray-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-gray-900/0 via-gray-900/50 to-gray-900/0 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </a>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <p className="font-quote text-gray-600 text-lg mb-6">
            Cada lote es único. Ninguno sale de plantilla.
          </p>
          <a
            href="#contacto"
            className="inline-block border border-gray-900 px-8 py-3 text-gray-900 text-sm uppercase tracking-wider hover:bg-gray-900 hover:text-white transition-all duration-300"
          >
            Ver todos los lotes
          </a>
        </motion.div>
      </div>
    </section>
  );
}
