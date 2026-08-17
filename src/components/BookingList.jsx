/* src/components/BookingList.jsx */
import PropTypes from "prop-types";
import "./BookingList.css";

export default function BookingList({ bookings, onEdit }) {
  // ---- Empty state ---------------------------------------------------------
  if (bookings.length === 0) {
    return (
      <p className="empty-state" role="status">
        No bookings found. Add a new one!
      </p>
    );
  }

  // ---- List ---------------------------------------------------------------
  return (
    <ul className="booking-list" aria-label="Booking list">
      {bookings.map((b) => (
        <li key={b.id} className="booking-item">
          <div className="booking-info">
            <span className="booking-name">{b.name || "Unnamed"}</span>
            <span className="booking-date">{b.date || "No date"}</span>
          </div>

          <div className="booking-actions">
            <button
              className="action-btn edit-btn"
              onClick={() => onEdit(b)}
              aria-label={`Edit booking ${b.name || "Unnamed"}`}
            >
              ✏️ Edit
            </button>


          </div>
        </li>
      ))}
    </ul>
  );
}

/* -----------------------------------------------------------------------
   PropTypes – guarantees correct usage
   ----------------------------------------------------------------------- */
BookingList.propTypes = {
  /** Array of booking objects: { id, name, date, … } */
  bookings: PropTypes.array.isRequired,
  /** Called with a booking object when the Edit button is pressed */
  onEdit: PropTypes.func.isRequired,
  /** Called with a booking object when the Edit button is pressed */
  onEdit: PropTypes.func.isRequired,
};
