import cors from 'cors'
import express from 'express'
import { corsOptions } from './corsOptions.js'
import vendorRoutes from './routes/vendorRoutes.js'

const app = express()

app.use(cors(corsOptions))
app.use(express.json())
app.use('/api/vendors', vendorRoutes)

export default app
