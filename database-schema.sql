-- Fayette Bible Church Database Schema
-- Run this in your Supabase SQL Editor

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create sermon_series table
CREATE TABLE IF NOT EXISTS sermon_series (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  start_date DATE,
  end_date DATE,
  is_active BOOLEAN DEFAULT TRUE,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create sermons table
CREATE TABLE IF NOT EXISTS sermons (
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
  tags TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create events table
CREATE TABLE IF NOT EXISTS events (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  date DATE NOT NULL,
  time TEXT NOT NULL,
  location TEXT NOT NULL,
  image_url TEXT,
  category TEXT CHECK (category IN ('church', 'school', 'community')) NOT NULL,
  registration_required BOOLEAN DEFAULT FALSE,
  registration_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create leadership table
CREATE TABLE IF NOT EXISTS leadership (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  bio TEXT,
  image_url TEXT,
  email TEXT,
  phone TEXT,
  order_index INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create contact_messages table
CREATE TABLE IF NOT EXISTS contact_messages (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT CHECK (status IN ('new', 'read', 'replied', 'archived')) DEFAULT 'new',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create school_programs table
CREATE TABLE IF NOT EXISTS school_programs (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  age_range TEXT NOT NULL,
  description TEXT NOT NULL,
  features TEXT[],
  tuition TEXT,
  image_url TEXT,
  order_index INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create storage buckets
INSERT INTO storage.buckets (id, name, public) VALUES 
  ('sermons', 'sermons', true),
  ('events', 'events', true),
  ('leadership', 'leadership', true),
  ('school', 'school', true)
ON CONFLICT (id) DO NOTHING;

-- Create RLS policies for public access
ALTER TABLE sermon_series ENABLE ROW LEVEL SECURITY;
ALTER TABLE sermons ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE leadership ENABLE ROW LEVEL SECURITY;
ALTER TABLE school_programs ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Allow public read access to sermon series" ON sermon_series;
DROP POLICY IF EXISTS "Allow public read access to sermons" ON sermons;
DROP POLICY IF EXISTS "Allow public read access to events" ON events;
DROP POLICY IF EXISTS "Allow public read access to leadership" ON leadership;
DROP POLICY IF EXISTS "Allow public read access to school programs" ON school_programs;
DROP POLICY IF EXISTS "Allow public insert access to contact messages" ON contact_messages;

-- Allow public read access to sermon series
CREATE POLICY "Allow public read access to sermon series" ON sermon_series
  FOR SELECT USING (is_active = true);

-- Allow public read access to sermons
CREATE POLICY "Allow public read access to sermons" ON sermons
  FOR SELECT USING (true);

-- Allow public read access to events
CREATE POLICY "Allow public read access to events" ON events
  FOR SELECT USING (true);

-- Allow public read access to leadership
CREATE POLICY "Allow public read access to leadership" ON leadership
  FOR SELECT USING (is_active = true);

-- Allow public read access to school programs
CREATE POLICY "Allow public read access to school programs" ON school_programs
  FOR SELECT USING (is_active = true);

-- Allow public insert access to contact messages
CREATE POLICY "Allow public insert access to contact messages" ON contact_messages
  FOR INSERT WITH CHECK (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_sermons_date ON sermons(date DESC);
CREATE INDEX IF NOT EXISTS idx_sermons_speaker ON sermons(speaker);
CREATE INDEX IF NOT EXISTS idx_events_date ON events(date ASC);
CREATE INDEX IF NOT EXISTS idx_events_category ON events(category);
CREATE INDEX IF NOT EXISTS idx_leadership_order ON leadership(order_index ASC);
CREATE INDEX IF NOT EXISTS idx_school_programs_order ON school_programs(order_index ASC);

-- Add missing columns to existing sermons table
ALTER TABLE sermons ADD COLUMN IF NOT EXISTS series_id UUID REFERENCES sermon_series(id) ON DELETE SET NULL;
ALTER TABLE sermons ADD COLUMN IF NOT EXISTS series_order INTEGER DEFAULT 0;

-- Insert sample sermon series
INSERT INTO sermon_series (name, description, image_url, start_date, end_date, order_index) VALUES
  ('YHWH', 'A deep exploration of the name of God and what it means for our lives today.', '/images/series/YHWH.jpg', '2024-01-01', '2024-03-31', 1),
  ('Perspective & Purpose', 'Discovering God''s perspective on our lives and finding our true purpose in Him.', '/images/series/Perspective & Purpose.jpg', '2024-04-01', '2024-06-30', 2),
  ('New Beginnings', 'A series about fresh starts, new seasons, and the hope found in new beginnings with God.', '/images/series/New Beginnings.jpg', '2024-07-01', '2024-09-30', 3),
  ('The Life of the Church', 'Exploring what it means to be the body of Christ and live in authentic Christian community.', '/images/series/The Life of the Church.jpg', '2024-10-01', '2024-12-31', 4),
  ('Emmanuel God With Us', 'A Christmas series celebrating the incarnation and what it means that God is with us.', '/images/series/Emmanuel God With Us.jpg', '2024-12-01', '2024-12-31', 5);

-- Insert sample sermons
INSERT INTO sermons (title, speaker, date, description, video_url, duration, series_id, series_order, tags) VALUES
  ('The Name Above All Names', 'Pastor Steven Brondyke', '2024-01-07', 'Exploring the significance of God''s name YHWH and what it reveals about His character.', 'https://www.youtube.com/watch?v=example1', '45:30', (SELECT id FROM sermon_series WHERE name = 'YHWH'), 1, ARRAY['God', 'Name', 'Character']),
  ('I Am Who I Am', 'Pastor Chris Hanners', '2024-01-14', 'Understanding the eternal nature of God and His unchanging character throughout history.', 'https://www.youtube.com/watch?v=example2', '42:15', (SELECT id FROM sermon_series WHERE name = 'YHWH'), 2, ARRAY['Eternal', 'Unchanging', 'Identity']),
  ('Finding Your Purpose', 'Pastor Steven Brondyke', '2024-04-07', 'Discovering God''s unique purpose for your life and how to align with His plan.', 'https://www.youtube.com/watch?v=example3', '38:45', (SELECT id FROM sermon_series WHERE name = 'Perspective & Purpose'), 1, ARRAY['Purpose', 'Calling', 'Vision']),
  ('A Fresh Start', 'Pastor Chris Hanners', '2024-07-07', 'Embracing new beginnings and the hope found in God''s grace and mercy.', 'https://www.youtube.com/watch?v=example4', '48:20', (SELECT id FROM sermon_series WHERE name = 'New Beginnings'), 1, ARRAY['New Beginnings', 'Hope', 'Grace']),
  ('The Body of Christ', 'Pastor Steven Brondyke', '2024-10-07', 'Understanding our role as members of the body of Christ and living in unity.', 'https://www.youtube.com/watch?v=example5', '44:10', (SELECT id FROM sermon_series WHERE name = 'The Life of the Church'), 1, ARRAY['Church', 'Community', 'Unity']);

INSERT INTO events (title, description, date, time, location, category, registration_required) VALUES
  ('Sunday Morning Service', 'Join us for worship, prayer, and fellowship as we gather together to praise God.', '2024-01-28', '10:00 AM', 'Main Sanctuary', 'church', false),
  ('Youth Group Meeting', 'A fun and engaging time for teenagers to connect, learn, and grow in their faith.', '2024-01-30', '7:00 PM', 'Youth Center', 'church', false),
  ('Community Outreach', 'Help us serve our community through various outreach activities and volunteer opportunities.', '2024-02-03', '9:00 AM', 'Downtown Fayette', 'community', true),
  ('School Open House', 'Learn about our Christian education program and meet our teachers and staff.', '2024-02-10', '2:00 PM', 'School Building', 'school', true);

INSERT INTO leadership (name, role, bio, order_index) VALUES
  ('Pastor John Smith', 'Senior Pastor', 'Pastor John has been serving our congregation for over 20 years, bringing wisdom and compassion to his ministry.', 1),
  ('Pastor Sarah Johnson', 'Associate Pastor', 'Pastor Sarah leads our youth and family ministries, helping families grow together in faith.', 2),
  ('Dr. Michael Davis', 'School Principal', 'Dr. Davis brings over 15 years of educational experience to our Christian school program.', 3);

INSERT INTO school_programs (name, age_range, description, features, tuition, order_index) VALUES
  ('Pre-Kindergarten', '3-4 years', 'A nurturing environment where young children learn through play and discovery.', ARRAY['Small class sizes', 'Christian values', 'Play-based learning', 'Social development'], 'Contact for pricing', 1),
  ('Elementary School', 'K-5th Grade', 'Building strong academic foundations with Christian character development.', ARRAY['Core subjects', 'Bible study', 'Art & music', 'Physical education'], 'Contact for pricing', 2),
  ('Middle School', '6th-8th Grade', 'Preparing students for high school with rigorous academics and spiritual growth.', ARRAY['Advanced courses', 'Leadership opportunities', 'Sports programs', 'Community service'], 'Contact for pricing', 3),
  ('High School', '9th-12th Grade', 'College preparation with a focus on Christian worldview and character.', ARRAY['College prep', 'AP courses', 'Extracurriculars', 'Mentorship programs'], 'Contact for pricing', 4);
