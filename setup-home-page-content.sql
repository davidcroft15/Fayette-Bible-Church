-- Create tables for Home Page Content Management
-- Run this in your Supabase SQL Editor

-- =====================================================
-- HOME HERO SECTION TABLE
-- =====================================================

DROP TABLE IF EXISTS home_hero CASCADE;

CREATE TABLE home_hero (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  main_title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  background_image_url TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default hero content
INSERT INTO home_hero (main_title, subtitle, background_image_url) VALUES
  ('Fayette Bible Church', 'A community of believers growing in faith, hope, and love. Join us as we worship, learn, and serve together.', '/images/bible-cross-background.jpg');

-- =====================================================
-- HOME MISSION SECTION TABLE
-- =====================================================

DROP TABLE IF EXISTS home_mission CASCADE;

CREATE TABLE home_mission (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  section_title TEXT NOT NULL DEFAULT 'Our Mission',
  mission_text TEXT NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default mission content
INSERT INTO home_mission (mission_text) VALUES
  ('To create a welcoming community where people can grow in their relationship with God, connect with others, and make a positive impact in our world through faith, hope, and love.');

-- =====================================================
-- HOME MISSION PILLARS TABLE
-- =====================================================

DROP TABLE IF EXISTS home_mission_pillars CASCADE;

CREATE TABLE home_mission_pillars (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT DEFAULT 'Heart',
  color_scheme TEXT DEFAULT 'primary',
  order_index INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default mission pillars
INSERT INTO home_mission_pillars (title, description, icon, color_scheme, order_index) VALUES
  ('Faith', 'Growing deeper in our relationship with God', 'Heart', 'primary', 1),
  ('Community', 'Building meaningful relationships with others', 'Users', 'accent', 2),
  ('Growth', 'Learning and growing together in Christ', 'BookOpen', 'secondary', 3);

-- =====================================================
-- HOME WELCOME CARDS TABLE
-- =====================================================

DROP TABLE IF EXISTS home_welcome_cards CASCADE;

CREATE TABLE home_welcome_cards (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  link_url TEXT NOT NULL,
  link_text TEXT DEFAULT 'Learn More',
  icon TEXT DEFAULT 'Church',
  color_scheme TEXT DEFAULT 'primary',
  order_index INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default welcome cards
INSERT INTO home_welcome_cards (title, description, link_url, link_text, icon, color_scheme, order_index) VALUES
  ('About Us', 'Learn about our church history, mission, and values that guide our community.', '/about', 'Learn More', 'Church', 'primary', 1),
  ('Grace Christian Academy', 'Discover our K3-12 Christian school providing excellence in education.', '/ministries/school', 'Visit School', 'School', 'accent', 2),
  ('Our Ministries', 'Explore our various ministries for all ages and stages of life.', '/ministries', 'Explore', 'Users', 'secondary', 3);

-- =====================================================
-- HOME CTA (CALL TO ACTION) TABLE
-- =====================================================

DROP TABLE IF EXISTS home_cta CASCADE;

CREATE TABLE home_cta (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  primary_button_text TEXT DEFAULT 'Plan Your Visit',
  primary_button_url TEXT DEFAULT '/contact',
  secondary_button_text TEXT,
  secondary_button_url TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default CTA
INSERT INTO home_cta (title, description, primary_button_text, primary_button_url, secondary_button_text, secondary_button_url) VALUES
  ('Ready to Join Us?', 'We''d love to welcome you to our church family. Come experience the warmth of our community and the depth of our faith.', 'Plan Your Visit', '/contact', 'View Events', '/events');

-- =====================================================
-- ENABLE ROW LEVEL SECURITY
-- =====================================================

ALTER TABLE home_hero ENABLE ROW LEVEL SECURITY;
ALTER TABLE home_mission ENABLE ROW LEVEL SECURITY;
ALTER TABLE home_mission_pillars ENABLE ROW LEVEL SECURITY;
ALTER TABLE home_welcome_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE home_cta ENABLE ROW LEVEL SECURITY;

-- Policies: Anyone can view active content
CREATE POLICY "Anyone can view home hero" ON home_hero FOR SELECT TO public USING (is_active = true);
CREATE POLICY "Anyone can view home mission" ON home_mission FOR SELECT TO public USING (is_active = true);
CREATE POLICY "Anyone can view mission pillars" ON home_mission_pillars FOR SELECT TO public USING (is_active = true);
CREATE POLICY "Anyone can view welcome cards" ON home_welcome_cards FOR SELECT TO public USING (is_active = true);
CREATE POLICY "Anyone can view home cta" ON home_cta FOR SELECT TO public USING (is_active = true);

-- Policies: Authenticated users can manage
CREATE POLICY "Authenticated users can manage hero" ON home_hero FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Authenticated users can manage mission" ON home_mission FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Authenticated users can manage pillars" ON home_mission_pillars FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Authenticated users can manage cards" ON home_welcome_cards FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Authenticated users can manage cta" ON home_cta FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- =====================================================
-- TRIGGERS
-- =====================================================

DROP TRIGGER IF EXISTS update_home_hero_updated_at ON home_hero;
CREATE TRIGGER update_home_hero_updated_at
    BEFORE UPDATE ON home_hero
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_home_mission_updated_at ON home_mission;
CREATE TRIGGER update_home_mission_updated_at
    BEFORE UPDATE ON home_mission
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_home_mission_pillars_updated_at ON home_mission_pillars;
CREATE TRIGGER update_home_mission_pillars_updated_at
    BEFORE UPDATE ON home_mission_pillars
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_home_welcome_cards_updated_at ON home_welcome_cards;
CREATE TRIGGER update_home_welcome_cards_updated_at
    BEFORE UPDATE ON home_welcome_cards
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_home_cta_updated_at ON home_cta;
CREATE TRIGGER update_home_cta_updated_at
    BEFORE UPDATE ON home_cta
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- SUCCESS MESSAGE
-- =====================================================
SELECT 'Home page content tables created successfully!' AS status;

