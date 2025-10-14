-- Add missing columns to events table
-- Run this in your Supabase SQL Editor

-- Add is_active column if it doesn't exist
ALTER TABLE events ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT true;

-- Add comment
COMMENT ON COLUMN events.is_active IS 'Whether this event is active and should be displayed on the website';

-- Update existing events to be active by default
UPDATE events SET is_active = true WHERE is_active IS NULL;

-- Success message
SELECT 'Missing events columns added successfully!' AS status;
