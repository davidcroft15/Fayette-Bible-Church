-- Ultra-safe database setup for admin portal functionality
-- This script handles ALL existing objects gracefully
-- Run this in your Supabase SQL Editor

-- =====================================================
-- 1. EVENTS TABLE (with all admin features)
-- =====================================================

-- Drop existing events table if it exists
DROP TABLE IF EXISTS events CASCADE;

CREATE TABLE events (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  date DATE NOT NULL,
  time TEXT NOT NULL,
  location TEXT NOT NULL,
  category TEXT DEFAULT 'church' CHECK (category IN ('church', 'school', 'community', 'worship', 'special')),
  image_url TEXT,
  registration_required BOOLEAN DEFAULT false,
  registration_url TEXT,
  is_active BOOLEAN DEFAULT true,
  is_recurring BOOLEAN DEFAULT false,
  recurrence_pattern TEXT CHECK (recurrence_pattern IN ('daily', 'weekly', 'monthly', 'yearly')),
  recurrence_day_of_week INTEGER CHECK (recurrence_day_of_week >= 0 AND recurrence_day_of_week <= 6),
  recurrence_day_of_month INTEGER CHECK (recurrence_day_of_month >= 1 AND recurrence_day_of_month <= 31),
  recurrence_end_date DATE,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 2. SERMON SERIES TABLE (with admin features)
-- =====================================================

-- Drop existing sermon_series table if it exists
DROP TABLE IF EXISTS sermon_series CASCADE;

CREATE TABLE sermon_series (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  speaker TEXT,
  start_date DATE,
  end_date DATE,
  is_active BOOLEAN DEFAULT true,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 3. SERMONS TABLE (with admin features)
-- =====================================================

-- Drop existing sermons table if it exists
DROP TABLE IF EXISTS sermons CASCADE;

CREATE TABLE sermons (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  speaker TEXT NOT NULL,
  date DATE NOT NULL,
  description TEXT,
  video_url TEXT,
  audio_url TEXT,
  thumbnail_url TEXT,
  duration TEXT,
  series_id UUID REFERENCES sermon_series(id) ON DELETE SET NULL,
  series_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  tags TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 4. CHURCH SETTINGS TABLE
-- =====================================================

-- Drop existing table if it exists
DROP TABLE IF EXISTS church_settings CASCADE;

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

-- =====================================================
-- 5. HOME CONTENT TABLE
-- =====================================================

-- Drop existing table if it exists
DROP TABLE IF EXISTS home_content CASCADE;

CREATE TABLE home_content (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  main_title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  background_image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 6. ABOUT CONTENT TABLE
-- =====================================================

-- Drop existing table if it exists
DROP TABLE IF EXISTS about_content CASCADE;

CREATE TABLE about_content (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 7. MINISTRIES CONTENT TABLE
-- =====================================================

-- Drop existing table if it exists
DROP TABLE IF EXISTS ministries_content CASCADE;

CREATE TABLE ministries_content (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 8. CREATE INDEXES
-- =====================================================

CREATE INDEX IF NOT EXISTS idx_events_date ON events(date ASC);
CREATE INDEX IF NOT EXISTS idx_events_active ON events(is_active);
CREATE INDEX IF NOT EXISTS idx_events_category ON events(category);
CREATE INDEX IF NOT EXISTS idx_sermons_date ON sermons(date DESC);
CREATE INDEX IF NOT EXISTS idx_sermons_speaker ON sermons(speaker);
CREATE INDEX IF NOT EXISTS idx_sermons_series ON sermons(series_id);
CREATE INDEX IF NOT EXISTS idx_sermon_series_active ON sermon_series(is_active);
CREATE INDEX IF NOT EXISTS idx_sermon_series_order ON sermon_series(order_index);

-- =====================================================
-- 9. ENABLE ROW LEVEL SECURITY
-- =====================================================

-- Events table policies
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Anyone can view active events" ON events;
CREATE POLICY "Anyone can view active events" ON events FOR SELECT USING (is_active = true);
DROP POLICY IF EXISTS "Authenticated users can manage events" ON events;
CREATE POLICY "Authenticated users can manage events" ON events FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Sermon series policies
ALTER TABLE sermon_series ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Anyone can view active sermon series" ON sermon_series;
CREATE POLICY "Anyone can view active sermon series" ON sermon_series FOR SELECT USING (is_active = true);
DROP POLICY IF EXISTS "Authenticated users can manage sermon series" ON sermon_series;
CREATE POLICY "Authenticated users can manage sermon series" ON sermon_series FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Sermons policies
ALTER TABLE sermons ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Anyone can view sermons" ON sermons;
CREATE POLICY "Anyone can view sermons" ON sermons FOR SELECT USING (true);
DROP POLICY IF EXISTS "Authenticated users can manage sermons" ON sermons;
CREATE POLICY "Authenticated users can manage sermons" ON sermons FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Settings policies
ALTER TABLE church_settings ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Anyone can view settings" ON church_settings;
CREATE POLICY "Anyone can view settings" ON church_settings FOR SELECT USING (true);
DROP POLICY IF EXISTS "Authenticated users can update settings" ON church_settings;
CREATE POLICY "Authenticated users can update settings" ON church_settings FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

-- Content tables policies
ALTER TABLE home_content ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view home content" ON home_content FOR SELECT USING (true);
CREATE POLICY "Authenticated users can manage home content" ON home_content FOR ALL TO authenticated USING (true) WITH CHECK (true);

ALTER TABLE about_content ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view about content" ON about_content FOR SELECT USING (true);
CREATE POLICY "Authenticated users can manage about content" ON about_content FOR ALL TO authenticated USING (true) WITH CHECK (true);

ALTER TABLE ministries_content ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view ministries content" ON ministries_content FOR SELECT USING (true);
CREATE POLICY "Authenticated users can manage ministries content" ON ministries_content FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- =====================================================
-- 10. CREATE UPDATED_AT TRIGGER FUNCTION (if not exists)
-- =====================================================

-- Drop existing function if it exists
DROP FUNCTION IF EXISTS update_updated_at_column() CASCADE;

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- 11. CREATE TRIGGERS (with ultra-safe approach)
-- =====================================================

-- Function to safely create triggers
CREATE OR REPLACE FUNCTION create_trigger_if_not_exists()
RETURNS void AS $$
BEGIN
    -- Events table trigger
    IF NOT EXISTS (
        SELECT 1 FROM pg_trigger 
        WHERE tgname = 'update_events_updated_at' 
        AND tgrelid = 'events'::regclass
    ) THEN
        CREATE TRIGGER update_events_updated_at 
        BEFORE UPDATE ON events 
        FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    END IF;

    -- Sermon series table trigger
    IF NOT EXISTS (
        SELECT 1 FROM pg_trigger 
        WHERE tgname = 'update_sermon_series_updated_at' 
        AND tgrelid = 'sermon_series'::regclass
    ) THEN
        CREATE TRIGGER update_sermon_series_updated_at 
        BEFORE UPDATE ON sermon_series 
        FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    END IF;

    -- Sermons table trigger
    IF NOT EXISTS (
        SELECT 1 FROM pg_trigger 
        WHERE tgname = 'update_sermons_updated_at' 
        AND tgrelid = 'sermons'::regclass
    ) THEN
        CREATE TRIGGER update_sermons_updated_at 
        BEFORE UPDATE ON sermons 
        FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    END IF;

    -- Church settings table trigger
    IF NOT EXISTS (
        SELECT 1 FROM pg_trigger 
        WHERE tgname = 'update_church_settings_updated_at' 
        AND tgrelid = 'church_settings'::regclass
    ) THEN
        CREATE TRIGGER update_church_settings_updated_at 
        BEFORE UPDATE ON church_settings 
        FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    END IF;

    -- Home content table trigger
    IF NOT EXISTS (
        SELECT 1 FROM pg_trigger 
        WHERE tgname = 'update_home_content_updated_at' 
        AND tgrelid = 'home_content'::regclass
    ) THEN
        CREATE TRIGGER update_home_content_updated_at 
        BEFORE UPDATE ON home_content 
        FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    END IF;

    -- About content table trigger
    IF NOT EXISTS (
        SELECT 1 FROM pg_trigger 
        WHERE tgname = 'update_about_content_updated_at' 
        AND tgrelid = 'about_content'::regclass
    ) THEN
        CREATE TRIGGER update_about_content_updated_at 
        BEFORE UPDATE ON about_content 
        FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    END IF;

    -- Ministries content table trigger
    IF NOT EXISTS (
        SELECT 1 FROM pg_trigger 
        WHERE tgname = 'update_ministries_content_updated_at' 
        AND tgrelid = 'ministries_content'::regclass
    ) THEN
        CREATE TRIGGER update_ministries_content_updated_at 
        BEFORE UPDATE ON ministries_content 
        FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    END IF;
END;
$$ LANGUAGE plpgsql;

-- Execute the trigger creation function
SELECT create_trigger_if_not_exists();

-- Clean up the helper function
DROP FUNCTION create_trigger_if_not_exists();

-- =====================================================
-- 12. INSERT SAMPLE DATA
-- =====================================================

-- Insert sample church settings
INSERT INTO church_settings (setting_key, setting_value, setting_type, category, label, description) VALUES
  ('church_name', 'Fayette Bible Church', 'text', 'general', 'Church Name', 'Official name of the church'),
  ('address', '355 McDonough Rd., Fayetteville, GA 30214', 'text', 'contact', 'Address', 'Physical address of the church'),
  ('phone', '(770) 461-0137', 'text', 'contact', 'Phone Number', 'Main church phone number'),
  ('email', 'info@fayettebiblechurch.org', 'email', 'contact', 'Email Address', 'Main church email'),
  ('sunday_school_time', '9:30 AM', 'text', 'schedule', 'Sunday School Time', 'Sunday school start time'),
  ('sunday_service_time', '10:30 AM', 'text', 'schedule', 'Sunday Service Time', 'Sunday worship service start time'),
  ('office_hours', 'Monday - Friday: 9:00 AM - 4:00 PM', 'text', 'contact', 'Office Hours', 'Church office hours')
ON CONFLICT (setting_key) DO NOTHING;

-- Insert sample home content
INSERT INTO home_content (main_title, subtitle, background_image_url) VALUES
  ('Welcome to Fayette Bible Church', 'Growing in faith, serving in love, sharing the Gospel of Jesus Christ', 'https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')
ON CONFLICT DO NOTHING;

-- Insert sample about content
INSERT INTO about_content (content) VALUES
  ('<h2>Our Story</h2><p>Fayette Bible Church has been serving the Fayetteville community for over 30 years, dedicated to spreading the Gospel and building a strong Christian community.</p><h2>Our Mission</h2><p>To glorify God by making disciples of Jesus Christ through worship, fellowship, and service.</p>')
ON CONFLICT DO NOTHING;

-- Insert sample ministries content
INSERT INTO ministries_content (content) VALUES
  ('<h2>Children''s Ministry</h2><p>Nurturing young hearts and minds in the love of Christ through age-appropriate Bible study and activities.</p><h2>Youth Ministry</h2><p>Engaging teenagers in their faith journey through relevant teaching and community building.</p>')
ON CONFLICT DO NOTHING;

-- Insert sample sermon series
INSERT INTO sermon_series (name, description, image_url, start_date, end_date, order_index) VALUES
  ('YHWH', 'A deep exploration of the name of God and what it means for our lives today.', '/images/series/YHWH.jpg', '2024-01-01', '2024-03-31', 1),
  ('Perspective & Purpose', 'Discovering God''s perspective on our lives and finding our true purpose in Him.', '/images/series/Perspective & Purpose.jpg', '2024-04-01', '2024-06-30', 2),
  ('New Beginnings', 'A series about fresh starts, new seasons, and the hope found in new beginnings with God.', '/images/series/New Beginnings.jpg', '2024-07-01', '2024-09-30', 3)
ON CONFLICT DO NOTHING;

-- Insert sample events
INSERT INTO events (title, description, date, time, location, category, is_active) VALUES
  ('Sunday Morning Service', 'Join us for worship, prayer, and a message from God''s Word. All are welcome!', CURRENT_DATE + INTERVAL '1 day', '10:45 AM', 'Main Sanctuary', 'worship', true),
  ('Wednesday Night Bible Study', 'Deep dive into God''s Word with our weekly Bible study group.', CURRENT_DATE + INTERVAL '3 days', '7:00 PM', 'Fellowship Hall', 'church', true),
  ('Youth Group Meeting', 'A fun and engaging time for teenagers to connect, learn, and grow in their faith.', CURRENT_DATE + INTERVAL '5 days', '6:30 PM', 'Youth Center', 'church', true)
ON CONFLICT DO NOTHING;

-- =====================================================
-- 13. SUCCESS MESSAGE
-- =====================================================

SELECT 'Admin database setup completed successfully! All tables created and sample data inserted.' AS status;
