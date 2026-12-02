import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

type InputFieldProps = {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  error?: string;
};

const InputField = ({ label, name, type = 'text', value, onChange, error }: InputFieldProps) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="relative group">
      <label className={`absolute left-0 transition-all duration-300 ${isFocused || value ? '-top-6 text-xs ' + (error ? 'text-red-500' : 'text-gray-900') : 'top-0 text-lg ' + (error ? 'text-red-400' : 'text-gray-500') + ' font-light'}`}>
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className={`w-full bg-transparent border-b py-2 text-gray-900 focus:outline-none transition-colors duration-300 ${error ? 'border-red-500 focus:border-red-600' : 'border-gray-300 focus:border-gray-900'}`}
      />
      <div className={`absolute bottom-0 left-0 h-px transition-all duration-500 ${isFocused ? 'w-full' : 'w-0'} ${error ? 'bg-red-500' : 'bg-gray-900'}`} />
      {error && <span className="absolute -bottom-5 left-0 text-xs text-red-500 font-medium">{error}</span>}
    </div>
  );
};

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    project: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Pon tu nombre, no somos adivinos.";
    if (!formData.email.trim()) {
      newErrors.email = "Necesitamos un correo. ¿O prefieres telepatía?";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Ese correo parece inventado. Escribe uno real.";
    }
    if (!formData.message.trim()) newErrors.message = "Si no tienes nada que decir, mejor cierra la pestaña.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      console.log('Form submitted:', formData);
      alert("Enviado. Ya veremos si te respondemos.");
      setFormData({ name: '', email: '', project: '', message: '' });
      setErrors({});
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="contacto" ref={ref} className="relative py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-start">
        {/* Left Column: Context & Info */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <div>
            <span className="font-label text-gray-500 text-xs block mb-4">
              Nº 04 — Caduca
            </span>
            <h2 className="font-display text-5xl md:text-7xl text-gray-900">
              ¿Tu web <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-500">
                sabe a cartón?
              </span>
            </h2>
          </div>

          <div className="space-y-8">
            <p className="font-quote text-gray-600 text-xl leading-relaxed max-w-md">
              <strong className="text-gray-900 font-normal">Pide tu Prueba de caducidad.</strong> 20 minutos, gratis,
              sin compromiso: revisamos tu web (o tu idea) y te decimos qué la hace saber a cartón.
              Llena el formulario o escribe “Mala Leche” por DM en Instagram.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-gray-200">
              <div>
                <h4 className="font-label text-xs text-gray-400 mb-2">Escríbenos</h4>
                <p className="text-gray-900 font-medium break-words">hola@themalaleche.com</p>
                <a href="https://www.instagram.com/themalaleche/" target="_blank" rel="noopener noreferrer" className="text-gray-900 font-medium hover:underline underline-offset-4">Instagram · @themalaleche</a>
              </div>
              <div>
                <h4 className="font-label text-xs text-gray-400 mb-2">Base</h4>
                <p className="text-gray-900 font-medium">CDMX, México</p>
                <p className="text-gray-500 text-sm">Proyectos en todo México</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white p-8 md:p-12 shadow-[0_0_50px_-12px_rgba(0,0,0,0.1)] relative"
        >
          <form onSubmit={handleSubmit} className="space-y-12">
            <div className="space-y-12">
              <InputField
                label="Nombre y marca *"
                name="name"
                value={formData.name}
                onChange={handleChange}
                error={errors.name}
              />
              <InputField
                label="Correo *"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
              />
              <InputField
                label="Qué necesitas (landing, sitio, tienda, MVP)"
                name="project"
                value={formData.project}
                onChange={handleChange}
              />

              <div className="relative group">
                <label className={`absolute left-0 transition-all duration-300 ${(formData.message || errors.message) ? '-top-6 text-xs ' + (errors.message ? 'text-red-500' : 'text-gray-900') : 'top-0 text-lg ' + (errors.message ? 'text-red-400' : 'text-gray-500') + ' font-light'}`}>
                  Presupuesto y para cuándo *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={1}
                  className={`w-full bg-transparent border-b py-2 text-gray-900 focus:outline-none transition-colors duration-300 resize-none min-h-[40px] ${errors.message ? 'border-red-500 focus:border-red-600' : 'border-gray-300 focus:border-gray-900'}`}
                  onFocus={(e) => e.target.rows = 4}
                  onBlur={(e) => !e.target.value && (e.target.rows = 1)}
                />
                {errors.message && <span className="absolute -bottom-5 left-0 text-xs text-red-500 font-medium">{errors.message}</span>}
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button
                type="submit"
                className="group relative inline-flex items-center gap-4 px-8 py-4 bg-gray-900 text-white overflow-hidden transition-all hover:pr-10"
              >
                <span className="relative z-10 font-medium tracking-widest text-sm uppercase">Pedir mi Prueba de caducidad</span>
                <ArrowUpRight className="w-4 h-4 relative z-10 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                <div className="absolute inset-0 bg-gray-700 transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-out" />
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
