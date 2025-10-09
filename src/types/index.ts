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
  category: 'church' | 'school' | 'community'
  registrationRequired: boolean
  registrationUrl?: string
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
          series?: string
          tags?: string[]
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          speaker: string
          date: string
          description: string
          video_url?: string
          audio_url?: string
          thumbnail_url?: string
          duration?: string
          series?: string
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
          series?: string
          tags?: string[]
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
          category: 'church' | 'school' | 'community'
          registration_required: boolean
          registration_url?: string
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
          category: 'church' | 'school' | 'community'
          registration_required: boolean
          registration_url?: string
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
          category?: 'church' | 'school' | 'community'
          registration_required?: boolean
          registration_url?: string
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}
