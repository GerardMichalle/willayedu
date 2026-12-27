export const LOGIN_URL = 'https://willay.app/login'

// Willay Academy: quien no tiene cuenta la crea y vuelve directo al curso; quien ya la tiene entra (si no hay sesión, Willay pide iniciarla y regresa)
export const ACADEMY_REGISTER_URL = 'https://willay.app/registro?volver=/academia/excel'
export const ACADEMY_COURSE_URL = 'https://willay.app/academia/excel'

export const EMAIL = 'willaysoporte@gmail.com'
export const EMAIL_URL = `mailto:${EMAIL}`
export const emailLink = (subject: string, body: string) =>
  `${EMAIL_URL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
/** Correo nuevo en Gmail: muchas PC no tienen programa de correo y ahí un enlace mailto no hace nada */
export const gmailLink = (subject: string, body: string) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
export const IS_PHONE = typeof navigator !== 'undefined' && /Android|iPhone|iPad/i.test(navigator.userAgent)

// Sin número por ahora. Al escribirlo aquí (51 y los 9 dígitos) WhatsApp vuelve a todos los botones y al chat;
// mientras tanto esos botones abren un correo con el mismo mensaje. No poner un número de relleno: es de alguien
export const WHATSAPP_NUMBER: string = ''
export const contactLink = (message: string) =>
  WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    : (IS_PHONE ? emailLink : gmailLink)('Consulta desde willayedu.com', message)
export const DEMO_URL = contactLink('Hola, quiero solicitar una demostración de Willay')

export const INSTAGRAM_URL = 'https://instagram.com/willayedu'
export const TIKTOK_URL = 'https://tiktok.com/@willayedu'
export const YOUTUBE_URL = 'https://www.youtube.com/@willayacademy'

export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.willay.app'

// Willay Editor. En desarrollo apunta al que corre en esta PC
export const EDITOR_URL = import.meta.env.DEV ? 'http://127.0.0.1:5300/' : 'https://editor.willayedu.com'

/** Menú de arriba: pocos y cortos. La lista completa está en el pie de página */
export const MENU_LINKS = [
  { label: 'Sistema', href: '#caracteristicas' },
  { label: 'Editor', href: '#editor' },
  { label: 'Academia', href: '#academy' },
  { label: 'Preguntas', href: '#faq' },
] as const

export const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Editor PDF', href: '#editor' },
  { label: 'Características', href: '#caracteristicas' },
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Academia', href: '#academy' },
  { label: 'Preguntas frecuentes', href: '#faq' },
] as const