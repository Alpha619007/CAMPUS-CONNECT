import React from 'react';
import { Calendar, dateFnsLocalizer, Views } from 'react-big-calendar';
import { format, parse, startOfWeek, getDay } from 'date-fns';
import { enUS } from 'date-fns/locale';
import { Event } from '../types';
import { useNavigate } from 'react-router-dom';
import 'react-big-calendar/lib/css/react-big-calendar.css';

const locales = {
  'en-US': enUS,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

interface EventCalendarProps {
  events: Event[];
}

export default function EventCalendar({ events }: EventCalendarProps) {
  const navigate = useNavigate();

  const calendarEvents = events.map(event => ({
    id: event.id,
    title: event.title,
    start: new Date(`${event.date}T${event.time}`),
    end: new Date(new Date(`${event.date}T${event.time}`).getTime() + 2 * 60 * 60 * 1000), // Default 2 hours
    resource: event,
  }));

  const handleSelectEvent = (event: any) => {
    navigate(`/events/${event.id}`);
  };

  return (
    <div className="h-[700px] w-full p-4 sm:p-8 bg-white rounded-[2.5rem]">
      <Calendar
        localizer={localizer}
        events={calendarEvents}
        startAccessor="start"
        endAccessor="end"
        style={{ height: '100%' }}
        onSelectEvent={handleSelectEvent}
        views={[Views.MONTH, Views.WEEK, Views.DAY, Views.AGENDA]}
        defaultView={Views.MONTH}
        eventPropGetter={() => ({
          className: "!bg-primary !border-primary !text-white !font-bold !rounded-lg !text-xs !px-2 !py-1 !shadow-sm hover:!bg-primary-hover transition-all"
        })}
        dayPropGetter={(date) => ({
          className: "hover:bg-slate-50 transition-colors"
        })}
      />
      <style>{`
        .rbc-calendar { font-family: inherit; }
        .rbc-header { padding: 12px 0; font-weight: 700; color: #64748b; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em; border-bottom: 2px solid #f1f5f9; }
        .rbc-toolbar { margin-bottom: 24px; }
        .rbc-toolbar button { border-radius: 0.75rem; border: 1px solid #e2e8f0; font-weight: 600; color: #64748b; transition: all 0.2s; }
        .rbc-toolbar button:active, .rbc-toolbar button.rbc-active { background-color: #0d9488 !important; color: white !important; border-color: #0d9488 !important; box-shadow: 0 10px 15px -3px rgba(13, 148, 136, 0.2); }
        .rbc-toolbar button:hover { background-color: #f8fafc; color: #0f172a; }
        .rbc-month-view { border-radius: 1.5rem; border: 1px solid #f1f5f9; overflow: hidden; }
        .rbc-day-bg + .rbc-day-bg { border-left: 1px solid #f1f5f9; }
        .rbc-month-row + .rbc-month-row { border-top: 1px solid #f1f5f9; }
        .rbc-off-range-bg { background-color: #f8fafc; }
        .rbc-today { background-color: #f0fdfa; }
      `}</style>
    </div>
  );
}
