import app from './app.js'

// Load server/.env when present (Node 20.12+). Real environment variables win.
try {
  process.loadEnvFile()
} catch {
  // No .env file: use the environment as is.
}

const PORT = process.env.PORT || 5000

app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`))
