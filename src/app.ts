import express from 'express'
import cors from 'cors'
import helmet from 'helmet'

import authRoutes from './modules/auth/auth.routes'

const app = express()

/* =========================
   Middlewares globales
========================= */
app.use(cors())
app.use(helmet())
app.use(express.json())

/* =========================
   Health check
========================= */
app.get('/api/sistema/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'CRM Alimentos Distribucion',
    timestamp: new Date().toISOString(),
  })
})

/* =========================
   Rutas
========================= */
app.use('/api/auth', authRoutes)

export default app
