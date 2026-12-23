import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'

import { asyncHandler as h } from '../utils/asyncHandler.js'
import { validate } from '../middlewares/validate.js'
import { authenticate, authorize } from '../middlewares/auth.js'
import * as c from '../controllers/auth.controller.js'

import {
  loginSchema,
  registerSchema,
  refreshSchema,
  forgotSchema,
  changePasswordSchema
} from '../validators/auth.schema.js'

const router = Router()

const strictLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: {
      code: 'TOO_MANY_REQUESTS',
      message: 'Demasiados intentos, espera 15 minutos'
    }
  }
})

// Login
router.post(
  '/login',
  strictLimiter,
  validate(loginSchema),
  h(c.login)
)

// Forgot password
router.post(
  '/forgot-password',
  strictLimiter,
  validate(forgotSchema),
  h(c.forgotPassword)
)

// Refresh session
router.post(
  '/refresh',
  validate(refreshSchema),
  h(c.refresh)
)

// Current user
router.get('/me', authenticate, h(c.me))

// Logout
router.post('/logout', authenticate, h(c.logout))

// Change password
router.patch(
  '/password',
  authenticate,
  validate(changePasswordSchema),
  h(c.changePassword)
)

// Register
router.post(
  '/register',
  authenticate,
  authorize('admin'),
  validate(registerSchema),
  h(c.register)
)

export default router
