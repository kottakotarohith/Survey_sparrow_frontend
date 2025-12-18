import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import CalendarHeader from "./components/CalendarHeader";
import MonthCalendar from "./components/MonthCalendar";
import YearCalendar from "./components/YearCalendar";
import EventsOverlay from "./components/EventsOverlay";
import events from "./data/events.json";
import "./styles/calendar.css";

function App() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState("month"); // month | year
  const [showEventsOverlay, setShowEventsOverlay] = useState(false);

  return (
    <div className="app-container">
      {/* SIDEBAR */}
      <Sidebar
        events={events}
        onEventsClick={() => setShowEventsOverlay(true)}
      />

      {/* MAIN CALENDAR AREA */}
      <div className="calendar-container">
        <CalendarHeader
          currentDate={currentDate}
          setCurrentDate={setCurrentDate}
          view={view}
          setView={setView}
        />

        {view === "month" ? (
          <MonthCalendar currentDate={currentDate} events={events} />
        ) : (
          <YearCalendar currentDate={currentDate} />
        )}
      </div>

      {/* EVENTS OVERLAY */}
      {showEventsOverlay && (
        <EventsOverlay
          events={events}
          onClose={() => setShowEventsOverlay(false)}
        />
      )}
    </div>
  );
}

export default App;
