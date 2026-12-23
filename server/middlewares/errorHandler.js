import { ZodError } from 'zod'
import { AppError } from '../utils/AppError.js'

export const notFound = (req, res, next) => {
  return next(
    new AppError(
      404,
      'NOT_FOUND',
      `Ruta no encontrada: ${req.method} ${req.path}`
    )
  )
}

export function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err)
  }

  if (err instanceof ZodError) {
    return res.status(400).json({
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Datos no válidos',
        details: err.issues.map(issue => ({
          field: issue.path.join('.'),
          message: issue.message
        }))
      }
    })
  }

  if (err instanceof AppError) {
    return res.status(err.status).json({
      error: {
        code: err.code,
        message: err.message,
        details: err.details
      }
    })
  }

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      error: {
        code: 'INVALID_JSON',
        message: 'JSON mal formado'
      }
    })
  }

  if (err.type === 'entity.too.large') {
    return res.status(413).json({
      error: {
        code: 'PAYLOAD_TOO_LARGE',
        message: 'La solicitud es demasiado grande'
      }
    })
  }

  console.error('Error interno', {
    name: err.name,
    code: err.code
  })

  return res.status(500).json({
    error: {
      code: 'INTERNAL_ERROR',
      message: 'Error interno del servidor'
    }
  })
}
