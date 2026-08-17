/* src/utils/validation.js */
import DOMPurify from 'dompurify';

/* Simulates a slow 3G connection (1‑3 seconds). */
export const simulateNetwork = () =>
  new Promise((res) => setTimeout(res, Math.random() * 2000 + 1000));

/* Simple XSS‑sanitizer using DOMPurify. */
export const sanitizeInput = (raw) => DOMPurify.sanitize(raw);
