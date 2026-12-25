/*
 * Agenda de las páginas de servicio (E240-I05, ADR-142). Sin dependencias, sin almacenamiento en el
 * navegador y sin terceros salvo Turnstile.
 * - La disponibilidad se pide una sola vez por carga, después de `load` y en tiempo libre, para no
 *   competir con el LCP. Solo se vuelve a pedir con «Reintentar» o si el servidor responde
 *   `horario` (la página quedó abierta y el tramo reservable cambió).
 * - Turnstile se descarga al primer foco en los datos del formulario o al enviar (ADR-083), con la
 *   acción `agenda`, y se pide un token nuevo después de cada intento.
 * - Sin certeza de que la reserva se creó (`incierto`, corte de red, plazo vencido o respuesta
 *   ilegible) no se invita a reintentar.
 */
import {
  describeInvitation,
  describeMoment,
  describeSlot,
  dayNumber,
  fill,
  groupByWeek,
  longDay,
  matchesChile,
  monthDay,
  readAvailability,
  readBooking,
  removeSlot,
  weekdayShort,
  type AgendaDay,
  type Availability,
  type Meeting,
} from './agenda-logic';
import { initBookingCard } from './agenda-card';
import { initTurnstile } from './turnstile';
import {
  BOOKING_LIMITS,
  cleanText,
  fieldError,
  type BookingField,
} from '../worker/agenda/validation';
import type { Lang } from '../i18n/lang';
import type { useTranslations } from '../i18n/ui';

type Texts = ReturnType<typeof useTranslations>['agenda'] & {
  turnstileWait: string;
  turnstileDown: string;
  uncertainBody: string;
};
type State = { status: 'loading' } | Availability;
type Control = HTMLInputElement | HTMLTextAreaElement;

/** El Worker puede tardar varias llamadas a Google; pasado este plazo el resultado es incierto. */
const BOOKING_TIMEOUT_MS = 45_000;

/** JSON de la respuesta; sin respuesta, `status` 0. Nunca lanza. */
async function request(url: string, init: RequestInit = {}) {
  const control = new AbortController();
  const timer = window.setTimeout(() => control.abort(), BOOKING_TIMEOUT_MS);
  let status = 0;
  let body: unknown = null;
  try {
    const response = await fetch(url, { ...init, signal: control.signal });
    status = response.status;
    body = await response.json();
  } catch {
    // Corte, plazo vencido o cuerpo que no es JSON: lo decide quien lee `status` y `body`.
  }
  window.clearTimeout(timer);
  return { status, body };
}

const element = <K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className = '',
  text = '',
): HTMLElementTagNameMap[K] => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};

/** Opción de un grupo de radios: el control nativo cubre su recuadro. */
function choice(name: string, value: string, checked: boolean) {
  const label = element('label', 'choice');
  const input = element('input');
  input.type = 'radio';
  input.name = name;
  input.value = value;
  input.checked = checked;
  const box = element('span', 'box');
  label.append(input, box);
  return { label, input, box };
}

export function initAgenda(): void {
  const section = document.querySelector<HTMLElement>('[data-agenda]');
  if (!section) return;
  const q = <T extends Element = HTMLElement>(selector: string) =>
    section.querySelector<T & HTMLElement>(selector)!;

  const lang = (section.dataset.lang === 'en' ? 'en' : 'es') as Lang;
  const category = section.dataset.category ?? '';
  const texts = JSON.parse(section.dataset.texts ?? '{}') as Texts;
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  const app = q('[data-agenda-app]');
  const intro = q('[data-agenda-intro]');
  const form = q<HTMLFormElement>('[data-agenda-form]');
  const dayList = q('[data-day-list]');
  const slotList = q('[data-slot-list]');
  const zoneNote = q('[data-zone]');
  const times = q('[data-times]');
  const slotError = q('[data-slot-error]');
  const summary = q('[data-summary]');
  const message = q('[data-message]');
  const announce = q('[data-announce]');
  const button = q<HTMLButtonElement>('[data-submit] button');
  const consent = q<HTMLInputElement>('#agenda-consent');
  form.noValidate = true;

  let state: State = { status: 'loading' };
  let days: AgendaDay[] = [];
  let selectedDay: string | null = null;
  let selectedSlot: string | null = null;
  let sending = false;
  /** Con la reserva hecha, incierta o la agenda apagada, la disponibilidad ya no redibuja. */
  let closed = false;

  const say = (text: string) => {
    announce.textContent = '';
    window.requestAnimationFrame(() => {
      announce.textContent = text;
    });
  };
  /** Aviso a la vista junto al botón, anunciado y asociado a él. */
  const show = (text: string) => {
    message.textContent = text;
    if (text) {
      button.setAttribute('aria-describedby', message.id);
      say(text);
    } else {
      button.removeAttribute('aria-describedby');
      announce.textContent = '';
    }
  };

  const turnstile = initTurnstile(q('[data-fields]'), () => show(texts.turnstileDown), {
    action: 'agenda',
  });

  const panels = [...section.querySelectorAll<HTMLElement>('[data-panel]')];
  const showPanel = (name: string | null) => {
    form.hidden = name !== null;
    for (const panel of panels) panel.hidden = panel.dataset.panel !== name;
    // Enviando, hecha o incierta: la tarjeta compacta reemplaza al panel del formulario.
    app.classList.toggle('is-compact', name === 'result');
  };
  const focusPanel = (name: string) =>
    q<HTMLElement>(`[data-panel="${name}"] [tabindex="-1"]`).focus();
  const result = q('[data-panel="result"]');
  const states = [...result.querySelectorAll<HTMLElement>('[data-state]')];
  /**
   * Muestra la tarjeta en ese estado, bajo la barra y con el foco en su título (así se anuncia). El
   * desplazamiento es suave solo sin movimiento reducido: lo decide `scroll-behavior` (global.css).
   */
  const reveal = (name: 'sending' | 'booked' | 'uncertain') => {
    intro.hidden = true;
    for (const state of states) state.classList.toggle('is-active', state.dataset.state === name);
    showPanel('result');
    result
      .querySelector<HTMLElement>(`[data-state="${name}"] [tabindex="-1"]`)!
      .focus({ preventScroll: true });
    result.scrollIntoView({ block: 'start' });
  };
  /** La reserva no se hizo: vuelve el formulario, con lo escrito. */
  const backToForm = () => {
    intro.hidden = false;
    showPanel(null);
  };

  const currentDay = () => days.find((day) => day.fecha === selectedDay);

  const renderSummary = () => {
    summary.textContent = selectedSlot
      ? fill(texts.summary, {
          moment: describeMoment(selectedSlot, lang, zone, texts.inSantiago),
        })
      : '';
  };

  /** Sobre los horarios: falta elegir uno, o el elegido ya no sirve (mensaje del servidor). */
  const setSlotError = (visible: boolean, text: string = texts.errorSlot) => {
    slotError.querySelector('span')!.textContent = text;
    slotError.hidden = !visible;
    if (visible) times.setAttribute('aria-describedby', slotError.id);
    else times.removeAttribute('aria-describedby');
  };

  const dayCount = () => {
    const day = currentDay();
    if (!day) return '';
    const template = day.horarios.length === 1 ? texts.slotCountOne : texts.slotCount;
    return fill(template, { n: day.horarios.length, day: longDay(day.fecha, lang) });
  };

  function renderSlots() {
    const day = currentDay();
    const slots = day?.horarios ?? [];
    zoneNote.textContent = matchesChile(slots, zone)
      ? texts.chileZone
      : fill(texts.localZone, { zone });
    slotList.replaceChildren(
      ...slots.map((iso) => {
        const { label, input, box } = choice('horario', iso, iso === selectedSlot);
        const text = describeSlot(iso, lang, zone);
        box.append(element('span', 'time', text.time));
        if (text.date) box.append(element('span', 'extra', text.date));
        if (text.santiago) {
          box.append(element('span', 'extra', fill(texts.inSantiago, { time: text.santiago })));
        }
        input.addEventListener('change', () => {
          selectedSlot = iso;
          setSlotError(false);
          renderSummary();
        });
        return label;
      }),
    );
  }

  function renderDays() {
    dayList.replaceChildren(
      ...groupByWeek(days).map((week) => {
        const group = element('div', 'week');
        group.setAttribute('role', 'group');
        const title = element(
          'p',
          'week-label',
          fill(texts.week, { date: monthDay(week.monday, lang) }),
        );
        title.id = `agenda-week-${week.monday}`;
        group.setAttribute('aria-labelledby', title.id);
        const row = element('div', 'week-days');
        for (const { day, column } of week.days) {
          const { label, input, box } = choice('dia', day.fecha, day.fecha === selectedDay);
          label.style.gridColumn = String(column);
          input.setAttribute('aria-label', longDay(day.fecha, lang));
          box.textContent = `${weekdayShort(day.fecha, lang)} ${dayNumber(day.fecha)}`;
          input.addEventListener('change', () => {
            selectedDay = day.fecha;
            selectedSlot = null;
            renderSlots();
            renderSummary();
            say(dayCount());
          });
          row.append(label);
        }
        group.append(title, row);
        return group;
      }),
    );
  }

  /** Conserva la elección mientras exista; si no, parte en el primer día y sin horario. */
  function renderAvailability() {
    if (!currentDay()) selectedDay = days[0]?.fecha ?? null;
    const slot = selectedSlot;
    if (!slot || !currentDay()?.horarios.includes(slot)) selectedSlot = null;
    renderDays();
    renderSlots();
    renderSummary();
  }

  /** «Agendar a las …» de la tarjeta: deja día y horario elegidos y les pone el foco. */
  const card = initBookingCard({
    lang,
    texts,
    onPick: (fecha, iso) => {
      if (closed || sending || state.status !== 'ready') return;
      selectedDay = fecha;
      selectedSlot = iso;
      renderAvailability();
      setSlotError(false);
      // Después de que el enlace salte a #agenda: se centra el horario para que el foco se vea.
      window.setTimeout(() => {
        const radio = slotList.querySelector<HTMLInputElement>('input:checked');
        radio?.focus({ preventScroll: true });
        radio?.scrollIntoView({ block: 'center' });
      });
    },
  });

  function setState(next: State) {
    state = next;
    days = next.status === 'ready' ? next.days : [];
    // Mientras vuelve a cargar, la tarjeta conserva lo que mostraba.
    if (next.status !== 'loading') card?.render(days);
    if (closed) return;
    intro.hidden = next.status === 'off' || next.status === 'empty';
    switch (next.status) {
      case 'loading':
        say(texts.loading);
        return;
      case 'ready':
        showPanel(null);
        renderAvailability();
        say(dayCount());
        return;
      case 'empty':
        showPanel('empty');
        say(texts.empty);
        return;
      case 'off':
        showPanel('off');
        say(texts.off);
        return;
      case 'error':
        q('[data-error-text]').textContent = next.message ?? texts.loadError;
        showPanel('error');
        say(next.message ?? texts.loadError);
    }
  }

  async function load() {
    setState({ status: 'loading' });
    const { status, body } = await request(
      `/api/agenda/disponibilidad?categoria=${encodeURIComponent(category)}&idioma=${lang}`,
    );
    setState(readAvailability(status, body));
  }

  const focusSlots = () => {
    const radio =
      slotList.querySelector<HTMLInputElement>('input:checked') ??
      slotList.querySelector<HTMLInputElement>('input');
    radio?.focus();
  };

  q('[data-retry] button').addEventListener('click', async () => {
    showPanel(null);
    await load();
    if (state.status === 'ready') {
      dayList.querySelector<HTMLInputElement>('input:checked')?.focus();
    } else if (state.status === 'error') {
      q<HTMLButtonElement>('[data-retry] button').focus();
    }
  });

  // --- Campos ---

  const controls = [...form.querySelectorAll<Control>('input[name], textarea[name]')].filter(
    (control) => control.type !== 'hidden' && !['dia', 'horario'].includes(control.name),
  );
  const describedBy = new Map(
    controls.map((control) => [control, control.getAttribute('aria-describedby') ?? '']),
  );

  const errorFor = (control: Control): string | null => {
    if (control === consent) return consent.checked ? null : texts.errorConsent;
    const field = control.name as BookingField;
    const value = cleanText(control.value, field === 'nota');
    switch (fieldError(field, value)) {
      case 'faltan':
        return texts.errorRequired;
      case 'largo':
        return fill(texts.errorLength, { n: BOOKING_LIMITS[field] });
      case 'correo':
        return texts.errorEmail;
      case 'telefono':
        return texts.errorPhone;
      default:
        return null;
    }
  };

  const setError = (control: Control, text: string | null) => {
    const error = q(`[data-error-for="${control.id}"]`);
    error.hidden = !text;
    if (text) error.querySelector('span')!.textContent = text;
    const ids = [describedBy.get(control), text ? error.id : ''].filter(Boolean).join(' ');
    if (ids) control.setAttribute('aria-describedby', ids);
    else control.removeAttribute('aria-describedby');
    if (text) control.setAttribute('aria-invalid', 'true');
    else control.removeAttribute('aria-invalid');
  };

  // Un error se retira en cuanto el campo queda bien; no se muestran errores al escribir.
  for (const control of controls) {
    const counter = section.querySelector<HTMLElement>(`[data-count-for="${control.id}"]`);
    const update = () => {
      if (counter) {
        counter.textContent = fill(texts.counter, {
          n: control.value.length,
          max: BOOKING_LIMITS[control.name as BookingField],
        });
      }
      if (control.getAttribute('aria-invalid') === 'true' && !errorFor(control)) {
        setError(control, null);
      }
    };
    control.addEventListener(control === consent ? 'change' : 'input', update);
    // El navegador puede rellenar campos al volver atrás: el contador parte de lo que hay.
    if (counter) update();
  }

  // --- Envío ---

  const setBusy = (busy: boolean) => {
    if (busy) button.setAttribute('aria-busy', 'true');
    else button.removeAttribute('aria-busy');
  };

  /** Fecha, hora y correo de la confirmación: se conocen al enviar y fijan el alto de la tarjeta. */
  function fillInvitation(inicio: string) {
    q('[data-booked-when]').textContent = describeMoment(inicio, lang, zone, texts.inSantiago);
    const invitation = describeInvitation(inicio, lang, zone, texts.inSantiago);
    q('[data-booked-number]').textContent = invitation.number;
    q('[data-booked-month]').textContent = invitation.month;
    q('[data-booked-weekday]').textContent = invitation.weekday;
    q('[data-booked-time]').textContent = invitation.time;
    const santiago = q('[data-booked-santiago]');
    santiago.hidden = !invitation.santiago;
    santiago.textContent = invitation.santiago ?? '';
    q('[data-booked-invitation]').textContent = fill(texts.invitation, {
      email: q<HTMLInputElement>('#agenda-email').value.trim(),
    });
  }

  function showBooked(meeting: Meeting) {
    closed = true;
    card?.render(removeSlot(days, meeting.inicio));
    fillInvitation(meeting.inicio);
    q('[data-booked-meet]').classList.toggle('is-active', Boolean(meeting.meet));
    if (meeting.meet) q<HTMLAnchorElement>('[data-booked-meet] a').href = meeting.meet;
    const notice = q('[data-booked-notice]');
    notice.classList.toggle('is-active', Boolean(meeting.aviso));
    notice.textContent = meeting.aviso ?? '';
    reveal('booked');
  }

  async function handle(status: number, body: unknown, slot: string) {
    const outcome = readBooking(status, body);
    if (outcome.kind !== 'booked' && outcome.kind !== 'uncertain') backToForm();
    switch (outcome.kind) {
      case 'booked':
        show('');
        showBooked(outcome.meeting);
        return;
      case 'uncertain':
        closed = true;
        show('');
        // El título ya lo dice: el cuerpo es el resto del texto `incierto` del servidor.
        reveal('uncertain');
        return;
      case 'taken': {
        selectedSlot = null;
        const rest = removeSlot(days, slot);
        setState(rest.length > 0 ? { status: 'ready', days: rest } : { status: 'empty' });
        show('');
        if (rest.length === 0) return focusPanel('empty');
        // El mensaje va junto a los horarios, donde queda el foco.
        if (outcome.message) {
          setSlotError(true, outcome.message);
          say(outcome.message);
        }
        focusSlots();
        return;
      }
      case 'stale':
        selectedSlot = null;
        await load();
        show('');
        if (outcome.message) {
          setSlotError(true, outcome.message);
          say(outcome.message);
        }
        focusSlots();
        return;
      case 'field': {
        show('');
        const id = {
          correo: 'agenda-email',
          telefono: 'agenda-phone',
          consentimiento: 'agenda-consent',
        }[outcome.field];
        const control = q<HTMLInputElement>(`#${id}`);
        const fallback = {
          correo: texts.errorEmail,
          telefono: texts.errorPhone,
          consentimiento: texts.errorConsent,
        }[outcome.field];
        setError(control, outcome.message ?? fallback);
        control.focus();
        return;
      }
      case 'off':
        closed = true;
        intro.hidden = true;
        show('');
        showPanel('off');
        focusPanel('off');
        return;
      case 'message':
        show(
          outcome.message ??
            (outcome.fallback === 'limit' ? texts.errorLimit : texts.errorUnavailable),
        );
        // Centrado: el mensaje va bajo el botón y tiene que verse.
        button.focus({ preventScroll: true });
        button.scrollIntoView({ block: 'center' });
    }
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending) return;

    const invalid = controls.filter((control) => errorFor(control));
    for (const control of controls) setError(control, errorFor(control));
    setSlotError(!selectedSlot);
    if (!selectedSlot || invalid.length > 0) {
      show('');
      if (selectedSlot) invalid[0]?.focus();
      else focusSlots();
      return;
    }
    if (!navigator.onLine) {
      show(texts.offline);
      return;
    }

    const slot = selectedSlot;
    const data = new FormData(form);
    const payload = {
      nombre: data.get('nombre'),
      telefono: data.get('telefono'),
      correo: data.get('correo'),
      empresa: data.get('empresa'),
      categoria: category,
      asunto: data.get('asunto'),
      nota: data.get('nota'),
      inicio: slot,
      consentimiento: consent.checked,
      versionPolitica: data.get('versionPolitica'),
      idioma: lang,
    };

    // Desde aquí un segundo clic no hace nada, también mientras se descarga Turnstile.
    sending = true;
    setBusy(true);
    // El aviso bajo el botón solo si Turnstile tarda: la tarjeta «Reservando…» se anuncia sola.
    const waiting = window.setTimeout(() => show(texts.sending), 300);
    await turnstile.start();
    window.clearTimeout(waiting);
    const token = turnstile.token();
    if (!token) {
      sending = false;
      setBusy(false);
      show(texts.turnstileWait);
      return;
    }

    // Con token: la tarjeta toma el alto de la confirmación antes de enviar, dentro de los 500 ms
    // del clic, así que ese cambio no cuenta como salto de diseño.
    show('');
    fillInvitation(slot);
    reveal('sending');

    const { status, body } = await request('/api/agenda/reservar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, turnstileToken: token }),
    });
    await handle(status, body, slot);
    // El token sirve una sola vez, también cuando la respuesta es un rechazo.
    turnstile.reset();
    setBusy(false);
    sending = false;
  });

  const start = () => {
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(() => void load(), { timeout: 2000 });
    } else {
      setTimeout(() => void load(), 200);
    }
  };
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
}
