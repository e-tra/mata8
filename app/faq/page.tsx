
'use client';

import Header from '../../components/Header';
import Footer from '../../components/Footer';
import WhatsAppButton from '../../components/WhatsAppButton';
import { useState } from 'react';

export default function FAQPage() {
  const [openItem, setOpenItem] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenItem(openItem === index ? null : index);
  };

  const faqs = [
    {
      question: "¿Qué incluye el servicio de vaciado de locales comerciales en Mataró?",
      answer: "Nuestro servicio incluye la retirada completa de mobiliario, equipamiento, enseres, limpieza posterior y gestión certificada de residuos. También nos encargamos del desmontaje de instalaciones, transporte a puntos limpios y la entrega de certificados oficiales de gestión de residuos. El objetivo es dejar el local completamente vacío y limpio para su nuevo uso."
    },
    {
      question: "¿En qué zonas de Barcelona ofrecen sus servicios?",
      answer: "Prestamos nuestros servicios principalmente en Mataró y toda la comarca del Maresme, incluyendo poblaciones como Arenys de Mar, Premià de Mar, El Masnou, Vilassar de Mar, Canet de Mar y Calella. También atendemos solicitudes en Barcelona capital y otras poblaciones cercanas. Para zonas más alejadas, consultanos las condiciones especiales de desplazamiento."
    },
    {
      question: "¿Cuánto tiempo tarda el vaciado de un local comercial?",
      answer: "El tiempo necesario depende principalmente del tamaño del local y la cantidad de material a retirar. Un local pequeño (hasta 50m²) puede vaciarse en 1-2 días, mientras que espacios más grandes o naves industriales pueden requerir entre 3-7 días. Tras la evaluación inicial, proporcionamos un cronograma detallado con fechas exactas de inicio y finalización del trabajo."
    },
    {
      question: "¿Proporcionan certificados de la gestión de residuos?",
      answer: "Sí, emitimos certificados oficiales de gestión de residuos para todos los materiales retirados. Estos documentos incluyen la trazabilidad completa: qué materiales se han retirado, dónde se han llevado (punto limpio, centro de reciclaje, etc.) y su tratamiento final. Esta documentación es importante para cumplir con la normativa medioambiental y puede ser requerida por administraciones públicas."
    },
    {
      question: "¿Qué tipo de materiales pueden retirar?",
      answer: "Retiramos todo tipo de materiales: mobiliario comercial y de oficina, equipos informáticos, maquinaria, electrodomésticos, material de construcción, chatarra, papel y cartón, equipos de climatización, etc. No retiramos materiales peligrosos como amianto, productos químicos tóxicos o residuos sanitarios. Para estos casos especiales, podemos coordinar con empresas especializadas autorizadas."
    },
    {
      question: "¿Cómo calculan el precio del servicio?",
      answer: "El precio se calcula según varios factores: volumen de material a retirar, tipo de materiales, dificultad de acceso, necesidad de desmontaje especializado y distancia al punto de destino. Realizamos siempre una visita previa gratuita para evaluar el trabajo y ofrecer un presupuesto cerrado sin sorpresas. Nuestros precios son muy competitivos en el mercado de Mataró y comarca."
    },
    {
      question: "¿Están asegurados para realizar este tipo de trabajos?",
      answer: "Sí, contamos con todos los seguros necesarios: responsabilidad civil, seguro profesional y seguro de los trabajadores. También disponemos de todas las licencias y autorizaciones para el transporte y gestión de residuos. Nuestros trabajadores están formados en prevención de riesgos laborales y utilizamos siempre equipos de protección individual certificados."
    },
    {
      question: "¿Pueden trabajar en horarios especiales o fines de semana?",
      answer: "Sí, adaptamos nuestros horarios a las necesidades del cliente. Podemos trabajar en horarios nocturnos, fines de semana o festivos cuando sea necesario, especialmente en casos de locales comerciales que necesiten minimizar las molestias a otros comercios o vecinos. Para estos horarios especiales aplicamos un pequeño suplemento que se especifica claramente en el presupuesto."
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-stone-50 to-blue-50 pt-20">
        <div className="absolute inset-0 overflow-hidden">
          <img 
            src="https://readdy.ai/api/search-image?query=customer%20service%20consultation%20for%20commercial%20space%20clearing%20in%20Matar%C3%B3%2C%20professional%20advisor%20explaining%20FAQ%20about%20local%20clearing%20services%2C%20modern%20office%20consultation%20room%2C%20friendly%20customer%20support%2C%20informative%20discussion%20about%20waste%20management%20services&width=1920&height=1080&seq=faq-hero-1&orientation=landscape"
            alt="Preguntas frecuentes MATA8 Mataró"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-blue-900/60"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <div className="w-16 h-0.5 bg-blue-300 mx-auto mb-8"></div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
            Preguntas frecuentes
          </h1>
          <p className="text-xl text-blue-100 leading-relaxed max-w-3xl mx-auto">
            Resolvemos las dudas más habituales sobre nuestros servicios de vaciado de locales comerciales, oficinas y naves industriales en Mataró. Si no encuentras la respuesta que buscas, contáctanos directamente.
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="w-12 h-0.5 bg-blue-300 mx-auto mb-8"></div>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-800 mb-8">
              Dudas más frecuentes
            </h2>
            <p className="text-xl text-stone-600 max-w-2xl mx-auto">
              Encuentra respuestas a las preguntas más comunes sobre nuestros servicios de vaciado en Mataró.
            </p>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-stone-50 rounded-2xl overflow-hidden">
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-stone-100 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-stone-800 pr-4">
                    {faq.question}
                  </h3>
                  <div className="w-8 h-8 flex items-center justify-center flex-shrink-0">
                    <i className={`ri-${openItem === index ? 'subtract' : 'add'}-line text-blue-600 text-xl`}></i>
                  </div>
                </button>
                
                {openItem === index && (
                  <div className="px-8 pb-6">
                    <div className="border-t border-stone-200 pt-6">
                      <p className="text-stone-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contacto Directo Section */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="w-12 h-0.5 bg-blue-300 mx-auto mb-8"></div>
          <h2 className="text-4xl md:text-5xl font-bold text-stone-800 mb-8">
            ¿Tienes más dudas?
          </h2>
          <p className="text-xl text-stone-600 mb-12 max-w-2xl mx-auto">
            Si no has encontrado la respuesta que buscabas, no dudes en contactar con nosotros. Estaremos encantados de resolver todas tus dudas sobre nuestros servicios de vaciado en Mataró.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-2xl p-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-whatsapp-line text-green-600 text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-stone-800 mb-4">WhatsApp directo</h3>
              <p className="text-stone-600 mb-6">
                Respuesta inmediata por WhatsApp. La forma más rápida de resolver tus dudas.
              </p>
              <a 
                href="https://wa.me/34609936590" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-green-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-700 transition-all duration-300 whitespace-nowrap cursor-pointer inline-block"
              >
                Enviar WhatsApp
              </a>
            </div>
            
            <div className="bg-white rounded-2xl p-8">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-phone-line text-blue-600 text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-stone-800 mb-4">Llamada telefónica</h3>
              <p className="text-stone-600 mb-6">
                Habla directamente con nuestro equipo para resolver cualquier consulta específica.
              </p>
              <a 
                href="tel:609936590"
                className="bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-700 transition-all duration-300 whitespace-nowrap cursor-pointer inline-block"
              >
                Llamar ahora
              </a>
            </div>
            
            <div className="bg-white rounded-2xl p-8">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-mail-line text-purple-600 text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-stone-800 mb-4">Formulario de contacto</h3>
              <p className="text-stone-600 mb-6">
                Escríbenos con todos los detalles de tu consulta y te responderemos pronto.
              </p>
              <a 
                href="/contacto"
                className="bg-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-purple-700 transition-all duration-300 whitespace-nowrap cursor-pointer inline-block"
              >
                Ir a contacto
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-blue-600">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
            ¿Listo para solicitar tu presupuesto?
          </h2>
          <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
            Si ya tienes claro lo que necesitas, solicita tu presupuesto sin compromiso. Te respondemos en menos de 24 horas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://wa.me/34609936590" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-green-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-green-700 transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer flex items-center justify-center space-x-2"
            >
              <i className="ri-whatsapp-line text-xl"></i>
              <span>Presupuesto por WhatsApp</span>
            </a>
            <a 
              href="/contacto"
              className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer"
            >
              Formulario detallado
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
