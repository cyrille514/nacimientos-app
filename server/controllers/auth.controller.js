import { supabaseAdmin, createAnonClient } from '../config/supabase.js'
import { AppError } from '../utils/AppError.js'

const getPerfil = async (id) => {
  const { data, error } = await supabaseAdmin
    .from('perfil')
    .select('id, nombre, rol')
    .eq('id', id)
    .maybeSingle()

  if (error) throw error

  return data
}

const formatSession = (session) => ({
  accessToken: session.access_token,
  refreshToken: session.refresh_token,
  expiresAt: session.expires_at
})

const getClientUrl = () => {
  const url = process.env.CLIENT_URL
    ?.split(',')[0]
    ?.trim()
    .replace(/\/+$/, '')

  if (!url) {
    throw new AppError(
      500,
      'CONFIG_ERROR',
      'Configuración del servidor incompleta'
    )
  }

  return url
}

// LOGIN
export async function login(req, res) {
  const { email, password } = req.body

  const { data, error } = await createAnonClient()
    .auth.signInWithPassword({
      email,
      password
    })

  if (error || !data.session || !data.user) {
    throw new AppError(
      401,
      'INVALID_CREDENTIALS',
      'Credenciales inválidas'
    )
  }

  const perfil = await getPerfil(data.user.id)

  if (!perfil) {
    throw new AppError(
      403,
      'NO_PROFILE',
      'Usuario sin perfil asignado'
    )
  }

  res.set('Cache-Control', 'no-store')

  return res.json({
    user: {
      id: perfil.id,
      email: data.user.email,
      nombre: perfil.nombre,
      rol: perfil.rol
    },
    session: formatSession(data.session)
  })
}

// REFRESH
export async function refresh(req, res) {
  const { refreshToken } = req.body

  const { data, error } = await createAnonClient()
    .auth.refreshSession({
      refresh_token: refreshToken
    })

  if (error || !data.session) {
    throw new AppError(
      401,
      'INVALID_REFRESH_TOKEN',
      'Sesión expirada, inicia sesión de nuevo'
    )
  }

  res.set('Cache-Control', 'no-store')

  return res.json({
    session: formatSession(data.session)
  })
}

// LOGOUT
export async function logout(req, res) {
  if (!req.token) {
    throw new AppError(
      401,
      'MISSING_TOKEN',
      'Sesión no válida'
    )
  }

  const { error } = await supabaseAdmin.auth.admin.signOut(
    req.token,
    'local'
  )

  if (error) {
    throw new AppError(
      502,
      'LOGOUT_FAILED',
      'No se pudo cerrar la sesión en el servidor'
    )
  }

  return res.status(204).end()
}

// CURRENT USER
export async function me(req, res) {
  return res.json({
    user: req.user
  })
}

// REGISTER
export async function register(req, res) {
  const { email, password, nombre, rol } = req.body

  const { data, error } = await supabaseAdmin.auth.admin.createUser({
    email,
    password,
    email_confirm: true
  })

  if (error) {
    if (
      error.code === 'email_exists' ||
      error.code === 'user_already_exists'
    ) {
      throw new AppError(
        409,
        'EMAIL_EXISTS',
        'El email ya está registrado'
      )
    }

    throw new AppError(
      400,
      'REGISTER_FAILED',
      'No se pudo crear el usuario'
    )
  }

  if (!data.user) {
    throw new AppError(
      500,
      'REGISTER_FAILED',
      'No se pudo crear el usuario'
    )
  }

  const { error: perfilError } = await supabaseAdmin
    .from('perfil')
    .insert({
      id: data.user.id,
      nombre,
      rol
    })

  if (perfilError) {
    const { error: cleanupError } =
      await supabaseAdmin.auth.admin.deleteUser(data.user.id)

    if (cleanupError) {
      console.error('Error al limpiar el usuario', {
        userId: data.user.id,
        code: cleanupError.code
      })
    }

    throw new AppError(
      500,
      'PROFILE_CREATION_FAILED',
      'No se pudo crear el perfil'
    )
  }

  return res.status(201).json({
    user: {
      id: data.user.id,
      email,
      nombre,
      rol
    }
  })
}

// CHANGE PASSWORD
export async function changePassword(req, res) {
  const { currentPassword, newPassword } = req.body

  if (!req.user?.id || !req.user?.email) {
    throw new AppError(
      401,
      'UNAUTHORIZED',
      'Sesión no válida'
    )
  }

  const { data, error } = await createAnonClient()
    .auth.signInWithPassword({
      email: req.user.email,
      password: currentPassword
    })

  if (error || data.user?.id !== req.user.id) {
    throw new AppError(
      401,
      'WRONG_PASSWORD',
      'La contraseña actual es incorrecta'
    )
  }

  const { error: updateError } =
    await supabaseAdmin.auth.admin.updateUserById(
      req.user.id,
      { password: newPassword }
    )

  if (updateError) {
    throw new AppError(
      400,
      'UPDATE_FAILED',
      'No se pudo cambiar la contraseña'
    )
  }

  return res.json({
    message: 'Contraseña actualizada'
  })
}

// FORGOT PASSWORD
export async function forgotPassword(req, res) {
  const { email } = req.body

  const redirectTo = `${getClientUrl()}/reset-password`

  const { error } = await createAnonClient()
    .auth.resetPasswordForEmail(email, {
      redirectTo
    })

  if (error) {
    console.error('Error al solicitar recuperación', {
      code: error.code,
      status: error.status
    })
  }

  return res.json({
    message: 'Si el email existe, recibirás instrucciones'
  })
}
