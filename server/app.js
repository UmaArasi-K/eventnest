import cors from 'cors'
import express from 'express'
import vendorRoutes from './routes/vendorRoutes.js'

const app = express()

app.use(cors())
app.use(express.json())
app.use('/api/vendors', vendorRoutes)

export default app
