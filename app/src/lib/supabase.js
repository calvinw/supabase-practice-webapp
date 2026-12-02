// The connection to Supabase.
//
// The two values come from app/.env. They are not secrets: the project URL
// and the publishable key are meant to be in the web page, and the database
// rules (row level security) are what keep each person's todos private.

import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
)
