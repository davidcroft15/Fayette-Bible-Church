-- Create sermons table for individual sermons
-- Run this in your Supabase SQL Editor

-- Create sermons table if it doesn't exist
CREATE TABLE IF NOT EXISTS sermons (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  speaker TEXT NOT NULL,
  date_preached DATE NOT NULL,
  description TEXT,
  youtube_url TEXT,
  series_id UUID REFERENCES sermon_series(id) ON DELETE CASCADE,
  series_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE sermons ENABLE ROW LEVEL SECURITY;

-- Create policy for public read access
DROP POLICY IF EXISTS "Allow public read access to sermons" ON sermons;
CREATE POLICY "Allow public read access to sermons" ON sermons
  FOR SELECT USING (true);

-- Add indexes for better performance
CREATE INDEX IF NOT EXISTS idx_sermons_series_id ON sermons(series_id);
CREATE INDEX IF NOT EXISTS idx_sermons_date ON sermons(date_preached);
CREATE INDEX IF NOT EXISTS idx_sermons_series_order ON sermons(series_id, series_order);
