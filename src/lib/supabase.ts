// src/lib/supabase.ts
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Tipos para TypeScript
export interface Database {
  public: {
    Tables: {
      projects: {
        Row: {
          id: string
          user_id: string
          name: string
          domain: string | null
          template_id: string | null
          content: any
          is_published: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          domain?: string | null
          template_id?: string | null
          content?: any
          is_published?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          domain?: string | null
          template_id?: string | null
          content?: any
          is_published?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      templates: {
        Row: {
          id: string
          name: string
          category: string | null
          preview_image: string | null
          content: any
          is_premium: boolean
          created_at: string
        }
        Insert: {
          id: string
          name: string
          category?: string | null
          preview_image?: string | null
          content: any
          is_premium?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          category?: string | null
          preview_image?: string | null
          content?: any
          is_premium?: boolean
          created_at?: string
        }
      }
      subscriptions: {
        Row: {
          id: string
          user_id: string
          plan: string
          status: string
          stripe_subscription_id: string | null
          current_period_end: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          plan: string
          status: string
          stripe_subscription_id?: string | null
          current_period_end?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          plan?: string
          status?: string
          stripe_subscription_id?: string | null
          current_period_end?: string | null
          created_at?: string
        }
      }
    }
  }
}