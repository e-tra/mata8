
'use client';

import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import Link from 'next/link';

function HeroSection() {
  const scrollToServices = () => {
    const element = document.getElementById('servicios');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-stone-100">
      <div className="absolute inset-0 overflow-hidden">
        <img 
          src="https://readdy.ai/api/search-image?query=professional%20commercial%20space%20clearing%20service%20team%20working%20in%20empty%20office%20building%20in%20Matar%C3%B3%20Barcelona%2C%20industrial%20cleaning%20equipment%2C%20modern%20commercial%20interior%2C%20workers%20in%20professional%20uniforms%20handling%20furniture%20removal%2C%20clean%20bright%20lighting%2C%20corporate%20professional%20atmosphere&width=1920&height=1080&seq=hero-inicio-1&orientation=landscape"
          alt="Vaciado de locales comerciales en Mataró"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-blue-900/70"></div>
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center pt-20 pb-12">
        <div className="w-16 h-0.5 bg-blue-300 mx-auto mb-6 sm:mb-8"></div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 sm:mb-8 leading-tight px-2">
          Vaciado de locales comerciales en Mataró
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-blue-100 leading-relaxed max-w-3xl mx-auto mb-8 sm:mb-12 px-4">
          Empresa especializada en vaciado de locales comerciales, oficinas y naves industriales en Mataró y Barcelona. Servicio profesional, rápido y responsable con el medio ambiente.
        </p>
        <div className="flex flex-col gap-4 justify-center px-4 max-w-md mx-auto sm:max-w-none sm:flex-row">
          <a 
            href="https://wa.me/34609936590" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-green-600 text-white px-6 sm:px-8 py-4 rounded-full font-semibold hover:bg-green-700 transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer flex items-center justify-center space-x-2 text-sm sm:text-base"
          >
            <span className="w-5 h-5 flex items-center justify-center">
              <i className="ri-whatsapp-line text-xl"></i>
            </span>
            <span>Contactar WhatsApp</span>
          </a>
          <button 
            onClick={scrollToServices}
            className="bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 px-6 sm:px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-all duration-300 whitespace-nowrap cursor-pointer text-sm sm:text-base"
          >
            Ver servicios
          </button>
        </div>
      </div>
    </section>
  );
}

function ServicesPreview() {
  return (
    <section id="servicios" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="w-12 h-0.5 bg-blue-300 mx-auto mb-8"></div>
          <h2 className="text-4xl md:text-5xl font-bold text-stone-800 mb-8">
            Nuestros servicios especializados
          </h2>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto">
            Ofrecemos soluciones completas para el vaciado y limpieza de espacios comerciales e industriales con la máxima profesionalidad.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-blue-50 rounded-3xl p-8 hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
              <i className="ri-store-2-line text-blue-600 text-2xl"></i>
            </div>
            <h3 className="text-2xl font-semibold text-stone-800 mb-4">Vaciado de locales comerciales</h3>
            <p className="text-stone-600 mb-6">
              Especialistas en el vaciado completo de tiendas, comercios y locales de negocio en Mataró. Gestión integral de mobiliario, equipamiento y enseres comerciales.
            </p>
            <ul className="space-y-2 text-stone-600">
              <li>• Retirada de mobiliario comercial</li>
              <li>• Desmontaje de equipamiento</li>
              <li>• Limpieza posterior completa</li>
              <li>• Gestión de residuos certificada</li>
            </ul>
          </div>
          
          <div className="bg-green-50 rounded-3xl p-8 hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-6">
              <i className="ri-building-line text-green-600 text-2xl"></i>
            </div>
            <h3 className="text-2xl font-semibold text-stone-800 mb-4">Vaciado de oficinas</h3>
            <p className="text-stone-600 mb-6">
              Vaciado profesional de oficinas y espacios corporativos. Manejo especializado de equipos informáticos, mobiliario de oficina y documentación confidencial.
            </p>
            <ul className="space-y-2 text-stone-600">
              <li>• Retirada de mobiliario de oficina</li>
              <li>• Gestión de equipos informáticos</li>
              <li>• Tratamiento de documentación</li>
              <li>• Limpieza y desinfección</li>
            </ul>
          </div>
          
          <div className="bg-orange-50 rounded-3xl p-8 hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mb-6">
              <i className="ri-factory-line text-orange-600 text-2xl"></i>
            </div>
            <h3 className="text-2xl font-semibold text-stone-800 mb-4">Vaciado de naves industriales</h3>
            <p className="text-stone-600 mb-6">
              Especialistas en el vaciado de naves industriales y almacenes. Manejo de maquinaria pesada, equipos industriales y grandes volúmenes de material.
            </p>
            <ul className="space-y-2 text-stone-600">
              <li>• Desmontaje de maquinaria industrial</li>
              <li>• Retirada de equipos pesados</li>
              <li>• Gestión de materiales industriales</li>
              <li>• Transporte especializado</li>
            </ul>
          </div>
        </div>
        
        <div className="text-center mt-12">
          <Link 
            href="/servicios"
            className="bg-blue-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer inline-block"
          >
            Ver todos los servicios
          </Link>
        </div>
      </div>
    </section>
  );
}

function TrustSection() {
  return (
    <section className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="w-12 h-0.5 bg-blue-300 mb-8"></div>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-800 mb-8">
              ¿Por qué elegir MATA8?
            </h2>
            <p className="text-xl text-stone-600 mb-8">
              Somos la empresa de referencia en vaciado de locales comerciales en Mataró. Nuestra experiencia, profesionalidad y compromiso con el medio ambiente nos convierte en la mejor opción.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <i className="ri-check-line text-blue-600"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-stone-800 mb-2">Experiencia profesional</h3>
                  <p className="text-stone-600">Más de 10 años especializados en vaciado de locales comerciales en Mataró y comarca.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <i className="ri-recycle-line text-blue-600"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-stone-800 mb-2">Gestión responsable</h3>
                  <p className="text-stone-600">Reciclaje y gestión certificada de residuos. Compromiso con el medio ambiente.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <i className="ri-time-line text-blue-600"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-stone-800 mb-2">Rapidez y eficiencia</h3>
                  <p className="text-stone-600">Equipos especializados que garantizan un servicio rápido y eficiente.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <i className="ri-shield-check-line text-blue-600"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-stone-800 mb-2">Totalmente asegurados</h3>
                  <p className="text-stone-600">Seguros de responsabilidad civil y profesional. Máxima tranquilidad para nuestros clientes.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://readdy.ai/api/search-image?query=professional%20cleaning%20and%20clearing%20team%20in%20Matar%C3%B3%20working%20in%20commercial%20space%2C%20organized%20removal%20service%2C%20workers%20with%20safety%20equipment%2C%20clean%20modern%20workspace%2C%20professional%20uniformed%20staff%20handling%20furniture%20and%20equipment%20removal%20with%20care&width=600&height=700&seq=trust-section-1&orientation=portrait"
              alt="Equipo profesional MATA8 Mataró"
              className="w-full h-[600px] object-cover rounded-3xl shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-24 bg-blue-600">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
          ¿Necesitas vaciar tu local comercial?
        </h2>
        <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
          Contacta con nosotros y te daremos un presupuesto sin compromiso. Servicio profesional en Mataró y toda la comarca del Maresme.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="https://wa.me/34609936590" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-green-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-green-700 transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer flex items-center justify-center space-x-2"
          >
            <span className="w-5 h-5 flex items-center justify-center">
              <i className="ri-whatsapp-line text-xl"></i>
            </span>
            <span>Contactar por WhatsApp</span>
          </a>
          <Link 
            href="/contacto"
            className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer inline-block"
          >
            Solicitar presupuesto
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <ServicesPreview />
      <TrustSection />
      <CTASection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
