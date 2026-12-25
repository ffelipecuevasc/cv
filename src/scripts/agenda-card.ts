/*
 * Tarjeta de reserva de la cabecera (DESIGN.md 7.16; E240-I05, ADR-142). Muestra, en hora de Chile,
 * los primeros 4 horarios libres del día, con flechas de día que dan la vuelta. Sin disponibilidad
 * (cargando, sin horarios, apagada o error) queda en su estado estático. Las filas tienen alto
 * mínimo, así que pasar de un estado a otro no mueve nada.
 */
import {
  cardTime,
  dayNumber,
  fill,
  formatTime,
  monthLong,
  weekdayLong,
  wrap,
  type AgendaDay,
} from './agenda-logic';
import type { Lang } from '../i18n/lang';

const SLOTS = 4;

interface Options {
  lang: Lang;
  texts: { cardTitle: string; cardButton: string };
  /** Se llama al pulsar «Agendar a las …», antes de que el enlace baje a #agenda. */
  onPick: (fecha: string, iso: string) => void;
}

export interface BookingCard {
  /** Sin días, vuelve al estado estático. */
  render: (days: readonly AgendaDay[]) => void;
}

export function initBookingCard({ lang, texts, onPick }: Options): BookingCard | null {
  const card = document.querySelector<HTMLElement>('[data-booking-card]');
  if (!card) return null;
  const q = <T extends Element = HTMLElement>(selector: string) =>
    card.querySelector<T & HTMLElement>(selector)!;

  const title = q('[data-card-title]');
  const nav = q('[data-card-nav]');
  const date = q('[data-card-date]');
  const slotGroup = q('[data-card-slots]');
  const action = q<HTMLAnchorElement>('[data-card-action] a');
  const label = q('[data-card-label]');
  const fixed = [...card.querySelectorAll<HTMLElement>('[data-card-static]')];
  const fixedTitle = title.textContent;
  const fixedLabel = label.textContent;

  let days: readonly AgendaDay[] = [];
  let selectedDay: string | null = null;
  let selectedSlot: string | null = null;

  const setLive = (live: boolean) => {
    title.textContent = live ? texts.cardTitle : fixedTitle;
    for (const item of fixed) item.hidden = live;
    nav.hidden = !live;
    date.hidden = !live;
    slotGroup.hidden = !live;
  };

  const setLabel = () => {
    label.textContent = selectedSlot
      ? fill(texts.cardButton, {
          time: formatTime(Date.parse(selectedSlot), lang, 'America/Santiago'),
        })
      : fixedLabel;
  };

  function renderDay() {
    const day = days.find((item) => item.fecha === selectedDay);
    if (!day) return;
    q('[data-card-number]').textContent = dayNumber(day.fecha);
    q('[data-card-month]').textContent = monthLong(day.fecha, lang);
    q('[data-card-weekday]').textContent = weekdayLong(day.fecha, lang);

    const slots = day.horarios.slice(0, SLOTS);
    if (!selectedSlot || !slots.includes(selectedSlot)) selectedSlot = slots[0] ?? null;
    slotGroup.replaceChildren(
      ...slots.map((iso) => {
        const option = document.createElement('label');
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = 'card-slot';
        input.value = iso;
        input.checked = iso === selectedSlot;
        input.addEventListener('change', () => {
          selectedSlot = iso;
          setLabel();
        });
        const text = document.createElement('span');
        text.textContent = cardTime(Date.parse(iso));
        option.append(input, text);
        return option;
      }),
    );
    setLabel();
  }

  const step = (delta: number) => {
    const index = days.findIndex((item) => item.fecha === selectedDay);
    selectedDay = days[wrap(index + delta, days.length)]?.fecha ?? null;
    selectedSlot = null;
    renderDay();
  };
  q('[data-card-previous]').addEventListener('click', () => step(-1));
  q('[data-card-next]').addEventListener('click', () => step(1));
  action.addEventListener('click', () => {
    if (selectedDay && selectedSlot) onPick(selectedDay, selectedSlot);
  });

  return {
    render(next) {
      days = next;
      if (days.length === 0) {
        selectedDay = null;
        selectedSlot = null;
        setLive(false);
        setLabel();
        return;
      }
      if (!days.some((item) => item.fecha === selectedDay)) {
        selectedDay = days[0].fecha;
        selectedSlot = null;
      }
      renderDay();
      setLive(true);
      // La fecha se anuncia al cambiar de día, no al llenarse sola tras la carga.
      window.setTimeout(() => date.setAttribute('aria-live', 'polite'), 500);
    },
  };
}
