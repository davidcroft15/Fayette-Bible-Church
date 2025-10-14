-- Create tables for Ministries Content Management
-- Run this in your Supabase SQL Editor

-- =====================================================
-- MINISTRIES PAGES TABLE
-- =====================================================

DROP TABLE IF EXISTS ministries_pages CASCADE;

CREATE TABLE ministries_pages (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  page_key TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT,
  hero_image_url TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default ministry pages
INSERT INTO ministries_pages (page_key, title, subtitle, hero_image_url) VALUES
  ('church', 'Church Ministry', 'Join us for worship, fellowship, and spiritual growth in our Sunday services', 'https://images.unsplash.com/photo-1507692049790-de58290a4334?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80'),
  ('school', 'Grace Christian Academy', 'Providing excellence in Christian education as an extension of the Christian home', 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80'),
  ('youth_children', 'Youth & Children', 'Nurturing the next generation through engaging programs, Bible studies, and meaningful fellowship', 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80');

-- =====================================================
-- CHURCH SCHEDULE TABLE
-- =====================================================

DROP TABLE IF EXISTS church_schedule CASCADE;

CREATE TABLE church_schedule (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  time TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  current_topic TEXT,
  location TEXT,
  leader TEXT,
  order_index INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default Sunday schedule
INSERT INTO church_schedule (time, title, description, current_topic, location, leader, order_index) VALUES
  ('9:45 AM - 10:30 AM', 'Sunday School', 'Join us for an in-depth study of God''s Word before our main service. This is a time for deeper learning and discussion.', 'Currently studying: The Book of Revelation', 'Main Sanctuary', 'Pastor Steven Brondyke', 1),
  ('10:45 AM - 12:00 PM', 'Sunday Worship Service', 'Our main worship service featuring inspiring music, prayer, and a message from God''s Word.', 'Current Series: YHWH - The Name of God', 'Main Sanctuary', 'Pastor Steven Brondyke', 2);

-- =====================================================
-- MINISTRIES PROGRAMS TABLE (for Youth/Children/School)
-- =====================================================

DROP TABLE IF EXISTS ministries_programs CASCADE;

CREATE TABLE ministries_programs (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  ministry_key TEXT NOT NULL,
  category TEXT NOT NULL,
  title TEXT NOT NULL,
  time TEXT,
  description TEXT,
  icon TEXT DEFAULT 'BookOpen',
  order_index INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert Youth programs
INSERT INTO ministries_programs (ministry_key, category, title, time, description, icon, order_index) VALUES
  ('youth_children', 'youth', 'Youth Bible Study', 'Wednesdays, 7:00 PM', 'In-depth Bible study for teenagers, fostering spiritual growth and discussion.', 'BookOpen', 1),
  ('youth_children', 'youth', 'Youth Group Activities', 'Monthly', 'Fun social events, outings, and service projects for youth to connect and build community.', 'Users', 2),
  ('youth_children', 'youth', 'Mentorship Program', 'Ongoing', 'Connecting youth with adult mentors for guidance and support in their faith journey.', 'Heart', 3);

-- Insert Children programs
INSERT INTO ministries_programs (ministry_key, category, title, time, description, icon, order_index) VALUES
  ('youth_children', 'children', 'Sunday School', 'Sundays, 9:30 AM', 'Age-appropriate Bible lessons and activities for children up to 5th grade.', 'BookOpen', 1),
  ('youth_children', 'children', 'Children''s Church', 'Sundays, 10:30 AM', 'Engaging worship and Bible teaching tailored for younger children during the main service.', 'Heart', 2),
  ('youth_children', 'children', 'Kids Club', 'Tuesdays, 4:00 PM', 'After-school program with games, crafts, and Bible stories for elementary-aged kids.', 'Star', 3);

-- Insert School programs
INSERT INTO ministries_programs (ministry_key, category, title, time, description, icon, order_index) VALUES
  ('school', 'academic', 'Pre-School (K3-K4)', '', 'Nurturing young minds with foundational learning in a loving Christian environment.', 'Heart', 1),
  ('school', 'academic', 'Elementary (K5-5th Grade)', '', 'Comprehensive curriculum focusing on academic excellence and spiritual development.', 'BookOpen', 2),
  ('school', 'academic', 'Middle & High School (6th-12th Grade)', '', 'College-preparatory education with a strong emphasis on Christian values and leadership.', 'GraduationCap', 3);

-- =====================================================
-- MINISTRIES CONTENT SECTIONS
-- =====================================================

DROP TABLE IF EXISTS ministries_content CASCADE;

CREATE TABLE ministries_content (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  ministry_key TEXT NOT NULL,
  section_key TEXT NOT NULL,
  content TEXT NOT NULL,
  order_index INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(ministry_key, section_key)
);

-- Insert school content
INSERT INTO ministries_content (ministry_key, section_key, content, order_index) VALUES
  ('school', 'description', 'Grace Christian Academy is a fully accredited, K3-12 academy accredited by the Georgia Association of Christian Schools and the American Association of Christian Schools. Our passion is simple: we strive to provide an academically rigorous, college-preparatory education in a distinctly Christian environment.', 1),
  ('school', 'mission', 'Providing excellence in Christian education as an extension of the Christian home.', 2),
  ('school', 'website', 'https://gracechristian.info/', 3),
  ('school', 'address', '355 McDonough Road, Fayetteville, GA 30214', 4),
  ('school', 'phone', '(770) 461-0137', 5);

-- =====================================================
-- ENABLE ROW LEVEL SECURITY
-- =====================================================

ALTER TABLE ministries_pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE church_schedule ENABLE ROW LEVEL SECURITY;
ALTER TABLE ministries_programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE ministries_content ENABLE ROW LEVEL SECURITY;

-- Policies: Anyone can view
CREATE POLICY "Anyone can view ministries pages" ON ministries_pages FOR SELECT TO public USING (is_active = true);
CREATE POLICY "Anyone can view church schedule" ON church_schedule FOR SELECT TO public USING (is_active = true);
CREATE POLICY "Anyone can view programs" ON ministries_programs FOR SELECT TO public USING (is_active = true);
CREATE POLICY "Anyone can view content" ON ministries_content FOR SELECT TO public USING (is_active = true);

-- Policies: Authenticated users can manage
CREATE POLICY "Authenticated users can manage pages" ON ministries_pages FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Authenticated users can manage schedule" ON church_schedule FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Authenticated users can manage programs" ON ministries_programs FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Authenticated users can manage content" ON ministries_content FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- =====================================================
-- TRIGGERS
-- =====================================================

DROP TRIGGER IF EXISTS update_ministries_pages_updated_at ON ministries_pages;
CREATE TRIGGER update_ministries_pages_updated_at
    BEFORE UPDATE ON ministries_pages
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_church_schedule_updated_at ON church_schedule;
CREATE TRIGGER update_church_schedule_updated_at
    BEFORE UPDATE ON church_schedule
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_ministries_programs_updated_at ON ministries_programs;
CREATE TRIGGER update_ministries_programs_updated_at
    BEFORE UPDATE ON ministries_programs
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_ministries_content_updated_at ON ministries_content;
CREATE TRIGGER update_ministries_content_updated_at
    BEFORE UPDATE ON ministries_content
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- SUCCESS MESSAGE
-- =====================================================
SELECT 'Ministries content tables created successfully!' AS status;

