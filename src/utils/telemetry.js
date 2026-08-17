/* src/utils/telemetry.js */

/**
 * Log an analytics event for the Feature Complete CRUD UI.
 * The name matches the import used in BookingForm (`logEvent`).
 */
export const logEvent = (action) => {
  console.log(`[Analytics] User interacted with Feature Complete CRUD – ${action}`);
};

// Legacy alias – keep for backward compatibility if any other module still imports logAnalytics
export const logAnalytics = logEvent;
