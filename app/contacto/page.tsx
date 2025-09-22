
'use client';

import Header from '../../components/Header';
import Footer from '../../components/Footer';
import WhatsAppButton from '../../components/WhatsAppButton';
import { useState } from 'react';

export default function ContactoPage() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    empresa: '',
    tipoServicio: '',
    ubicacion: '',
    mensaje: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('https://submit.readdy.ai/form/mata8-contacto', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams(formData as any).toString()
      });

      if (response.ok) {
        setSubmitMessage('¡Mensaje enviado correctamente! Te contactaremos pronto.');
        setFormData({
          nombre: '',
          email: '',
          telefono: '',
          empresa: '',
          tipoServicio: '',
          ubicacion: '',
          mensaje: ''
        });
      } else {
        setSubmitMessage('Error al enviar el mensaje. Por favor, inténtalo de nuevo.');
      }
    } catch (error) {
      setSubmitMessage('Error al enviar el mensaje. Por favor, inténtalo de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-stone-100 pt-20">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://readdy.ai/api/search-image?query=professional%20customer%20service%20office%20in%20Matar%C3%B3%20Barcelona%2C%20modern%20consultation%20room%20for%20commercial%20clearing%20services%2C%20friendly%20staff%20ready%20to%20help%20clients%2C%20contemporary%20office%20interior%20with%20communication%20equipment%2C%20welcoming%20business%20environment&width=1920&height=1080&seq=contacto-hero-1&orientation=landscape"
            alt="Contacto MATA8 en Mataró"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-blue-900/60"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <div className="w-16 h-0.5 bg-blue-300 mx-auto mb-8"></div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
            Contacto
          </h1>
          <p className="text-xl text-blue-100 leading-relaxed max-w-3xl mx-auto">
            Estamos aquí para ayudarte con el vaciado de tu local comercial,
            oficina o nave industrial en Mataró. Contacta con nosotros y te
            daremos un presupuesto personalizado sin compromiso.
          </p>
        </div>
      </section>

      {/* Información de Contacto */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Formulario de Contacto */}
            <div>
              <div className="w-12 h-0.5 bg-blue-300 mb-8"></div>
              <h2 className="text-4xl md:text-5xl font-bold text-stone-800 mb-8">
                Solicita tu presupuesto
              </h2>
              <p className="text-lg text-stone-600 mb-8">
                Completa el siguiente formulario con los detalles de tu proyecto y
                te contactaremos en menos de 24 horas con un presupuesto
                personalizado para el vaciado de tu local en Mataró.
              </p>

              <form
                onSubmit={handleSubmit}
                className="space-y-6"
                data-readdy-form
                id="mata8-contacto"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="nombre"
                      className="block text-sm font-semibold text-stone-700 mb-2"
                    >
                      Nombre completo *
                    </label>
                    <input
                      type="text"
                      id="nombre"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      placeholder="Tu nombre completo"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="telefono"
                      className="block text-sm font-semibold text-stone-700 mb-2"
                    >
                      Teléfono *
                    </label>
                    <input
                      type="tel"
                      id="telefono"
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      placeholder="Tu número de teléfono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-stone-700 mb-2"
                    >
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      placeholder="tu@email.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="empresa"
                      className="block text-sm font-semibold text-stone-700 mb-2"
                    >
                      Empresa
                    </label>
                    <input
                      type="text"
                      id="empresa"
                      name="empresa"
                      value={formData.empresa}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      placeholder="Nombre de tu empresa (opcional)"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="tipoServicio"
                      className="block text-sm font-semibold text-stone-700 mb-2"
                    >
                      Tipo de servicio *
                    </label>
                    <select
                      id="tipoServicio"
                      name="tipoServicio"
                      value={formData.tipoServicio}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm pr-8"
                    >
                      <option value="">Selecciona un servicio</option>
                      <option value="local-comercial">Vaciado de local comercial</option>
                      <option value="oficina">Vaciado de oficina</option>
                      <option value="nave-industrial">Vaciado de nave industrial</option>
                      <option value="limpieza-desinfeccion">Limpieza y desinfección</option>
                      <option value="gestion-mobiliario">Gestión de mobiliario</option>
                      <option value="otro">Otro servicio</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="ubicacion"
                      className="block text-sm font-semibold text-stone-700 mb-2"
                    >
                      Ubicación *
                    </label>
                    <input
                      type="text"
                      id="ubicacion"
                      name="ubicacion"
                      value={formData.ubicacion}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      placeholder="Mataró, Barcelona..."
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="mensaje"
                    className="block text-sm font-semibold text-stone-700 mb-2"
                  >
                    Detalles del proyecto *
                  </label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleChange}
                    required
                    rows={6}
                    maxLength={500}
                    className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm resize-none"
                    placeholder="Describe tu proyecto: tamaño del espacio, tipo de materiales a retirar, fecha aproximada, etc. (máximo 500 caracteres)"
                  />
                  <div className="text-right text-xs text-stone-500 mt-1">
                    {formData.mensaje.length}/500 caracteres
                  </div>
                </div>

                {submitMessage && (
                  <div
                    className={`p-4 rounded-lg ${
                      submitMessage.includes('Error')
                        ? 'bg-red-50 text-red-700'
                        : 'bg-green-50 text-green-700'
                    }`}
                  >
                    {submitMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting || formData.mensaje.length > 500}
                  className="w-full bg-blue-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Enviando...' : 'Solicitar presupuesto gratuito'}
                </button>
              </form>
            </div>

            {/* Información de Contacto */}
            <div>
              <div className="w-12 h-0.5 bg-green-300 mb-8"></div>
              <h2 className="text-4xl md:text-5xl font-bold text-stone-800 mb-8">
                Información de contacto
              </h2>
              <p className="text-lg text-stone-600 mb-8">
                Puedes contactar con nosotros de forma directa a través de cualquiera
                de estos medios. Estamos disponibles de lunes a viernes de 8:00 a
                18:00h.
              </p>

              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <i className="ri-whatsapp-line text-green-600 text-xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-stone-800 mb-2">
                      WhatsApp
                    </h3>
                    <p className="text-stone-600 mb-3">La forma más rápida de contactar con nosotros</p>
                    <a
                      href="https://wa.me/34609936590"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-600 hover:text-green-700 font-semibold"
                    >
                      609 93 65 90
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <i className="ri-phone-line text-blue-600 text-xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-stone-800 mb-2">Teléfono</h3>
                    <p className="text-stone-600 mb-3">Llámanos para consultas inmediatas</p>
                    <a href="tel:609936590" className="text-blue-600 hover:text-blue-700 font-semibold">
                      609 93 65 90
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <i className="ri-mail-line text-purple-600 text-xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-stone-800 mb-2">Email</h3>
                    <p className="text-stone-600 mb-3">Envíanos un correo con tu consulta</p>
                    <a
                      href="mailto:info@mata8.es"
                      className="text-purple-600 hover:text-purple-700 font-semibold"
                    >
                      info@mata8.es
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <i className="ri-map-pin-2-line text-orange-600 text-xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-stone-800 mb-2">
                      Zona de servicio
                    </h3>
                    <p className="text-stone-600 mb-3">Principales áreas donde prestamos servicio</p>
                    <p className="text-stone-700">
                      Mataró, Arenys de Mar, Premià de Mar, El Masnou, Vilassar de Mar,
                      Canet de Mar, Calella, Barcelona y comarca del Maresme
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-6 bg-blue-50 rounded-2xl">
                <h3 className="text-xl font-semibold text-stone-800 mb-4">
                  Horarios de atención
                </h3>
                <div className="space-y-2 text-stone-600">
                  <div className="flex justify-between">
                    <span>Lunes a viernes:</span>
                    <span className="font-semibold">8:00 - 18:00h</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sábados:</span>
                    <span className="font-semibold">9:00 - 14:00h</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Domingos:</span>
                    <span className="font-semibold">Cerrado</span>
                  </div>
                </div>
                <p className="text-sm text-stone-500 mt-4">
                  * Servicios de urgencia disponibles fuera del horario habitual
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mapa de Ubicación */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="w-12 h-0.5 bg-blue-300 mx-auto mb-8"></div>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-800 mb-8">
              Nuestra área de servicio
            </h2>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto">
              Prestamos nuestros servicios de vaciado de locales comerciales
              principalmente en Mataró y toda la comarca del Maresme.
            </p>
          </div>

          <div className="bg-white rounded-3xl overflow-hidden shadow-xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d47681.87749621186!2d2.4067!3d41.5339!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12a4959cab63cbdb%3A0x8020c0a06b085a!2s08301%20Matar%C3%B3%2C%20Barcelona!5e0!3m2!1ses!2ses!4v1709123456789!5m2!1ses!2ses"
              width="100%"
              height="500"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación MATA8 en Mataró"
            ></iframe>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-24 bg-blue-600">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
            ¿Prefieres contactar directamente?
          </h2>
          <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
            Si necesitas una respuesta inmediata o prefieres hablar directamente con
            nosotros, no dudes en llamarnos o enviarnos un WhatsApp.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/34609936590"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-green-700 transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer flex items-center justify-center space-x-2"
            >
              <i className="ri-whatsapp-line text-xl"></i>
              <span>WhatsApp: 609 93 65 90</span>
            </a>
            <a
              href="tel:609936590"
              className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer flex items-center justify-center space-x-2"
            >
              <i className="ri-phone-line text-xl"></i>
              <span>Llamar: 609 93 65 90</span>
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
