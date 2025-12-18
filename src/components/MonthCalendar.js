import React from "react";
import '../styles/MonthCalendar.css';

const MonthCalendar = ({ currentDate, events }) => {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const today = new Date();

  const getEventsForDay = (day) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(
      day
    ).padStart(2, "0")}`;

    return events.filter((e) => e.date === dateStr);
  };

  return (
    <div className="month-grid">
      {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
        <div key={d} className="day-header">
          {d}
        </div>
      ))}
      
      {[...Array(firstDay)].map((_, i) => (
        <div key={`empty-${i}`} className="day-cell empty" />
      ))}

      {[...Array(daysInMonth)].map((_, i) => {
        const day = i + 1;
        const isToday =
          day === today.getDate() &&
          month === today.getMonth() &&
          year === today.getFullYear();

        const dayEvents = getEventsForDay(day);

        return (
          <div key={day} className={`day-cell ${isToday ? "today" : ""}`}>
            <span className="date-number">{day}</span>

            {dayEvents.map((event) => (
              <div key={event.id} className="event">
                {event.title}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
};

export default MonthCalendar;
