
'use client';

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/34609936590"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
      aria-label="Contactar por WhatsApp"
    >
      <div className="w-6 h-6 flex items-center justify-center">
        <i className="ri-whatsapp-fill text-white text-2xl"></i>
      </div>
    </a>
  );
}
