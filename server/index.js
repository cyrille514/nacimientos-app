import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'

import authRoutes from './routes/auth.js'
import births from './routes/births.js'
import medicos from './routes/medicos.js'
import usuarios from './routes/usuarios.js'

import { authenticate, authorize } from './middlewares/auth.js'
import { notFound, errorHandler } from './middlewares/errorHandler.js'

const app = express()

app.set('trust proxy', 1)

const origins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map(origin => origin.trim().replace(/\/+$/, ''))
  .filter(Boolean)

app.use(helmet())

app.use(cors({
  origin: origins
}))

app.use(express.json({ limit: '10kb' }))

app.use(rateLimit({
  windowMs: 60 * 1000,
  limit: 100,
  standardHeaders: true,
  legacyHeaders: false
}))

// Health check
app.get('/api/health', (req, res) => {
  return res.json({ ok: true })
})

// API routes
app.use('/api/auth', authRoutes)
app.use('/api/nacimientos', authenticate, births)
app.use('/api/medicos', authenticate, medicos)
app.use('/api/usuarios', authenticate, authorize('admin'), usuarios)

app.get('/api/public/info', (req, res) => {
  return res.json({
    mode: 'guest',
    nombre: 'Invitado',
    message: 'Bienvenido a Gestión de Nacimientos'
  })
})

// Error handling
app.use(notFound)
app.use(errorHandler)

// Local development
if (!process.env.VERCEL) {
  const port = process.env.PORT || 3000

  app.listen(port, () => {
    console.log(`API en http://localhost:${port}`)
  })
}

export default app
