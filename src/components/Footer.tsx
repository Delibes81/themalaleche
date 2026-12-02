import { Instagram } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="relative border-t border-gray-200 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image src="/isotipo-puno.png" alt="The Mala Leche" width={36} height={48} className="w-12 h-12 object-contain" />
              <span className="text-gray-900 font-bold text-lg tracking-wider uppercase">
                The Mala Leche
              </span>
            </div>
            <p className="font-quote text-gray-600 text-lg leading-relaxed">
              Lo crudo mancha.
            </p>
          </div>

          <div>
            <h4 className="font-label text-gray-900 text-sm mb-4">
              Navegación
            </h4>
            <ul className="space-y-2">
              {[
                { label: 'Inicio', href: '/#inicio' },
                { label: 'Qué hacemos', href: '/#servicios' },
                { label: 'Lotes', href: '/#portafolio' },
                { label: 'Contacto', href: '/#contacto' },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-light"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-label text-gray-900 text-sm mb-4">
              Síguenos
            </h4>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/themalaleche/" target="_blank" rel="noopener noreferrer" aria-label="Ir a nuestro perfil de Instagram" className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-gray-900 hover:-translate-y-1 transition-all">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-xs font-light">
              © 2026 The Mala Leche. Hecho con mala leche, en CDMX.
            </p>
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <Link href="/privacidad" className="hover:text-gray-900 transition-colors">Privacidad</Link>
              <span>·</span>
              <Link href="/terminos" className="hover:text-gray-900 transition-colors">Términos</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
