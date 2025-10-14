-- Fix for 400 Bad Request error - Update events table schema
-- Run this in your Supabase SQL Editor

-- First, let's check what columns actually exist
SELECT column_name, data_type, is_nullable, column_default
FROM information_schema.columns 
WHERE table_name = 'events' 
ORDER BY ordinal_position;

-- Add missing columns with proper constraints
ALTER TABLE events 
ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT true,
ADD COLUMN IF NOT EXISTS is_recurring BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS recurrence_pattern TEXT CHECK (recurrence_pattern IN ('daily', 'weekly', 'monthly', 'yearly')),
ADD COLUMN IF NOT EXISTS recurrence_day_of_week INTEGER CHECK (recurrence_day_of_week >= 0 AND recurrence_day_of_week <= 6),
ADD COLUMN IF NOT EXISTS recurrence_day_of_month INTEGER CHECK (recurrence_day_of_month >= 1 AND recurrence_day_of_month <= 31),
ADD COLUMN IF NOT EXISTS recurrence_end_date DATE;

-- Update the category constraint to include 'worship'
ALTER TABLE events DROP CONSTRAINT IF EXISTS events_category_check;
ALTER TABLE events ADD CONSTRAINT events_category_check 
CHECK (category IN ('church', 'school', 'community', 'worship', 'special'));

-- Update existing Sunday Morning Service
UPDATE events 
SET 
  is_recurring = true,
  recurrence_pattern = 'weekly',
  recurrence_day_of_week = 0,
  is_active = true,
  category = 'worship'
WHERE title ILIKE '%Sunday%Service%' OR title ILIKE '%Sunday%Morning%';

-- Verify the update
SELECT 
  id,
  title,
  date,
  category,
  is_active,
  is_recurring,
  recurrence_pattern,
  recurrence_day_of_week
FROM events 
WHERE title ILIKE '%Sunday%Service%' OR title ILIKE '%Sunday%Morning%';

