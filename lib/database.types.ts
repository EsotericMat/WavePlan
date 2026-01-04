export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          full_name: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          email: string
          full_name: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string
          created_at?: string
          updated_at?: string
        }
      }
      projects: {
        Row: {
          id: string
          user_id: string
          track_title: string
          artist_name: string
          bpm: number | null
          key_scale: string | null
          genre_tags: string[]
          target_deadline: string | null
          status: 'Pre-Production' | 'Recording' | 'Mixing' | 'Mastering' | 'Done'
          spotify_url: string | null
          youtube_url: string | null
          soundcloud_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          track_title: string
          artist_name: string
          bpm?: number | null
          key_scale?: string | null
          genre_tags?: string[]
          target_deadline?: string | null
          status?: 'Pre-Production' | 'Recording' | 'Mixing' | 'Mastering' | 'Done'
          spotify_url?: string | null
          youtube_url?: string | null
          soundcloud_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          track_title?: string
          artist_name?: string
          bpm?: number | null
          key_scale?: string | null
          genre_tags?: string[]
          target_deadline?: string | null
          status?: 'Pre-Production' | 'Recording' | 'Mixing' | 'Mastering' | 'Done'
          spotify_url?: string | null
          youtube_url?: string | null
          soundcloud_url?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      channels: {
        Row: {
          id: string
          project_id: string
          name: string
          instrument_type: string | null
          is_custom: boolean
          workflow_state: 'Idea' | 'Writing' | 'Recorded' | 'Edited' | 'Mix Ready'
          order_index: number
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          project_id: string
          name: string
          instrument_type?: string | null
          is_custom?: boolean
          workflow_state?: 'Idea' | 'Writing' | 'Recorded' | 'Edited' | 'Mix Ready'
          order_index?: number
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          project_id?: string
          name?: string
          instrument_type?: string | null
          is_custom?: boolean
          workflow_state?: 'Idea' | 'Writing' | 'Recorded' | 'Edited' | 'Mix Ready'
          order_index?: number
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      standard_instruments: {
        Row: {
          id: number
          category: string
          name: string
          display_order: number
        }
        Insert: {
          id?: number
          category: string
          name: string
          display_order?: number
        }
        Update: {
          id?: number
          category?: string
          name?: string
          display_order?: number
        }
      }
    }
    Views: {
      project_progress: {
        Row: {
          id: string
          track_title: string
          artist_name: string
          status: 'Pre-Production' | 'Recording' | 'Mixing' | 'Mastering' | 'Done'
          total_channels: number
          completed_channels: number
          progress_percentage: number
        }
      }
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}