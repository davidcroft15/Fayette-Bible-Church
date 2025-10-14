// App Types
export interface AppProps {}

// Navigation Types
export interface NavItem {
  label: string
  href: string
  children?: NavItem[]
}

// Sermon Series Types
export interface SermonSeries {
  id: string
  name: string
  description: string
  imageUrl?: string
  speaker?: string
  startDate?: string
  endDate?: string
  isActive?: boolean
  orderIndex?: number
  createdAt?: string
  updatedAt?: string
  latestSermonDate?: string
}

// Sermon Types
export interface Sermon {
  id: string
  title: string
  speaker: string
  date: string
  description?: string
  video_url?: string
  series_id?: string
  series_order?: number
  series?: SermonSeries | null
  created_at: string
  updated_at: string
}

// Event Types
export interface Event {
  id: string
  title: string
  description: string
  date: string
  time: string
  location: string
  imageUrl?: string
  category: 'church' | 'school' | 'community' | 'worship' | 'special'
  registrationRequired: boolean
  registrationUrl?: string
  is_active?: boolean
  is_recurring?: boolean
  recurrence_pattern?: string
  recurrence_day_of_week?: number
  recurrence_day_of_month?: number
  recurrence_end_date?: string
}

// School Types
export interface SchoolProgram {
  id: string
  name: string
  description: string
  ageRange: string
  imageUrl?: string
  features: string[]
  tuition?: string
}

// Contact Types
export interface ContactInfo {
  address: string
  phone: string
  email: string
  hours: {
    sunday: string
    monday: string
    tuesday: string
    wednesday: string
    thursday: string
    friday: string
    saturday: string
  }
  socialMedia: {
    facebook?: string
    instagram?: string
    youtube?: string
    twitter?: string
  }
}

// Supabase Types
export interface Database {
  public: {
    Tables: {
      sermons: {
        Row: {
          id: string
          title: string
          speaker: string
          date: string
          description: string
          video_url?: string
          audio_url?: string
          thumbnail_url?: string
          duration?: string
          series_id?: string
          series_order?: number
          is_active?: boolean
          tags?: string[]
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          speaker: string
          date: string
          description?: string
          video_url?: string
          audio_url?: string
          thumbnail_url?: string
          duration?: string
          series_id?: string
          series_order?: number
          is_active?: boolean
          tags?: string[]
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          speaker?: string
          date?: string
          description?: string
          video_url?: string
          audio_url?: string
          thumbnail_url?: string
          duration?: string
          series_id?: string
          series_order?: number
          is_active?: boolean
          tags?: string[]
          created_at?: string
          updated_at?: string
        }
      }
      sermon_series: {
        Row: {
          id: string
          name: string
          description?: string
          image_url?: string
          speaker?: string
          start_date?: string
          end_date?: string
          is_active?: boolean
          order_index?: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string
          image_url?: string
          speaker?: string
          start_date?: string
          end_date?: string
          is_active?: boolean
          order_index?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string
          image_url?: string
          speaker?: string
          start_date?: string
          end_date?: string
          is_active?: boolean
          order_index?: number
          created_at?: string
          updated_at?: string
        }
      }
      events: {
        Row: {
          id: string
          title: string
          description: string
          date: string
          time: string
          location: string
          image_url?: string
          category: 'church' | 'school' | 'community' | 'worship' | 'special'
          registration_required: boolean
          registration_url?: string
          is_active?: boolean
          is_recurring?: boolean
          recurrence_pattern?: string
          recurrence_day_of_week?: number
          recurrence_day_of_month?: number
          recurrence_end_date?: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          description: string
          date: string
          time: string
          location: string
          image_url?: string
          category: 'church' | 'school' | 'community' | 'worship' | 'special'
          registration_required: boolean
          registration_url?: string
          is_active?: boolean
          is_recurring?: boolean
          recurrence_pattern?: string
          recurrence_day_of_week?: number
          recurrence_day_of_month?: number
          recurrence_end_date?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string
          date?: string
          time?: string
          location?: string
          image_url?: string
          category?: 'church' | 'school' | 'community' | 'worship' | 'special'
          registration_required?: boolean
          registration_url?: string
          is_active?: boolean
          is_recurring?: boolean
          recurrence_pattern?: string
          recurrence_day_of_week?: number
          recurrence_day_of_month?: number
          recurrence_end_date?: string
          created_at?: string
          updated_at?: string
        }
      }
      church_settings: {
        Row: {
          id: string
          setting_key: string
          setting_value: string
          setting_type: string
          category: string
          label: string
          description: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          setting_key: string
          setting_value: string
          setting_type?: string
          category?: string
          label: string
          description?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          setting_key?: string
          setting_value?: string
          setting_type?: string
          category?: string
          label?: string
          description?: string
          created_at?: string
          updated_at?: string
        }
      }
      home_content: {
        Row: {
          id: string
          main_title: string
          subtitle: string
          background_image_url: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          main_title: string
          subtitle: string
          background_image_url: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          main_title?: string
          subtitle?: string
          background_image_url?: string
          created_at?: string
          updated_at?: string
        }
      }
      about_content: {
        Row: {
          id: string
          content: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          content: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          content?: string
          created_at?: string
          updated_at?: string
        }
      }
      ministries_content: {
        Row: {
          id: string
          content: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          content: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          content?: string
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}
