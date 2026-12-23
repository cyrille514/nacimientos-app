import { Router } from 'express'
import { randomBytes, createHash } from 'node:crypto'
import { rateLimit } from 'express-rate-limit'
import { supabaseAdmin as db } from '../config/supabase.js'
import { authenticate, authorize } from '../middlewares/auth.js'
import { validate } from '../middlewares/validate.js'
import { asyncHandler as h } from '../utils/asyncHandler.js'
import { AppError } from '../utils/AppError.js'
import { createSchema } from '../validators/births.schema.js'
import { UUID } from '../utils/uuid.js'
import { create as createBirth } from '../controllers/births.controller.js'

const router = Router()
const hash = value => createHash('sha256').update(value).digest('hex')
const secret = () => randomBytes(32).toString('base64url')
const validSecret = value => typeof value === 'string' && /^[A-Za-z0-9_-]{43}$/.test(value)

router.use((req, res, next) => {
  res.set('Cache-Control', 'no-store')
  next()
})

// Limitation locale à chaque instance. Ajouter une limite distribuée en production.
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: { code: 'TOO_MANY_REQUESTS', message: 'Demasiados intentos' } }
})

router.post('/codes', authenticate, authorize('admin'), h(async (req, res) => {
  const code = secret()
  const expiresAt = new Date(Date.now() + 60 * 60 * 1000).toISOString()
  const { data, error } = await db.from('invitado_acceso').insert({
    code_hash: hash(code), created_by: req.user.id, expires_at: expiresAt
  }).select('id, expires_at').single()
  if (error) throw error
  res.status(201).json({ id: data.id, code, expiresAt: data.expires_at })
}))

router.get('/codes', authenticate, authorize('admin'), h(async (req, res) => {
  const { data, error } = await db.from('invitado_acceso')
    .select('id, created_at, expires_at, redeemed_at, revoked_at')
    .order('created_at', { ascending: false }).limit(50)
  if (error) throw error
  res.json(data)
}))

router.delete('/codes/:id', authenticate, authorize('admin'), h(async (req, res) => {
  if (!UUID.test(req.params.id)) throw new AppError(400, 'INVALID_ID', 'Identificador no válido')
  const { data, error } = await db.from('invitado_acceso')
    .update({ revoked_at: new Date().toISOString() }).eq('id', req.params.id)
    .select('id').maybeSingle()
  if (error) throw error
  if (!data) throw new AppError(404, 'NOT_FOUND', 'Acceso no encontrado')
  res.status(204).end()
}))

// Échange à usage unique, avec conditions vérifiées par la même écriture.
router.post('/session', loginLimiter, h(async (req, res) => {
  const code = req.body?.code
  if (!validSecret(code)) throw new AppError(401, 'INVALID_CODE', 'Código inválido o expirado')
  const token = secret()
  const now = new Date().toISOString()
  const { data, error } = await db.from('invitado_acceso')
    .update({ token_hash: hash(token), redeemed_at: now })
    .eq('code_hash', hash(code)).is('redeemed_at', null).is('revoked_at', null)
    .gt('expires_at', now).select('id, expires_at').maybeSingle()
  if (error) throw error
  if (!data) throw new AppError(401, 'INVALID_CODE', 'Código inválido o expirado')
  res.json({ token, expiresAt: data.expires_at })
}))

const requireGuest = h(async (req, res, next) => {
  const match = (req.headers.authorization || '').match(/^Bearer ([A-Za-z0-9_-]{43})$/i)
  if (!match) throw new AppError(401, 'UNAUTHORIZED', 'Sesión de invitado requerida')
  const { data, error } = await db.from('invitado_acceso').select('id')
    .eq('token_hash', hash(match[1])).is('revoked_at', null)
    .gt('expires_at', new Date().toISOString()).maybeSingle()
  if (error) throw error
  if (!data) throw new AppError(401, 'SESSION_EXPIRED', 'Sesión expirada')
  req.guest = { id: data.id }
  return next()
})

router.get('/births', requireGuest, h(async (req, res) => {
  const { data, error } = await db.from('nacimiento')
    .select('id, fecha_hora, tipo_parto').eq('invitado_acceso_id', req.guest.id)
    .order('fecha_hora', { ascending: false }).limit(100)
  if (error) throw error
  res.json(data)
}))

router.post('/births', requireGuest, validate(createSchema), h(createBirth))

router.get('/medicos', requireGuest, h(async (req, res) => {
  const { data, error } = await db.from('medico').select('id, nombre, apellidos').order('apellidos')
  if (error) throw error
  res.json(data)
}))

router.delete('/session', requireGuest, h(async (req, res) => {
  const { error } = await db.from('invitado_acceso')
    .update({ revoked_at: new Date().toISOString() }).eq('id', req.guest.id)
  if (error) throw error
  res.status(204).end()
}))

export default router

