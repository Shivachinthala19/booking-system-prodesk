/* src/App.jsx */
import React, { useState, useEffect } from "react";

/* ----- Global styles ----- */
import "./styles/global.css"; // global reset & typography
import "./styles/components.css";   // component‑specific styles


/* ----- Component‑specific imports ----- */
import BookingList from "./components/BookingList.jsx";
import BookingForm from "./components/BookingForm.jsx";
import Spinner from "./components/Spinner.jsx";
import BookingHistory from "./components/BookingHistory.jsx";

/* ----- Utility imports ----- */
import { simulateNetwork } from "./utils/validation.js";
import { logAnalytics } from "./utils/telemetry.js";

/* -------------------- UI helpers -------------------- */
function Sidebar({ onSelect }) {
  const [active, setActive] = useState("dashboard");

  const handleClick = (key) => {
    setActive(key);
    onSelect(key);
  };

  return (
    <nav className="sidebar" aria-label="Main navigation">
      <h2 className="sidebar__logo">⚙️ Mechanic</h2>
      <ul className="sidebar__list">
        <li>
          <button
            className={`sidebar__item ${active === "dashboard" ? "active" : ""}`}
            onClick={() => handleClick("dashboard")}
          >
            📋 Bookings
          </button>
        </li>
        <li>
          <button
            className={`sidebar__item ${active === "settings" ? "active" : ""}`}
            onClick={() => handleClick("settings")}
          >
            ⚙️ Settings
          </button>
        </li>
      </ul>
    </nav>
  );
}

/* -------------------- Main App component -------------------- */
function App() {
  /*** persisted state ***/
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem("bookings");
    return saved ? JSON.parse(saved) : [];
  });
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(null); // null | booking object
  const [bookingHistory, setBookingHistory] = useState([]);

  const [activeSection, setActiveSection] = useState('dashboard');


   /*** keep localStorage in sync ***/
   useEffect(() => {
     localStorage.setItem("bookings", JSON.stringify(bookings));
   }, [bookings]);

   // Persist booking history
   useEffect(() => {
     localStorage.setItem("bookingHistory", JSON.stringify(bookingHistory));
   }, [bookingHistory]);

   // Clear any existing history on initial load
   useEffect(() => {
     localStorage.removeItem("bookingHistory");
   }, []);





  /*** CRUD helpers ***/
  const addBooking = async (data) => {
    setLoading(true);
    await simulateNetwork();
    const newBooking = { id: Date.now(), ...data };
    const newList = [...bookings, newBooking];
    setBookings(newList);
    // add to history with timestamp
    setBookingHistory((prev) => [...prev, { id: newBooking.id, name: newBooking.name, addedAt: Date.now() }]);
    setLoading(false);
    logAnalytics("Create");
  };

  // Delete a booking (and its history entry)
  const deleteBooking = (id) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
    setBookingHistory((prev) => prev.filter((h) => h.id !== id));
  };

  // Edit a booking from history – load it into the form
  const handleEditHistoryItem = (item) => {
    setEditing(item);
    setActiveSection('dashboard');
  };



  const updateBooking = async (id, data) => {
    setLoading(true);
    await simulateNetwork();
    const updated = bookings.map((b) =>
      b.id === id ? { ...b, ...data } : b
    );
    setBookings(updated);
    setLoading(false);
    logAnalytics("Update");
  };




  /*** UI render ***/
  return (
    <div className="app-container" role="main">
      <h1 className="title">Feature Complete CRUD</h1>

      {/* Sidebar – switches the visible “section” */}
      <Sidebar onSelect={setActiveSection} />

      {/* Loading spinner */}
      {loading && <Spinner aria-label="Loading…" />}

      {/* Dashboard section */}
      {activeSection === "dashboard" && (
        <>
          <BookingForm
            onSubmit={addBooking}
            editing={editing}
            setEditing={setEditing}
            onUpdate={updateBooking}
          />
          <BookingHistory
            history={bookingHistory}
            onEditItem={handleEditHistoryItem}
            onDeleteItem={deleteBooking}
          />
        </>
      )}

      {/* Settings placeholder – replace with real UI as needed */}
      {activeSection === "settings" && (
        <section className="settings">
          <h2>Settings</h2>
          <p>Settings UI goes here.</p>
        </section>
      )}
    </div>
  );
}

/* -------------------- Export -------------------- */
export default App;
