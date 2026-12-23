import { supabaseAdmin } from '../config/supabase.js'
import { AppError } from '../utils/AppError.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const authenticate = asyncHandler(async (req, res, next) => {
  const authorization = req.headers.authorization || ''
  const match = authorization.match(/^Bearer\s+(\S+)$/i)

  if (!match) {
    throw new AppError(
      401,
      'UNAUTHORIZED',
      'Token requerido'
    )
  }

  const token = match[1]

  const { data, error } = await supabaseAdmin.auth.getUser(token)

  if (error || !data?.user) {
    if (
      error?.name === 'AuthRetryableFetchError' ||
      error?.status >= 500
    ) {
      throw new AppError(
        503,
        'AUTH_UNAVAILABLE',
        'Servicio de autenticación no disponible'
      )
    }

    throw new AppError(
      401,
      'INVALID_TOKEN',
      'Token inválido o expirado'
    )
  }

  const user = data.user

  if (
    user.banned_until &&
    new Date(user.banned_until) > new Date()
  ) {
    throw new AppError(
      403,
      'USER_DISABLED',
      'Cuenta desactivada'
    )
  }

  const { data: perfil, error: perfilError } = await supabaseAdmin
    .from('perfil')
    .select('nombre, rol')
    .eq('id', user.id)
    .maybeSingle()

  if (perfilError) throw perfilError

  if (!perfil) {
    throw new AppError(
      403,
      'NO_PROFILE',
      'Usuario sin perfil asignado'
    )
  }

  req.token = token

  req.user = {
    id: user.id,
    email: user.email,
    nombre: perfil.nombre,
    rol: perfil.rol
  }

  return next()
})

export const authorize = (...roles) => (req, res, next) => {
  if (!req.user) {
    return next(
      new AppError(401, 'UNAUTHORIZED', 'Sesión requerida')
    )
  }

  if (!roles.includes(req.user.rol)) {
    return next(
      new AppError(
        403,
        'FORBIDDEN',
        'No tienes permisos para esta acción'
      )
    )
  }

  return next()
}
