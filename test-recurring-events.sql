-- Test script to verify recurring events setup
-- Run this in your Supabase SQL Editor to check the current state

-- Check if the columns exist
SELECT column_name, data_type, is_nullable, column_default
FROM information_schema.columns 
WHERE table_name = 'events' 
ORDER BY ordinal_position;

-- Check the current Sunday Morning Service event data
SELECT 
  id,
  title,
  date,
  is_active,
  is_recurring,
  recurrence_pattern,
  recurrence_day_of_week,
  recurrence_end_date,
  created_at,
  updated_at
FROM events 
WHERE title ILIKE '%Sunday%Service%' OR title ILIKE '%Sunday%Morning%';

-- Check all events to see what we have
SELECT 
  id,
  title,
  date,
  is_active,
  is_recurring,
  recurrence_pattern,
  recurrence_day_of_week
FROM events 
ORDER BY date DESC;

