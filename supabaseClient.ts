import { createClient } from '@supabase/supabase-js'

// Replace these with your actual Supabase credentials
// Get them from: Supabase Dashboard → Settings → API
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://vcnrfdrxvhhrozygmncn.supabase.co'
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZjbnJmZHJ4dmhocm96eWdtbmNuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTMyNTQyMDcsImV4cCI6MjA2ODgzMDIwN30.rftb-mehjZlhBPbNxSm7BXwhtumehT5wEzgV41Khjp8'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// TypeScript types for elevator parts
export interface ElevatorPart {
  id?: string
  title: string
  price: string
  price_myr?: string
  price_sgd?: string
  link: string
  source: string
  brand?: string
  part_number?: string
  description?: string
  specifications?: Record<string, any>
  created_at?: string
  search_query: string
  comparisons?: { source: string; price: string; link: string }[]
}

export interface SearchResult {
  results: ElevatorPart[]
  total_count: number
  sources_searched: string[]
}
