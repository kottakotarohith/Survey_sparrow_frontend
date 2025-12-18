import React from "react";

const YearCalendar = ({ currentDate }) => {
  const year = currentDate.getFullYear();
  const months = Array.from({ length: 12 }, (_, i) =>
    new Date(year, i).toLocaleString("default", { month: "short" })
  );

  return (
    <div className="year-grid">
      {months.map((month) => (
        <div key={month} className="year-month">
          {month}
        </div>
      ))}
    </div>
  );
};

export default YearCalendar;
