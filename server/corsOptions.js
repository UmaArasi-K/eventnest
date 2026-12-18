// Allowed origins come from CLIENT_ORIGIN (comma-separated). It is read on every
// request so the value can be set or changed without re-importing this module.
export function getAllowedOrigins() {
  return (process.env.CLIENT_ORIGIN || '')
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean)
}

export const corsOptions = {
  origin(origin, callback) {
    const allowed = getAllowedOrigins()
    if (allowed.length === 0) {
      // No list configured: open in development, closed in production.
      return callback(null, process.env.NODE_ENV !== 'production')
    }
    // Requests without an Origin header (curl, same-origin) are not CORS requests.
    callback(null, !origin || allowed.includes(origin.replace(/\/+$/, '')))
  },
}
