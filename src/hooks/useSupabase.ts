import { useState, useEffect } from 'react'
import { supabase, supabaseHelpers } from '../lib/supabase'
import type { Sermon, Event, SermonSeries } from '../types'

// Hook for fetching sermons
export const useSermons = () => {
  const [sermons, setSermons] = useState<Sermon[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchSermons = async () => {
      try {
        setLoading(true)
        const data = await supabaseHelpers.getSermons()
        setSermons(data || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch sermons')
      } finally {
        setLoading(false)
      }
    }

    fetchSermons()
  }, [])

  return { sermons, loading, error }
}

// Hook for fetching sermon series
export const useSermonSeries = () => {
  const [series, setSeries] = useState<SermonSeries[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchSeries = async () => {
      try {
        setLoading(true)
        const data = await supabaseHelpers.getSermonSeries()
        setSeries(data || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch sermon series')
      } finally {
        setLoading(false)
      }
    }

    fetchSeries()
  }, [])

  return { series, loading, error }
}

// Hook for fetching sermons by series
export const useSermonsBySeries = (seriesId: string) => {
  const [sermons, setSermons] = useState<Sermon[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!seriesId) {
      setLoading(false)
      return
    }

    const fetchSermons = async () => {
      try {
        setLoading(true)
        const data = await supabaseHelpers.getSermonsBySeries(seriesId)
        setSermons(data || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch sermons')
      } finally {
        setLoading(false)
      }
    }

    fetchSermons()
  }, [seriesId])

  return { sermons, loading, error }
}

// Hook for fetching events
export const useEvents = () => {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true)
        const data = await supabaseHelpers.getEvents()
        setEvents(data || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch events')
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()
  }, [])

  return { events, loading, error }
}

// Hook for real-time updates
export const useRealtimeSubscription = (table: string, callback: () => void) => {
  useEffect(() => {
    const subscription = supabase
      .channel(`${table}_changes`)
      .on('postgres_changes', 
        { event: '*', schema: 'public', table },
        callback
      )
      .subscribe()

    return () => {
      subscription.unsubscribe()
    }
  }, [table, callback])
}
