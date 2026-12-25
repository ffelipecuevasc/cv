/*
 * Texto del caso `incierto` (E240-I03 y E240-I05): el Worker lo responde como una sola frase y la
 * interfaz lo muestra como título y cuerpo, también ante un corte de red o un plazo vencido, cuando
 * no llega respuesta. Módulo sin dependencias para que pueda entrar al paquete del navegador.
 */
export const UNCERTAIN = {
  es: {
    title: 'No pude confirmar tu reserva',
    body: 'Antes de intentar de nuevo, revisa tu correo: si te llegó la invitación, quedó agendada. Si no, escríbeme a contacto@felipecuevas.dev.',
  },
  en: {
    title: 'I could not confirm your booking',
    body: 'Before trying again, check your email: if you received the invitation, the meeting is booked. If not, email me at contacto@felipecuevas.dev.',
  },
} as const;
