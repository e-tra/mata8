
'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const linkClass = (path: string) =>
    `font-medium transition-colors ${
      pathname === path ? 'text-blue-600' : 'text-stone-600 hover:text-blue-600'
    }`;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-blue-100 shadow-sm">
      <div className="w-full px-6 py-4">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-2xl font-bold text-transparent bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text"
          >
            MATA8
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className={linkClass('/')}>
              Inicio
            </Link>
            <Link href="/empresa" className={linkClass('/empresa')}>
              Empresa
            </Link>
            <Link href="/servicios" className={linkClass('/servicios')}>
              Servicios
            </Link>
            <Link href="/faq" className={linkClass('/faq')}>
              FAQ
            </Link>
            <Link href="/contacto" className={linkClass('/contacto')}>
              Contacto
            </Link>
            <a
              href="https://wa.me/34609936590"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-2 rounded-full font-medium hover:from-green-700 hover:to-green-800 transition-all duration-300 shadow-sm hover:shadow-md whitespace-nowrap cursor-pointer flex items-center space-x-2"
            >
              <i className="ri-whatsapp-line text-lg"></i>
              <span>WhatsApp</span>
            </a>
          </nav>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-stone-600 hover:text-stone-800 transition-colors"
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            <div className="w-6 h-6 flex items-center justify-center">
              <i className={`ri-${isOpen ? 'close' : 'menu'}-line text-xl`}></i>
            </div>
          </button>
        </div>

        {isOpen && (
          <nav className="md:hidden mt-4 py-4 border-t border-stone-100">
            <div className="flex flex-col space-y-4">
              <Link href="/" className="text-stone-600 hover:text-stone-800 transition-colors font-medium" onClick={() => setIsOpen(false)}>
                Inicio
              </Link>
              <Link href="/empresa" className="text-stone-600 hover:text-stone-800 transition-colors font-medium" onClick={() => setIsOpen(false)}>
                Empresa
              </Link>
              <Link href="/servicios" className="text-stone-600 hover:text-stone-800 transition-colors font-medium" onClick={() => setIsOpen(false)}>
                Servicios
              </Link>
              <Link href="/faq" className="text-stone-600 hover:text-stone-800 transition-colors font-medium" onClick={() => setIsOpen(false)}>
                FAQ
              </Link>
              <Link href="/contacto" className="text-stone-600 hover:text-stone-800 transition-colors font-medium" onClick={() => setIsOpen(false)}>
                Contacto
              </Link>
              <a
                href="https://wa.me/34609936590"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition-all duration-300 font-medium whitespace-nowrap w-fit cursor-pointer flex items-center space-x-2"
              >
                <i className="ri-whatsapp-line"></i>
                <span>WhatsApp</span>
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
