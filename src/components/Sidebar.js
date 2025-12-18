import React from "react";
import { NavLink } from "react-router-dom";
import { MdLabel, MdFavorite } from "react-icons/md";
import { BiSolidParty } from "react-icons/bi";
import { IoIosSettings } from "react-icons/io";
import "../styles/Sidebar.css";
// import events from "../data/events.json";


const Sidebar = ({ events, onEventsClick })  => { 
  const today = new Date().toISOString().split("T")[0]
  const todaysEvents = events.filter(event => event.date === today);
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2 style={{ textAlign: "center" , color:"#fff8e9ff" }}>ＣＡＬＥＮＤＡＲ</h2>
      </div>

      <button className="add-event-btn">+ Add Event</button>

      <ul className="menu">
        <li>
          <NavLink className="sidebar-link-events" onClick={onEventsClick}>
            <MdLabel className="icon" />
            <span>Events</span>
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/birthdays"
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <BiSolidParty className="icon" />
            <span>Birthdays</span>
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <MdFavorite className="icon" />
            <span>Favorites</span>
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <IoIosSettings className="icon" />
            <span>Settings</span>
          </NavLink>
        </li>
      </ul>
      {/* TODAY'S EVENTS */}
      <div className="today-events">
        <h4>Today</h4>

        {todaysEvents.length === 0 ? (
          <p className="no-events">No events today</p>
        ) : (
          todaysEvents.map(event => (
            <div key={event.id} className="today-event-card">
              <div className="event-time-eo">{event.time}</div>
              <div className="event-info-eo">
                <span className="event-title-eo">{event.title}</span>
                <span className="event-duration-eo">{event.duration} min</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Sidebar;
