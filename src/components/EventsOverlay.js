import React from "react";
import "../styles/EventsOverlay.css";

const EventsOverlay = ({ events, onClose }) => {
  return (
    <div className="overlay-backdrop" onClick={onClose}>
      <div className="overlay-content" onClick={e => e.stopPropagation()}>
        <h2>All Events</h2>

        <div className="events-list">
          {events.map(event => (
            <div key={event.id} className="overlay-event">
              <div className="event-date">{event.date}</div>
              <div className="event-details">
                <span className="event-title">{event.title}</span>
                <span className="event-time">
                  {event.time} · {event.duration} min
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EventsOverlay;
