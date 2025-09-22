
'use client';

import Header from '../../components/Header';
import Footer from '../../components/Footer';
import WhatsAppButton from '../../components/WhatsAppButton';

export default function EmpresaPage() {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-stone-50 to-blue-50 pt-20">
        <div className="absolute inset-0 overflow-hidden">
          <img 
            src="https://readdy.ai/api/search-image?query=professional%20business%20team%20MATA8%20company%20building%20exterior%20in%20modern%20Matar%C3%B3%20Barcelona%2C%20corporate%20headquarters%20with%20company%20vehicles%2C%20professional%20staff%20in%20uniforms%2C%20modern%20commercial%20building%20facade%2C%20clean%20business%20environment%20with%20blue%20and%20white%20corporate%20colors&width=1920&height=1080&seq=empresa-hero-1&orientation=landscape"
            alt="Empresa MATA8 en Mataró"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-blue-900/60"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <div className="w-16 h-0.5 bg-blue-300 mx-auto mb-8"></div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
            Nuestra empresa
          </h1>
          <p className="text-xl text-blue-100 leading-relaxed max-w-3xl mx-auto">
            Somos MATA8, la empresa líder en vaciado de locales comerciales en Mataró. Con más de una década de experiencia, ofrecemos servicios profesionales de limpieza y gestión de residuos con total responsabilidad medioambiental.
          </p>
        </div>
      </section>

      {/* Historia Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="w-12 h-0.5 bg-blue-300 mb-8"></div>
              <h2 className="text-4xl md:text-5xl font-bold text-stone-800 mb-8">
                Nuestra historia
              </h2>
              <p className="text-lg text-stone-600 mb-6">
                MATA8 nació en 2014 con una misión clara: ofrecer servicios de vaciado de locales comerciales en Mataró con la máxima profesionalidad y respeto por el medio ambiente. Desde nuestros inicios, hemos trabajado para convertirnos en la empresa de referencia en la comarca del Maresme.
              </p>
              <p className="text-lg text-stone-600 mb-6">
                Lo que comenzó como un pequeño negocio familiar ha evolucionado hasta convertirse en una empresa consolidada que cuenta con un equipo especializado, vehículos propios y todas las certificaciones necesarias para ofrecer un servicio integral de vaciado y limpieza de espacios comerciales e industriales.
              </p>
              <p className="text-lg text-stone-600 mb-8">
                A lo largo de estos años, hemos vaciado cientos de locales comerciales, oficinas y naves industriales en Mataró y poblaciones cercanas como Arenys de Mar, Premià de Mar, El Masnou y Barcelona. Cada proyecto nos ha permitido perfeccionar nuestros métodos y ampliar nuestros servicios.
              </p>
              
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">10+</div>
                  <div className="text-stone-600">Años de experiencia</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
                  <div className="text-stone-600">Proyectos completados</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://readdy.ai/api/search-image?query=MATA8%20company%20history%20timeline%20with%20professional%20team%20evolution%20from%20small%20family%20business%20to%20established%20company%20in%20Matar%C3%B3%2C%20before%20and%20after%20photos%20showing%20growth%2C%20professional%20staff%20development%2C%20modern%20equipment%20acquisition%2C%20corporate%20milestones%20display&width=600&height=700&seq=empresa-historia-1&orientation=portrait"
                alt="Historia de MATA8"
                className="w-full h-[600px] object-cover rounded-3xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Valores Section */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="w-12 h-0.5 bg-blue-300 mx-auto mb-8"></div>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-800 mb-8">
              Nuestros valores
            </h2>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto">
              Los valores que nos definen y guían cada uno de nuestros proyectos de vaciado de locales comerciales en Mataró.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-3xl p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-shield-check-line text-blue-600 text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-stone-800 mb-4">Profesionalidad</h3>
              <p className="text-stone-600">
                Trabajamos con la máxima seriedad y compromiso en cada proyecto, garantizando resultados de calidad y cumplimiento de plazos.
              </p>
            </div>
            
            <div className="bg-white rounded-3xl p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-leaf-line text-green-600 text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-stone-800 mb-4">Sostenibilidad</h3>
              <p className="text-stone-600">
                Comprometidos con el medio ambiente, gestionamos los residuos de forma responsable, priorizando el reciclaje y la reutilización.
              </p>
            </div>
            
            <div className="bg-white rounded-3xl p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-customer-service-2-line text-orange-600 text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-stone-800 mb-4">Atención al cliente</h3>
              <p className="text-stone-600">
                Cada cliente es único. Ofrecemos un trato personalizado y adaptamos nuestros servicios a las necesidades específicas de cada proyecto.
              </p>
            </div>
            
            <div className="bg-white rounded-3xl p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-lightbulb-line text-purple-600 text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-stone-800 mb-4">Innovación</h3>
              <p className="text-stone-600">
                Incorporamos constantemente nuevas técnicas y tecnologías para mejorar la eficiencia y calidad de nuestros servicios de vaciado.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Equipo Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="w-12 h-0.5 bg-blue-300 mx-auto mb-8"></div>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-800 mb-8">
              Nuestro equipo profesional
            </h2>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto">
              Contamos con un equipo altamente cualificado y experimentado en vaciado de locales comerciales, oficinas y naves industriales en Mataró.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h3 className="text-3xl font-bold text-stone-800 mb-6">
                Experiencia y formación
              </h3>
              <p className="text-lg text-stone-600 mb-6">
                Nuestro equipo está formado por profesionales con amplia experiencia en el sector del vaciado y limpieza de espacios comerciales. Todos nuestros operarios cuentan con la formación necesaria en prevención de riesgos laborales, manejo de residuos y técnicas de limpieza especializada.
              </p>
              <p className="text-lg text-stone-600 mb-8">
                Disponemos de personal especializado en diferentes áreas: desmontaje de mobiliario, manejo de maquinaria industrial, gestión de residuos, limpieza y desinfección. Esta especialización nos permite ofrecer un servicio integral y de máxima calidad en cada proyecto.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                    <i className="ri-check-line text-blue-600 text-sm"></i>
                  </div>
                  <span className="text-stone-700">Operarios certificados en prevención de riesgos</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                    <i className="ri-check-line text-blue-600 text-sm"></i>
                  </div>
                  <span className="text-stone-700">Especialistas en gestión de residuos</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                    <i className="ri-check-line text-blue-600 text-sm"></i>
                  </div>
                  <span className="text-stone-700">Formación continua en nuevas técnicas</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                    <i className="ri-check-line text-blue-600 text-sm"></i>
                  </div>
                  <span className="text-stone-700">Equipos de protección individual certificados</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://readdy.ai/api/search-image?query=professional%20MATA8%20team%20members%20in%20uniform%20working%20together%20in%20Matar%C3%B3%20commercial%20space%20clearing%20project%2C%20diverse%20group%20of%20experienced%20workers%20with%20safety%20equipment%2C%20teamwork%20collaboration%2C%20modern%20professional%20appearance%2C%20confident%20and%20skilled%20staff&width=600&height=700&seq=empresa-equipo-1&orientation=portrait"
                alt="Equipo profesional MATA8"
                className="w-full h-[600px] object-cover rounded-3xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Garantías Section */}
      <section className="py-24 bg-blue-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="w-12 h-0.5 bg-blue-300 mx-auto mb-8"></div>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-800 mb-8">
              Nuestras garantías
            </h2>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto">
              Trabajamos con total transparencia y ofrecemos las máximas garantías en todos nuestros servicios de vaciado en Mataró.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-8 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-shield-check-line text-blue-600 text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-stone-800 mb-4">Seguros completos</h3>
              <p className="text-stone-600">
                Contamos con seguros de responsabilidad civil y profesional que cubren cualquier incidencia durante el desarrollo de nuestros trabajos.
              </p>
            </div>
            
            <div className="bg-white rounded-3xl p-8 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-file-text-line text-green-600 text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-stone-800 mb-4">Certificados oficiales</h3>
              <p className="text-stone-600">
                Emitimos certificados oficiales de gestión de residuos y documentación completa de todos los materiales retirados y su destino final.
              </p>
            </div>
            
            <div className="bg-white rounded-3xl p-8 text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-time-line text-orange-600 text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-stone-800 mb-4">Cumplimiento de plazos</h3>
              <p className="text-stone-600">
                Nos comprometemos a cumplir los plazos acordados. En caso de retraso imputable a nosotros, aplicamos descuentos en el precio final.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-blue-600">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
            ¿Quieres conocer más sobre MATA8?
          </h2>
          <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
            Estamos a tu disposición para resolver cualquier duda sobre nuestros servicios y explicarte cómo podemos ayudarte con el vaciado de tu local comercial.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://wa.me/34609936590" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-green-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-green-700 transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer flex items-center justify-center space-x-2"
            >
              <i className="ri-whatsapp-line text-xl"></i>
              <span>Contactar por WhatsApp</span>
            </a>
            <a 
              href="/contacto"
              className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer"
            >
              Solicitar información
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
