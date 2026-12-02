import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import MagneticButton from './MagneticButton';

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center px-6 pt-20 md:pb-40">
      <div className="max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-8"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="inline-block"
          >
            <span className="inline-block font-label text-gray-600 text-[10px] sm:text-xs md:text-sm border border-gray-300 px-3 py-2 md:px-4 rounded-full max-w-[90vw] break-words">
              Sin pasteurizar · Diseño y desarrollo web
            </span>
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.1, delayChildren: 0.6 } }
            }}
            className="font-display text-5xl md:text-7xl lg:text-8xl text-gray-900 mb-6"
          >
            {"No somos".split(" ").map((word, i) => (
              <motion.span
                key={`word-1-${i}`}
                className="inline-block"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { type: "spring", damping: 12, stiffness: 100 } }
                }}
              >
                {word}&nbsp;
              </motion.span>
            ))}
            <br />
            {"para todos.".split(" ").map((word, i) => (
              <motion.span
                key={`word-2-${i}`}
                className="inline-block text-gray-400"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { type: "spring", damping: 12, stiffness: 100 } }
                }}
              >
                {word}&nbsp;
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="font-quote text-gray-600 text-xl md:text-3xl max-w-2xl mx-auto leading-snug mb-10 text-balance"
          >
            Ideas crudas para marcas que no quieren caducar.
            <br className="hidden md:block" />
            <span className="text-gray-900"> Diseño y código a medida, de cero.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-col md:flex-row items-center justify-center gap-4 pt-4"
          >
            <MagneticButton
              href="#contacto"
              className="w-full md:w-auto group inline-flex items-center justify-center gap-3 bg-gray-900 text-white px-8 py-4 text-sm tracking-widest uppercase hover:bg-gray-800 transition-all duration-300"
            >
              Pide tu Prueba de caducidad
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </MagneticButton>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-gray-500 text-xs tracking-widest uppercase">Scroll</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-px h-12 bg-gradient-to-b from-gray-900/50 to-transparent"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
