
'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-stone-50 border-t border-stone-100">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <Link href="/" className="text-2xl font-bold text-blue-800 mb-4 block">
              MATA8
            </Link>
            <p className="text-stone-600 leading-relaxed mb-6">
              Especialistas en vaciado de locales comerciales, oficinas y naves industriales en Mataró. Servicio profesional y responsable con el medio ambiente.
            </p>
            <div className="flex space-x-4">
              <a href="https://wa.me/34609936590" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center bg-green-500 rounded-full hover:bg-green-600 transition-colors">
                <i className="ri-whatsapp-fill text-white"></i>
              </a>
              <div className="w-10 h-10 flex items-center justify-center bg-stone-200 rounded-full hover:bg-stone-300 transition-colors cursor-pointer">
                <i className="ri-facebook-fill text-stone-600"></i>
              </div>
              <div className="w-10 h-10 flex items-center justify-center bg-stone-200 rounded-full hover:bg-stone-300 transition-colors cursor-pointer">
                <i className="ri-instagram-line text-stone-600"></i>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-stone-800 font-semibold mb-6 text-lg">Información de Contacto</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-5 h-5 flex items-center justify-center mt-1">
                  <i className="ri-map-pin-2-line text-stone-500"></i>
                </div>
                <div>
                  <p className="text-stone-600">Mataró, Barcelona</p>
                  <p className="text-stone-600">Servicio en toda la comarca</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-phone-line text-stone-500"></i>
                </div>
                <p className="text-stone-600">609 93 65 90</p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-mail-line text-stone-500"></i>
                </div>
                <p className="text-stone-600">info@mata8.es</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-stone-800 font-semibold mb-6 text-lg">Enlaces Rápidos</h3>
            <div className="space-y-3">
              <Link href="/empresa" className="block text-stone-600 hover:text-stone-800 transition-colors">
                Nuestra Empresa
              </Link>
              <Link href="/servicios" className="block text-stone-600 hover:text-stone-800 transition-colors">
                Nuestros Servicios
              </Link>
              <Link href="/faq" className="block text-stone-600 hover:text-stone-800 transition-colors">
                Preguntas Frecuentes
              </Link>
              <Link href="/contacto" className="block text-stone-600 hover:text-stone-800 transition-colors">
                Contacto
              </Link>
              <a href="https://readdy.ai/?origin=logo" target="_blank" rel="noopener noreferrer" className="block text-stone-600 hover:text-stone-800 transition-colors">
                Made with Readdy
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-stone-200 mt-12 pt-8 text-center">
          <p className="text-stone-500">
            © 2024 MATA8. Todos los derechos reservados. | Vaciado profesional de locales en Mataró
          </p>
        </div>
      </div>
    </footer>
  );
}
