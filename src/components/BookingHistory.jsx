/* src/components/BookingHistory.jsx */
import "./BookingHistory.css";
import PropTypes from "prop-types";


export default function BookingHistory({ history, onEditItem, onDeleteItem }) {
  if (!history || history.length === 0) {
    return (
      <section className="booking-history">
        <h3 className="history-title">Booking History</h3>
        <p className="empty-state" role="status">No booking history yet.</p>
      </section>
    );
  }

  return (
    <section className="booking-history">
      <h3 className="history-title">Booking History</h3>

      <ul className="history-list" aria-label="Booking history list">
        {history.map((item) => (
          <li key={item.id} className="history-item">
            <div className="history-info">
              <span className="history-name">{item.name || "Unnamed"}</span>
              <span className="history-date">{new Date(item.addedAt || Date.now()).toLocaleString()}</span>
            </div>
            <div className="history-actions">
              <button className="history-action-btn" onClick={() => onEditItem(item)} aria-label="Edit booking">Edit</button>
              <button className="history-action-btn" onClick={() => onDeleteItem(item.id)} aria-label="Delete booking">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

BookingHistory.propTypes = {
  /** Array of booking history entries */
  history: PropTypes.array.isRequired,
  /** Callback when edit button clicked */
  onEditItem: PropTypes.func.isRequired,
  /** Callback when delete button clicked */
  onDeleteItem: PropTypes.func.isRequired,
};
