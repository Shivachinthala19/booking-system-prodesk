/* src/components/BookingForm.jsx */
import PropTypes from "prop-types";
import { useState, useEffect } from "react";
import { sanitizeInput } from "../utils/validation.js";
import { logEvent } from "../utils/telemetry.js";
import "./BookingForm.css";

export default function BookingForm({ onSubmit, editing, setEditing, onUpdate }) {
    // ---------- State ----------
    const [name, setName] = useState("");
    const [error, setError] = useState("");

    // ---------- Side‑effects ----------
    // Populate fields when an edit is triggered
    useEffect(() => {
        if (editing) {
            setName(editing.name);
        } else {
            setName("");
        }
        setError("");
    }, [editing]);

    // ---------- Handlers ----------
    const handleSubmit = (e) => {
        e.preventDefault();
        const cleanName = sanitizeInput(name.trim());
        if (!cleanName) {
            setError("Name is required");
            return;
        }

        if (editing) {
            onUpdate(editing.id, { name: cleanName });
            setEditing(null);
            logEvent("booking_updated", { id: editing.id, name: cleanName });
        } else {
            onSubmit({ name: cleanName });
            logEvent("booking_created", { name: cleanName });
        }
        setName("");
        setError("");
    };

    const handleCancel = () => {
        setEditing(null);
        setName("");
        setError("");
        logEvent("booking_edit_cancelled");
    };

    // ---------- Render ----------
    return (
        <section className="booking-form-card">
            <h2 className="form-title">{editing ? "Edit Booking" : "New Booking"}</h2>
            <form className="booking-form" onSubmit={handleSubmit} aria-label="Booking form">
                <label htmlFor="name-input" className="sr-only">
                    Booking name
                </label>
                <input
                    id="name-input"
                    type="text"
                    placeholder="Enter booking name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={!!error}
                    className={error ? "input-error" : ""}
                    required
                />
                {error && (
                    <p className="error-msg" role="alert" aria-live="assertive">
                        {error}
                    </p>
                )}
                <div className="form-actions">
                    <button type="submit" className="primary-btn">
                        {editing ? "Update" : "Create"}
                    </button>
                    {editing && (
                        <button type="button" className="secondary-btn" onClick={handleCancel}>
                            Cancel
                        </button>
                    )}
                </div>
            </form>
        </section>
    );
}

/* PropTypes – guarantees correct usage */
BookingForm.propTypes = {
    /** Called with (id, updates) when the user confirms an edit. */
    onUpdate: PropTypes.func.isRequired,
};
