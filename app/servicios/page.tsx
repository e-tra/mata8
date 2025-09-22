'use client';

import Header from '../../components/Header';
import Footer from '../../components/Footer';
import WhatsAppButton from '../../components/WhatsAppButton';

export default function ServiciosPage() {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-stone-100 pt-20">
        <div className="absolute inset-0 overflow-hidden">
          <img 
            src="https://readdy.ai/api/search-image?query=comprehensive%20commercial%20space%20clearing%20services%20MATA8%20in%20Matar%C3%B3%2C%20professional%20equipment%20trucks%20and%20tools%2C%20industrial%20cleaning%20machinery%2C%20organized%20service%20demonstration%2C%20modern%20commercial%20building%20with%20clearing%20activities%2C%20professional%20uniformed%20workers&width=1920&height=1080&seq=servicios-hero-1&orientation=landscape"
            alt="Servicios de vaciado MATA8 en Mataró"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-blue-900/70"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <div className="w-16 h-0.5 bg-blue-300 mx-auto mb-8"></div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
            Nuestros servicios
          </h1>
          <p className="text-xl text-blue-100 leading-relaxed max-w-3xl mx-auto">
            Servicios completos de vaciado de locales comerciales, oficinas y naves industriales en Mataró. Soluciones integrales con limpieza, gestión de residuos y reciclaje profesional.
          </p>
        </div>
      </section>

      {/* Servicios Principal */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          {/* Vaciado de Locales Comerciales */}
          <div className="mb-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="w-12 h-0.5 bg-blue-300 mb-8"></div>
                <h2 className="text-4xl md:text-5xl font-bold text-stone-800 mb-8">
                  Vaciado de locales comerciales
                </h2>
                <p className="text-lg text-stone-600 mb-6">
                  Especializados en el vaciado completo de tiendas, comercios y establecimientos comerciales en Mataró. Nuestro servicio incluye la retirada de todo tipo de mobiliario comercial, estanterías, mostradores, equipos de refrigeración, sistemas de iluminación y decoración.
                </p>
                <p className="text-lg text-stone-600 mb-8">
                  Gestionamos desde pequeñas boutiques hasta grandes superficies comerciales, adaptándonos siempre a las necesidades específicas de cada local. Nuestro equipo está especializado en el desmontaje cuidadoso de instalaciones comerciales complejas.
                </p>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <i className="ri-check-line text-blue-600 text-sm"></i>
                    </div>
                    <span className="text-stone-700">Retirada de mobiliario y estanterías comerciales</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <i className="ri-check-line text-blue-600 text-sm"></i>
                    </div>
                    <span className="text-stone-700">Desmontaje de equipos de refrigeración y climatización</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <i className="ri-check-line text-blue-600 text-sm"></i>
                    </div>
                    <span className="text-stone-700">Gestión de sistemas de seguridad y alarmas</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <i className="ri-check-line text-blue-600 text-sm"></i>
                    </div>
                    <span className="text-stone-700">Limpieza profunda posterior al vaciado</span>
                  </div>
                </div>
                
                <a 
                  href="https://wa.me/34609936590" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-blue-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer inline-flex items-center space-x-2"
                >
                  <i className="ri-whatsapp-line"></i>
                  <span>Solicitar presupuesto</span>
                </a>
              </div>
              
              <div className="relative">
                <img 
                  src="https://readdy.ai/api/search-image?query=commercial%20store%20clearing%20service%20in%20Matar%C3%B3%2C%20professional%20team%20removing%20retail%20fixtures%20and%20equipment%20from%20empty%20shop%2C%20commercial%20furniture%20dismantling%2C%20retail%20space%20cleaning%2C%20organized%20commercial%20removal%20process%20with%20modern%20equipment&width=600&height=700&seq=servicio-comercial-1&orientation=portrait"
                  alt="Vaciado de local comercial en Mataró"
                  className="w-full h-[600px] object-cover rounded-3xl shadow-xl"
                />
              </div>
            </div>
          </div>

          {/* Vaciado de Oficinas */}
          <div className="mb-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1 relative">
                <img 
                  src="https://readdy.ai/api/search-image?query=office%20space%20clearing%20service%20in%20Matar%C3%B3%20Barcelona%2C%20professional%20removal%20of%20office%20furniture%20desks%20chairs%20computers%2C%20corporate%20workspace%20dismantling%2C%20IT%20equipment%20handling%2C%20document%20management%20service%2C%20clean%20modern%20office%20environment&width=600&height=700&seq=servicio-oficina-1&orientation=portrait"
                  alt="Vaciado de oficina en Mataró"
                  className="w-full h-[600px] object-cover rounded-3xl shadow-xl"
                />
              </div>
              
              <div className="order-1 lg:order-2">
                <div className="w-12 h-0.5 bg-green-300 mb-8"></div>
                <h2 className="text-4xl md:text-5xl font-bold text-stone-800 mb-8">
                  Vaciado de oficinas
                </h2>
                <p className="text-lg text-stone-600 mb-6">
                  Servicio especializado en el vaciado de oficinas y espacios corporativos en Mataró. Nos encargamos de la retirada segura de mobiliario de oficina, equipos informáticos, sistemas de telecomunicaciones y documentación empresarial con total confidencialidad.
                </p>
                <p className="text-lg text-stone-600 mb-8">
                  Ofrecemos un servicio discreto y profesional, respetando la confidencialidad de la información empresarial. Nuestro equipo está capacitado para el manejo seguro de equipos informáticos y la destrucción certificada de documentación sensible cuando sea necesario.
                </p>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <i className="ri-check-line text-green-600 text-sm"></i>
                    </div>
                    <span className="text-stone-700">Retirada de mobiliario de oficina completo</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <i className="ri-check-line text-green-600 text-sm"></i>
                    </div>
                    <span className="text-stone-700">Gestión segura de equipos informáticos y electrónicos</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <i className="ri-check-line text-green-600 text-sm"></i>
                    </div>
                    <span className="text-stone-700">Tratamiento confidencial de documentación</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <i className="ri-check-line text-green-600 text-sm"></i>
                    </div>
                    <span className="text-stone-700">Desinfección completa del espacio</span>
                  </div>
                </div>
                
                <a 
                  href="https://wa.me/34609936590" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-green-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-green-700 transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer inline-flex items-center space-x-2"
                >
                  <i className="ri-whatsapp-line"></i>
                  <span>Consultar servicio</span>
                </a>
              </div>
            </div>
          </div>

          {/* Vaciado de Naves Industriales */}
          <div className="mb-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="w-12 h-0.5 bg-orange-300 mb-8"></div>
                <h2 className="text-4xl md:text-5xl font-bold text-stone-800 mb-8">
                  Vaciado de naves industriales
                </h2>
                <p className="text-lg text-stone-600 mb-6">
                  Especializados en el vaciado de naves industriales, almacenes y espacios logísticos en Mataró y comarca. Disponemos de maquinaria especializada y equipos de elevación para el manejo seguro de maquinaria pesada, equipos industriales y grandes volúmenes de material.
                </p>
                <p className="text-lg text-stone-600 mb-8">
                  Nuestro servicio incluye el desmontaje de instalaciones industriales complejas, sistemas de producción, líneas de montaje y equipos especializados. Trabajamos coordinados con técnicos especializados cuando es necesario para garantizar la seguridad del desmontaje.
                </p>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <i className="ri-check-line text-orange-600 text-sm"></i>
                    </div>
                    <span className="text-stone-700">Desmontaje de maquinaria industrial pesada</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <i className="ri-check-line text-orange-600 text-sm"></i>
                    </div>
                    <span className="text-stone-700">Retirada de instalaciones y equipos especializados</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <i className="ri-check-line text-orange-600 text-sm"></i>
                    </div>
                    <span className="text-stone-700">Gestión de materiales industriales y metales</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <i className="ri-check-line text-orange-600 text-sm"></i>
                    </div>
                    <span className="text-stone-700">Transporte especializado con vehículos industriales</span>
                  </div>
                </div>
                
                <a 
                  href="https://wa.me/34609936590" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-orange-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer inline-flex items-center space-x-2"
                >
                  <i className="ri-whatsapp-line"></i>
                  <span>Solicitar valoración</span>
                </a>
              </div>
              
              <div className="relative">
                <img 
                  src="https://readdy.ai/api/search-image?query=industrial%20warehouse%20clearing%20in%20Matar%C3%B3%2C%20heavy%20machinery%20removal%20service%2C%20professional%20industrial%20equipment%20dismantling%2C%20large%20scale%20clearing%20operation%2C%20specialized%20industrial%20vehicles%20and%20cranes%2C%20warehouse%20emptying%20process&width=600&height=700&seq=servicio-industrial-1&orientation=portrait"
                  alt="Vaciado de nave industrial en Mataró"
                  className="w-full h-[600px] object-cover rounded-3xl shadow-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Servicios Complementarios */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="w-12 h-0.5 bg-blue-300 mx-auto mb-8"></div>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-800 mb-8">
              Servicios complementarios
            </h2>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto">
              Completamos nuestros servicios de vaciado con soluciones adicionales para ofrecerte un servicio integral.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                <i className="ri-brush-3-line text-blue-600 text-2xl"></i>
              </div>
              <h3 className="text-2xl font-semibold text-stone-800 mb-4">Limpieza y desinfección</h3>
              <p className="text-stone-600 mb-6">
                Limpieza profunda posterior al vaciado con productos profesionales. Desinfección completa para dejar el espacio listo para su nuevo uso.
              </p>
              <ul className="space-y-2 text-stone-600 text-sm">
                <li>• Limpieza profunda de suelos y paredes</li>
                <li>• Desinfección con productos certificados</li>
                <li>• Eliminación de olores residuales</li>
                <li>• Acondicionamiento final del espacio</li>
              </ul>
            </div>
            
            <div className="bg-white rounded-3xl p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-6">
                <i className="ri-truck-line text-green-600 text-2xl"></i>
              </div>
              <h3 className="text-2xl font-semibold text-stone-800 mb-4">Gestión de mobiliario</h3>
              <p className="text-stone-600 mb-6">
                Retirada, transporte y gestión de todo tipo de mobiliario, maquinaria y enseres. Evaluamos cada pieza para su reutilización o reciclaje.
              </p>
              <ul className="space-y-2 text-stone-600 text-sm">
                <li>• Desmontaje profesional de mobiliario</li>
                <li>• Transporte seguro y asegurado</li>
                <li>• Clasificación para reutilización</li>
                <li>• Donación a entidades benéficas</li>
              </ul>
            </div>
            
            <div className="bg-white rounded-3xl p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-6">
                <i className="ri-recycle-line text-purple-600 text-2xl"></i>
              </div>
              <h3 className="text-2xl font-semibold text-stone-800 mb-4">Recogida y transporte</h3>
              <p className="text-stone-600 mb-6">
                Transporte profesional a puntos limpios y centros de reciclaje autorizados. Gestión responsable de todos los materiales retirados.
              </p>
              <ul className="space-y-2 text-stone-600 text-sm">
                <li>• Transporte a puntos limpios certificados</li>
                <li>• Separación selectiva de materiales</li>
                <li>• Certificados de gestión de residuos</li>
                <li>• Trazabilidad completa del proceso</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Proceso de Trabajo */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="w-12 h-0.5 bg-blue-300 mx-auto mb-8"></div>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-800 mb-8">
              Nuestro proceso de trabajo
            </h2>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto">
              Trabajamos de forma ordenada y profesional para garantizar los mejores resultados en cada proyecto de vaciado.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold text-stone-800 mb-4">Evaluación inicial</h3>
              <p className="text-stone-600">
                Visitamos el espacio para evaluar el volumen de trabajo, tipo de materiales y equipos necesarios.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold text-stone-800 mb-4">Presupuesto detallado</h3>
              <p className="text-stone-600">
                Elaboramos un presupuesto sin compromiso con todos los detalles del servicio y plazos de ejecución.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold text-stone-800 mb-4">Ejecución del trabajo</h3>
              <p className="text-stone-600">
                Realizamos el vaciado siguiendo todas las medidas de seguridad y con el máximo cuidado y profesionalidad.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-xl font-bold">
                4
              </div>
              <h3 className="text-xl font-semibold text-stone-800 mb-4">Entrega y certificación</h3>
              <p className="text-stone-600">
                Entregamos el espacio limpio y proporcionamos todos los certificados de gestión de residuos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-blue-600">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
            ¿Necesitas alguno de nuestros servicios?
          </h2>
          <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
            Contacta con nosotros para recibir un presupuesto personalizado sin compromiso. Estamos especializados en vaciado de locales en Mataró y toda la comarca.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://wa.me/34609936590" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-green-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-green-700 transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer flex items-center justify-center space-x-2"
            >
              <i className="ri-whatsapp-line text-xl"></i>
              <span>WhatsApp directo</span>
            </a>
            <a 
              href="/contacto"
              className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer"
            >
              Formulario de contacto
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
