-- Complete fix for recurring events functionality
-- Run this in your Supabase SQL Editor

-- Step 1: Add missing columns to events table
ALTER TABLE events 
ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT true,
ADD COLUMN IF NOT EXISTS is_recurring BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS recurrence_pattern TEXT, -- 'daily', 'weekly', 'monthly', 'yearly'
ADD COLUMN IF NOT EXISTS recurrence_day_of_week INTEGER, -- 0=Sunday, 1=Monday, etc. (for weekly)
ADD COLUMN IF NOT EXISTS recurrence_day_of_month INTEGER, -- 1-31 (for monthly)
ADD COLUMN IF NOT EXISTS recurrence_end_date DATE; -- Optional end date for recurring events

-- Step 2: Add helpful comments
COMMENT ON COLUMN events.is_active IS 'Whether this event is active and should be displayed on the website';
COMMENT ON COLUMN events.is_recurring IS 'Whether this event repeats automatically';
COMMENT ON COLUMN events.recurrence_pattern IS 'Frequency: daily, weekly, monthly, yearly';
COMMENT ON COLUMN events.recurrence_day_of_week IS 'Day of week for weekly events (0=Sunday, 6=Saturday)';
COMMENT ON COLUMN events.recurrence_day_of_month IS 'Day of month for monthly events (1-31)';
COMMENT ON COLUMN events.recurrence_end_date IS 'Optional date when recurrence stops';

-- Step 3: Update existing events to be active by default
UPDATE events SET is_active = true WHERE is_active IS NULL;

-- Step 4: Update the Sunday Morning Service to be recurring
UPDATE events 
SET 
  is_recurring = true,
  recurrence_pattern = 'weekly',
  recurrence_day_of_week = 0,  -- Sunday
  is_active = true
WHERE title ILIKE '%Sunday%Service%' OR title ILIKE '%Sunday%Morning%';

-- Step 5: If no Sunday Morning Service exists, create one
INSERT INTO events (
  title, 
  description, 
  date, 
  time, 
  location, 
  category, 
  image_url, 
  is_recurring,
  recurrence_pattern,
  recurrence_day_of_week,
  is_active
)
SELECT 
  'Sunday Morning Service',
  'Join us for worship, prayer, and a message from God''s Word. All are welcome!',
  CURRENT_DATE + (7 - EXTRACT(DOW FROM CURRENT_DATE))::INTEGER, -- Next Sunday
  '10:45 AM',
  'Main Sanctuary',
  'worship',
  'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  true,
  'weekly',
  0, -- Sunday
  true
WHERE NOT EXISTS (
  SELECT 1 FROM events WHERE title = 'Sunday Morning Service'
);

-- Step 6: Verify the changes
SELECT 
  id,
  title,
  date,
  is_recurring,
  recurrence_pattern,
  recurrence_day_of_week,
  is_active
FROM events 
WHERE title ILIKE '%Sunday%Service%' OR title ILIKE '%Sunday%Morning%';

-- Success message
SELECT 'Recurring events functionality setup complete!' AS status;
