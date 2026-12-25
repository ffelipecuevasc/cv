/*
 * Diccionario de textos de interfaz del armazón (E30-I02, ADR-001, ADR-017).
 * `en` debe tener exactamente las mismas claves que `es`: TypeScript lo exige con
 * `Dictionary` (astro check falla si falta o sobra una clave).
 * Etiquetas del menú: DESIGN.md 2.1. Textos en-US redactados por el agente; Felipe valida.
 */
import type { Lang } from './lang';

const es = {
  skipLink: 'Saltar al contenido',
  logo: {
    label: 'Felipe Cuevas, inicio',
  },
  nav: {
    label: 'Navegación principal',
    home: 'Inicio',
    education: 'Educación',
    experience: 'Experiencia',
    experienceSummary: 'Resumen',
    developer: 'Desarrollador',
    lecturer: 'Docente Universitario',
    instructor: 'Instructor REUF',
    talentoDigital: 'Talento Digital',
    community: 'Comunidad',
    forum: 'Foro',
    resources: 'Recursos',
    services: 'Servicios',
    servicesDevelopment: 'Desarrollo de Software',
    servicesAiConsulting: 'Asesoría de IA',
    servicesTraining: 'Capacitación',
    contact: 'Contacto',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
  },
  theme: {
    toDark: 'Activar tema oscuro',
    toLight: 'Activar tema claro',
  },
  language: {
    label: 'Idioma',
    // Nombre del enlace que lleva a ESTA versión de idioma; se lee de ui[idioma de destino]
    // y el enlace lleva lang y hreflang de destino (DESIGN.md 7.2).
    versionLink: 'Versión en español de esta página',
  },
  footer: {
    // Opción A de Felipe (E200-I04, ADR-112): dos oraciones, ancho máximo de 44 caracteres.
    tagline:
      'Ingeniero informático. Formo desarrolladores full stack en bootcamps y aulas universitarias, y construyo aplicaciones web con Java, Python e IA.',
    navTitle: 'Explorar',
    socialTitle: 'Redes',
    downloadCv: 'Descargar CV',
    // Nombre accesible y title del enlace de descarga (DESIGN.md 7.3: formato del archivo).
    downloadCvLabel: 'Descargar CV (PDF)',
    privacy: 'Política de privacidad',
    newTab: '(se abre en una pestaña nueva)',
    // Texto visible del enlace de correo del pie (E200-I04); el mailto: no cambia.
    email: 'Correo electrónico',
  },
  // Formulario de contacto (E140-I01, ADR-035 y ADR-083). Textos en-US por validar (ADR-017).
  contactForm: {
    name: 'Nombre completo',
    namePlaceholder: 'Ej.: Ana Rojas',
    email: 'Correo electrónico',
    emailPlaceholder: 'Ej.: ana@correo.cl',
    subject: 'Asunto',
    subjectPlaceholder: 'Ej.: Propuesta de trabajo',
    message: 'Mensaje',
    messagePlaceholder: 'Cuéntame tu propuesta o consulta…',
    // El checkbox se arma como: consentBefore + enlace (consentLink) + consentAfter.
    consentBefore: 'Leí y acepto la ',
    consentLink: 'política de privacidad',
    consentAfter: '.',
    required: '(obligatorio)',
    submit: 'Enviar mensaje',
    sending: 'Enviando tu mensaje…',
    errorSummary: 'Revisa los campos marcados para poder enviar tu mensaje.',
    errorName: 'Escribe tu nombre.',
    errorEmail: 'Escribe un correo válido, por ejemplo ana@correo.cl.',
    errorSubject: 'Escribe el asunto del mensaje.',
    errorMessage: 'Escribe tu mensaje.',
    errorConsent: 'Para enviar el mensaje debes aceptar la política de privacidad.',
    errorTurnstile:
      'Espera un momento a que termine la verificación de seguridad y vuelve a enviar.',
    errorTurnstileDown:
      'La verificación de seguridad no está disponible. Escríbeme a contacto@felipecuevas.dev mientras tanto.',
    errorSend:
      'No pude enviar tu mensaje. Inténtalo de nuevo en unos minutos o escríbeme a contacto@felipecuevas.dev.',
    noscript:
      'Este formulario necesita JavaScript para verificar que no eres un robot. Si prefieres no activarlo, escríbeme a contacto@felipecuevas.dev o por LinkedIn.',
  },
  // Agenda propia de las páginas de servicio (E240-I05, ADR-142). Los avisos de la reserva los
  // entrega el Worker ya traducidos; los de aquí que repiten uno suyo (teléfono, consentimiento,
  // límite y no disponible) sirven cuando no llega respuesta legible o al validar antes de enviar.
  agenda: {
    day: 'Día',
    time: 'Horario',
    week: 'Semana del {date}',
    localZone: 'Horarios en tu hora local ({zone})',
    chileZone: 'Horarios en hora de Chile',
    inSantiago: '{time} en Santiago',
    name: 'Nombre',
    phone: 'Teléfono',
    phoneHint: 'Con «+» y código de país: +56 9 1234 5678',
    email: 'Correo',
    company: 'Empresa',
    category: 'Categoría',
    subject: 'Asunto',
    note: 'Nota (opcional)',
    counter: '{n} de {max} caracteres',
    summary: 'Vas a agendar: {moment}',
    submit: 'Agendar reunión',
    loading: 'Cargando horarios…',
    slotCount: '{n} horarios libres el {day}',
    slotCountOne: '1 horario libre el {day}',
    sending: 'Reservando tu reunión…',
    errorRequired: 'Completa este campo.',
    errorLength: 'Máximo {n} caracteres.',
    errorEmail: 'Escribe un correo válido.',
    errorPhone: 'Escribe el teléfono con «+» y el código de país, por ejemplo +56 9 1234 5678.',
    errorSlot: 'Elige un día y un horario.',
    errorConsent: 'Para agendar debes aceptar la política de privacidad.',
    errorLimit: 'Hiciste demasiados intentos seguidos. Espera un minuto y vuelve a intentarlo.',
    errorUnavailable:
      'No puedo agendar en este momento. Inténtalo más tarde o escríbeme a contacto@felipecuevas.dev.',
    empty: 'No quedan horarios libres en las próximas semanas.',
    loadError: 'No pude cargar los horarios.',
    retry: 'Reintentar',
    off: 'La agenda no está disponible. Escríbeme o usa la página de contacto.',
    offline: 'No tienes conexión. Tu reserva no se envió.',
    booked: 'Reunión agendada',
    joinMeet: 'Entrar a Google Meet',
    invitation: 'Google envía la invitación a {email}. Si no la ves, revisa el spam.',
    reschedule: 'Si necesito mover la reunión, te escribiré a ese correo.',
    cardTitle: 'Próximo horario libre',
    cardButton: 'Agendar a las {time}',
    previousDay: 'Día anterior',
    nextDay: 'Día siguiente',
  },
  // Casilla de consentimiento de la agenda (E240-I04, ADR-141); se arma como la de Contacto.
  bookingForm: {
    consentBefore: 'Leí y acepto la ',
    consentLink: 'política de privacidad',
    consentAfter: ', que explica cómo se usan mis datos para agendar la reunión.',
  },
  // Página de agradecimiento (E150-I01, ADR-086). Textos en-US por validar (ADR-017).
  thankYou: {
    metaTitle: 'Mensaje enviado | Felipe Cuevas',
    metaDescription:
      'Tu mensaje fue enviado correctamente. Te responderé a la brevedad al correo que indicaste.',
    ogImageAlt:
      'Felipe Cuevas, ingeniero informático, con las insignias de sus certificaciones de Oracle, AWS, Python Institute y Anthropic',
    kicker: 'Contacto',
    title: '¡Mensaje enviado!',
    lead: 'Gracias por contactarme. Recibí tu mensaje correctamente y me comprometo a responderte a la brevedad posible (usualmente dentro de 24-48 horas).',
    home: 'Volver al inicio',
    another: 'Enviar otro mensaje',
  },
  // 404 por idioma (E160-I01, ADR-088). Textos de main:404.html; en-US por validar (ADR-017).
  notFound: {
    metaTitle: 'Página no encontrada | Felipe Cuevas',
    metaDescription:
      'La página que buscas no existe o fue movida. Vuelve al inicio del sitio de Felipe Cuevas.',
    ogImageAlt:
      'Felipe Cuevas, ingeniero informático, con las insignias de sus certificaciones de Oracle, AWS, Python Institute y Anthropic',
    kicker: 'Error 404',
    title: 'Página no encontrada',
    lead: 'La página que buscas no existe o fue movida. Revisa que la dirección esté bien escrita, o vuelve al inicio.',
    home: 'Volver al inicio',
    contact: 'Contactar',
  },
  backToTop: 'Volver arriba',
};

type Dictionary = {
  [K in keyof typeof es]: (typeof es)[K] extends string
    ? string
    : { [P in keyof (typeof es)[K]]: string };
};

const en: Dictionary = {
  skipLink: 'Skip to content',
  logo: {
    label: 'Felipe Cuevas, home',
  },
  nav: {
    label: 'Main navigation',
    home: 'Home',
    education: 'Education',
    experience: 'Experience',
    experienceSummary: 'Overview',
    developer: 'Developer',
    lecturer: 'University Lecturer',
    instructor: 'REUF Instructor',
    talentoDigital: 'Talento Digital',
    community: 'Community',
    forum: 'Forum',
    resources: 'Resources',
    services: 'Services',
    servicesDevelopment: 'Software Development',
    servicesAiConsulting: 'AI Consulting',
    servicesTraining: 'Training',
    contact: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  theme: {
    toDark: 'Switch to dark theme',
    toLight: 'Switch to light theme',
  },
  language: {
    label: 'Language',
    versionLink: 'English version of this page',
  },
  footer: {
    tagline:
      'Computer engineer. I train full stack developers in bootcamps and university classrooms, and build web applications with Java, Python and AI.',
    navTitle: 'Explore',
    socialTitle: 'Social',
    downloadCv: 'Download CV',
    // El CV solo existe en español (ADR-017).
    downloadCvLabel: 'Download CV (PDF, Spanish)',
    privacy: 'Privacy policy',
    newTab: '(opens in a new tab)',
    email: 'Email',
  },
  contactForm: {
    name: 'Full name',
    namePlaceholder: 'E.g. Jane Doe',
    email: 'Email',
    emailPlaceholder: 'E.g. jane@example.com',
    subject: 'Subject',
    subjectPlaceholder: 'E.g. Job offer',
    message: 'Message',
    messagePlaceholder: 'Tell me about your proposal or question…',
    consentBefore: 'I have read and accept the ',
    consentLink: 'privacy policy',
    consentAfter: '.',
    required: '(required)',
    submit: 'Send message',
    sending: 'Sending your message…',
    errorSummary: 'Please check the highlighted fields to send your message.',
    errorName: 'Enter your name.',
    errorEmail: 'Enter a valid email address, for example jane@example.com.',
    errorSubject: 'Enter a subject for your message.',
    errorMessage: 'Enter your message.',
    errorConsent: 'You must accept the privacy policy to send your message.',
    errorTurnstile: 'Please wait for the security check to finish, then send again.',
    errorTurnstileDown:
      'The security check is not available. Please email me at contacto@felipecuevas.dev in the meantime.',
    errorSend:
      'Your message could not be sent. Please try again in a few minutes or email me at contacto@felipecuevas.dev.',
    noscript:
      'This form needs JavaScript to check that you are not a robot. If you prefer not to enable it, email me at contacto@felipecuevas.dev or reach me on LinkedIn.',
  },
  agenda: {
    day: 'Day',
    time: 'Time',
    week: 'Week of {date}',
    localZone: 'Times in your local time ({zone})',
    chileZone: 'Times in Chile time',
    inSantiago: '{time} in Santiago',
    name: 'Name',
    phone: 'Phone',
    phoneHint: 'With “+” and country code: +1 415 555 0100',
    email: 'Email',
    company: 'Company',
    category: 'Category',
    subject: 'Subject',
    note: 'Note (optional)',
    counter: '{n} of {max} characters',
    summary: 'You are booking: {moment}',
    submit: 'Book meeting',
    loading: 'Loading times…',
    slotCount: '{n} times available on {day}',
    slotCountOne: '1 time available on {day}',
    sending: 'Booking your meeting…',
    errorRequired: 'Fill in this field.',
    errorLength: '{n} characters maximum.',
    errorEmail: 'Enter a valid email address.',
    errorPhone:
      'Enter the phone number with “+” and the country code, for example +1 415 555 0100.',
    errorSlot: 'Choose a day and a time.',
    errorConsent: 'You must accept the privacy policy to book a meeting.',
    errorLimit: 'Too many attempts in a row. Wait a minute and try again.',
    errorUnavailable:
      'I cannot book the meeting right now. Try again later or email me at contacto@felipecuevas.dev.',
    empty: 'There are no free times in the coming weeks.',
    loadError: 'I could not load the times.',
    retry: 'Try again',
    off: 'Scheduling is not available. Email me or use the contact page.',
    offline: 'You are offline. Your booking was not sent.',
    booked: 'Meeting booked',
    joinMeet: 'Join Google Meet',
    invitation:
      'Google sends the invitation to {email}. If you don’t see it, check your spam folder.',
    reschedule: 'If I need to reschedule, I will email you at that address.',
    cardTitle: 'Next available time',
    cardButton: 'Book at {time}',
    previousDay: 'Previous day',
    nextDay: 'Next day',
  },
  bookingForm: {
    consentBefore: 'I have read and accept the ',
    consentLink: 'privacy policy',
    consentAfter: ', which explains how my data is used to book the meeting.',
  },
  thankYou: {
    metaTitle: 'Message sent | Felipe Cuevas',
    metaDescription:
      'Your message was sent successfully. I will reply as soon as possible to the email address you provided.',
    ogImageAlt:
      'Felipe Cuevas, computer engineer, with the badges of the Oracle, AWS, Python Institute and Anthropic certifications',
    kicker: 'Contact',
    title: 'Message sent!',
    lead: 'Thank you for reaching out. I received your message and I will get back to you as soon as possible (usually within 24-48 hours).',
    home: 'Back to home',
    another: 'Send another message',
  },
  notFound: {
    metaTitle: 'Page not found | Felipe Cuevas',
    metaDescription:
      'The page you are looking for does not exist or has been moved. Go back to the home page of the Felipe Cuevas website.',
    ogImageAlt:
      'Felipe Cuevas, computer engineer, with the badges of the Oracle, AWS, Python Institute and Anthropic certifications',
    kicker: 'Error 404',
    title: 'Page not found',
    lead: 'The page you are looking for does not exist or has been moved. Check that the address is spelled correctly, or go back to the home page.',
    home: 'Back to home',
    contact: 'Contact',
  },
  backToTop: 'Back to top',
};

export const ui: Record<Lang, Dictionary> = { es, en };

/** Textos de interfaz de un idioma. */
export const useTranslations = (lang: Lang): Dictionary => ui[lang];
