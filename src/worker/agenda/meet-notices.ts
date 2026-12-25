/*
 * Avisos de una reserva creada sin enlace de Meet. Los responde el Worker (booking.ts) y la página
 * los usa además para reservar el alto del más largo antes de saber cuál llegará (E240-I05).
 */
export const MEET_NOTICES = {
  es: {
    meetPendiente: 'El enlace de Google Meet te llegará con la invitación.',
    meetFallo: 'La reunión quedó agendada. Te enviaré el enlace de Google Meet por correo.',
  },
  en: {
    meetPendiente: 'The Google Meet link will arrive with the invitation.',
    meetFallo: 'Your meeting is booked. I will email you the Google Meet link.',
  },
} as const;
