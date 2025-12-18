import React, { useEffect, useState } from "react";
import "../styles/CalendarHeader.css";

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const CalendarHeader = ({ currentDate, setCurrentDate }) => {
  const [now, setNow] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const goToToday = () => {
    setCurrentDate(new Date());
    setShowPicker(false);
  };

  const changeMonthYear = (m, y) => {
    setCurrentDate(new Date(y, m, 1));
    setShowPicker(false);
  };

  return (
    <>
      <div className="calendar-header">
        {/* LEFT */}
      <div style={{ display: 'flex', flexDirection: 'row' }}>
            <div className="header-left ">
            <div className="time">{now.toLocaleTimeString()}</div>
              <div className="date">
                {now.toLocaleDateString(undefined, {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </div>
          </div>

          <div>
            <button className="today-btn ms-3" onClick={goToToday}>Today</button>
          </div>
        </div>


        {/* RIGHT */}
        <div className="header-right">
          

          <button className="current-label clickable">
            <span
            onClick={() => setShowPicker(true)}
          >
            {months[month]} {year}
          </span>
          </button>

          <button className="button-month-tarverse" onClick={() => setCurrentDate(new Date(year, month - 1, 1))}>◀</button>
          <button className="button-month-tarverse" onClick={() => setCurrentDate(new Date(year, month + 1, 1))}>▶</button>
        </div>
      </div>

      {/* POPUP */}
      {showPicker && (
        <div className="picker-overlay">
          <div className="picker">
            <div className="picker-header">
              <span onClick={() => setShowPicker(false)}>✕</span>
              <span>Edit Date</span>
              <span onClick={goToToday}>✔</span>
            </div>

            <div className="picker-body">
              <div className="month-column">
                {months.map((m, i) => (
                  <div
                    key={m}
                    className={i === month ? "active" : ""}
                    onClick={() => changeMonthYear(i, year)}
                  >
                    {m}
                  </div>
                ))}
              </div>

              <div className="year-column">
                {Array.from({ length: 60 }, (_, i) => year - 15 + i).map((y) => (
                  <div
                    key={y}
                    className={y === year ? "active" : ""}
                    onClick={() => changeMonthYear(month, y)}
                  >
                    {y}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CalendarHeader;
