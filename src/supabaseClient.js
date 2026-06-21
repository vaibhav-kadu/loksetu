import { createClient } from '@supabase/supabase-js'

// Replace these with your actual Supabase Project URL and Anon Key
const supabaseUrl = 'https://ldaltwtjwvzawrwvjbhn.supabase.co'
const supabaseKey = 'sb_publishable_qbKoHPenmrC2J0oJHZxskA_lYyjDT_f'

export const supabase = createClient(supabaseUrl, supabaseKey)