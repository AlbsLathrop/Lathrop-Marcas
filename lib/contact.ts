// Contacto por WhatsApp: número y enlaces en un solo lugar.
// Cada botón tiene su propio ?text= para saber de qué botón vino el lead.
// Los textos de los botones que ya existían se conservan tal cual.

export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '56959356983';

export const WHATSAPP_MESSAGES = {
  // Textos que ya existían (no cambiar: identifican el origen del lead)
  navbar: 'Hola Alberto, quiero consultarte por el registro de mi marca.',
  hero: 'Hola Alberto, quiero registrar mi marca.',
  informeMarcario: 'Hola Alberto, quiero solicitar un informe marcario.',
  registro: 'Hola Alberto, quiero iniciar el registro de mi marca.',
  garantia: 'Hola Alberto, quiero empezar el proceso de registro.',
  vigilanciaAnual: 'Hola Alberto, quiero información sobre vigilancia anual.',
  faq: 'Hola Alberto, tengo una duda sobre el registro de mi marca.',
  cierre: 'Hola Alberto, quiero conversar sobre mi marca.',
  // Botones nuevos
  dolor: 'Hola Alberto, uso un nombre que todavía no registro. ¿Qué necesita mi marca?',
  markea: 'Hola Alberto, quiero que revises si hay marcas parecidas a la mía.',
  resultados: 'Hola Alberto, vi los casos en tu sitio y quiero revisar mi marca.',
  sobreMi: 'Hola Alberto, quiero que veas mi marca.',
  barraMovil: 'Hola Alberto, MARCA. Quiero saber qué necesita mi marca.',
  flotante: 'Hola Alberto, MARCA. Quiero proteger mi nombre.',
  heroMarkea: 'Hola Alberto, quiero saber si hay marcas parecidas a la mía.',
  footer: 'Hola Alberto, quiero consultarte por mi marca.',
} as const;

export type WhatsAppOrigin = keyof typeof WHATSAPP_MESSAGES;

export function whatsappLink(origin: WhatsAppOrigin): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGES[origin])}`;
}

// Otros canales (footer). El correo es el que ya figura en la política de privacidad.
export const CONTACT_EMAIL = 'alathrop@abogapymes.cl';
// Pendiente: URL del Instagram de Lathrop Marcas. Mientras esté vacío, el footer no muestra el enlace.
export const INSTAGRAM_URL = '';
