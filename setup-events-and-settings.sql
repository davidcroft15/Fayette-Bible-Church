-- Create tables for Events and Church Settings management
-- Run this in your Supabase SQL Editor

-- =====================================================
-- EVENTS TABLE
-- =====================================================

-- Drop table if it exists (for clean setup)
DROP TABLE IF EXISTS events CASCADE;

-- Create events table
CREATE TABLE events (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  date DATE NOT NULL,
  time TEXT NOT NULL,
  location TEXT NOT NULL,
  category TEXT DEFAULT 'church',
  image_url TEXT,
  registration_required BOOLEAN DEFAULT false,
  registration_url TEXT,
  is_active BOOLEAN DEFAULT true,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for faster queries
CREATE INDEX idx_events_date ON events(date);
CREATE INDEX idx_events_active ON events(is_active);

-- =====================================================
-- CHURCH SETTINGS TABLE
-- =====================================================

-- Drop table if it exists (for clean setup)
DROP TABLE IF EXISTS church_settings CASCADE;

-- Create church_settings table
CREATE TABLE church_settings (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  setting_key TEXT UNIQUE NOT NULL,
  setting_value TEXT NOT NULL,
  setting_type TEXT DEFAULT 'text',
  category TEXT DEFAULT 'general',
  label TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default church settings
INSERT INTO church_settings (setting_key, setting_value, setting_type, category, label, description) VALUES
  ('church_name', 'Fayette Bible Church', 'text', 'general', 'Church Name', 'Official name of the church'),
  ('address', '355 McDonough Rd., Fayetteville, GA 30214', 'text', 'contact', 'Address', 'Physical address of the church'),
  ('phone', '(770) 461-0137', 'text', 'contact', 'Phone Number', 'Main church phone number'),
  ('email', 'info@fayettebiblechurch.org', 'email', 'contact', 'Email Address', 'Main church email'),
  ('sunday_school_time', '9:30 AM', 'text', 'schedule', 'Sunday School Time', 'Sunday school start time'),
  ('sunday_service_time', '10:30 AM', 'text', 'schedule', 'Sunday Service Time', 'Sunday worship service start time'),
  ('office_hours', 'Monday - Friday: 9:00 AM - 4:00 PM', 'text', 'contact', 'Office Hours', 'Church office hours');

-- =====================================================
-- ENABLE ROW LEVEL SECURITY
-- =====================================================

-- Enable RLS on events table
ALTER TABLE events ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can view active events
CREATE POLICY "Anyone can view active events"
ON events FOR SELECT
TO public
USING (is_active = true);

-- Policy: Authenticated users can do anything
CREATE POLICY "Authenticated users can manage events"
ON events FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Enable RLS on church_settings table
ALTER TABLE church_settings ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can view settings
CREATE POLICY "Anyone can view settings"
ON church_settings FOR SELECT
TO public
USING (true);

-- Policy: Authenticated users can update settings
CREATE POLICY "Authenticated users can update settings"
ON church_settings FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

-- =====================================================
-- CREATE UPDATED_AT TRIGGER FUNCTION
-- =====================================================

-- Create trigger function if it doesn't exist
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add triggers to update updated_at automatically
DROP TRIGGER IF EXISTS update_events_updated_at ON events;
CREATE TRIGGER update_events_updated_at
    BEFORE UPDATE ON events
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_church_settings_updated_at ON church_settings;
CREATE TRIGGER update_church_settings_updated_at
    BEFORE UPDATE ON church_settings
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- SUCCESS MESSAGE
-- =====================================================
-- If you see this, the setup was successful!
SELECT 'Events and Settings tables created successfully!' AS status;

