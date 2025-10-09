import { createClient } from '@supabase/supabase-js'
import type { Database } from '../types'

const supabaseUrl = (import.meta as any).env?.VITE_SUPABASE_URL || 'https://drqgspfhpdimzegrkhmo.supabase.co'
const supabaseAnonKey = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRycWdzcGZocGRpbXplZ3JraG1vIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk3MjAzOTEsImV4cCI6MjA3NTI5NjM5MX0.jqRmlZq-HOFeGGJFxJo_5e_qEPMhVjzjvu5iWCLiWC0'

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey)

// Helper functions for common operations
export const supabaseHelpers = {
  // Sermon Series
  async getSermonSeries() {
    // First, get all active sermon series
    const { data: seriesData, error: seriesError } = await supabase
      .from('sermon_series')
      .select(`
        id,
        name,
        description,
        image_url,
        speaker,
        start_date,
        end_date,
        is_active,
        order_index,
        created_at,
        updated_at
      `)
      .eq('is_active', true)
    
    if (seriesError) throw seriesError
    
    // Get the latest sermon date for each series
    const seriesWithLatestDate = await Promise.all(
      (seriesData || []).map(async (series: any) => {
        const { data: latestSermon } = await supabase
          .from('sermons')
          .select('date')
          .eq('series_id', series.id)
          .order('date', { ascending: false })
          .limit(1)
          .single()
        
        const latestDate = (latestSermon as any)?.date || series.start_date || series.created_at
        
        return {
          id: series.id,
          name: series.name,
          description: series.description,
          imageUrl: series.image_url,
          speaker: series.speaker,
          startDate: series.start_date,
          endDate: series.end_date,
          isActive: series.is_active,
          orderIndex: series.order_index,
          createdAt: series.created_at,
          updatedAt: series.updated_at,
          latestSermonDate: latestDate
        }
      })
    )
    
    // Sort by latest sermon date (newest first)
    return seriesWithLatestDate.sort((a, b) => {
      const dateA = new Date(a.latestSermonDate).getTime()
      const dateB = new Date(b.latestSermonDate).getTime()
      return dateB - dateA // Descending order (newest first)
    })
  },

  async getSermonSeriesById(id: string) {
    const { data, error } = await supabase
      .from('sermon_series')
      .select(`
        id,
        name,
        description,
        image_url,
        speaker,
        start_date,
        end_date,
        is_active,
        order_index,
        created_at,
        updated_at
      `)
      .eq('id', id)
      .single()
    
    if (error) throw error
    
    // Map snake_case to camelCase
    return {
      id: (data as any).id,
      name: (data as any).name,
      description: (data as any).description,
      imageUrl: (data as any).image_url,
      speaker: (data as any).speaker,
      startDate: (data as any).start_date,
      endDate: (data as any).end_date,
      isActive: (data as any).is_active,
      orderIndex: (data as any).order_index,
      createdAt: (data as any).created_at,
      updatedAt: (data as any).updated_at
    }
  },

  // Sermons
  async getSermons() {
    const { data, error } = await supabase
      .from('sermons')
      .select(`
        id,
        title,
        speaker,
        date,
        description,
        video_url,
        series_id,
        series_order,
        created_at,
        updated_at,
        series:sermon_series(
          id,
          name,
          description,
          image_url,
          speaker
        )
      `)
      .order('date', { ascending: false })
    
    if (error) throw error
    
    // Map snake_case to camelCase for consistency
    return data?.map((item: any) => ({
      id: item.id,
      title: item.title,
      speaker: item.speaker,
      date: item.date,
      description: item.description,
      video_url: item.video_url,
      series_id: item.series_id,
      series_order: item.series_order,
      created_at: item.created_at,
      updated_at: item.updated_at,
      series: item.series ? {
        id: item.series.id,
        name: item.series.name,
        description: item.series.description,
        imageUrl: item.series.image_url, // Convert snake_case to camelCase
        speaker: item.series.speaker
      } : null
    })) || []
  },

  async getSermonsBySeries(seriesId: string) {
    const { data, error } = await supabase
      .from('sermons')
      .select(`
        id,
        title,
        speaker,
        date,
        description,
        video_url,
        series_id,
        series_order,
        created_at,
        updated_at,
        series:sermon_series(
          id,
          name,
          description,
          image_url,
          speaker
        )
      `)
      .eq('series_id', seriesId)
      .order('series_order', { ascending: true })
    
    if (error) throw error
    
    // Map snake_case to camelCase for consistency
    return data?.map((item: any) => ({
      id: item.id,
      title: item.title,
      speaker: item.speaker,
      date: item.date,
      description: item.description,
      video_url: item.video_url,
      series_id: item.series_id,
      series_order: item.series_order,
      created_at: item.created_at,
      updated_at: item.updated_at,
      series: item.series ? {
        id: item.series.id,
        name: item.series.name,
        description: item.series.description,
        imageUrl: item.series.image_url, // Convert snake_case to camelCase
        speaker: item.series.speaker
      } : null
    })) || []
  },

  async getSermon(id: string) {
    const { data, error } = await supabase
      .from('sermons')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) throw error
    return data
  },

  async createSermon(sermon: any) {
    const { data, error } = await supabase
      .from('sermons')
      .insert(sermon)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // Events
  async getEvents() {
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .order('date', { ascending: true })
    
    if (error) throw error
    return data
  },

  async getEvent(id: string) {
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) throw error
    return data
  },

  async createEvent(event: any) {
    const { data, error } = await supabase
      .from('events')
      .insert(event)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // File uploads
  async uploadFile(file: File, bucket: string, path: string) {
    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(path, file)
    
    if (error) throw error
    return data
  },

  async getPublicUrl(bucket: string, path: string) {
    const { data } = supabase.storage
      .from(bucket)
      .getPublicUrl(path)
    
    return data.publicUrl
  }
}
