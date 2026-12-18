import cors from 'cors'
import express from 'express'
import vendorRoutes from './routes/vendorRoutes.js'

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())
app.use('/api/vendors', vendorRoutes)

app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`))
