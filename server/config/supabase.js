import 'dotenv/config'
import { createClient } from '@supabase/supabase-js'

function requireEnv(name) {
  const value = process.env[name]?.trim()

  if (!value) {
    throw new Error(`Variable d'environnement manquante : ${name}`)
  }

  return value
}

const supabaseUrl = requireEnv('SUPABASE_URL')
const serviceKey = requireEnv('SUPABASE_SERVICE_KEY')
const anonKey = requireEnv('SUPABASE_ANON_KEY')

const options = {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
    detectSessionInUrl: false
  }
}

// Backend only
export const supabaseAdmin = createClient(
  supabaseUrl,
  serviceKey,
  options
)

// Compatibility with existing routes
export const supabase = supabaseAdmin

// Isolated authentication client
export const createAnonClient = () =>
  createClient(supabaseUrl, anonKey, options)
