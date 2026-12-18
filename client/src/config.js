// Base URL of the API. Empty means relative "/api" (the Vite dev proxy handles it).
// Set VITE_API_URL to the deployed API origin in production.
export const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '')

// Set VITE_WHATSAPP_NUMBER in client/.env (country code + number, digits only).
export const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || ''
export const WHATSAPP_MESSAGE = 'Hi EventNest, I would like help finding a vendor.'
