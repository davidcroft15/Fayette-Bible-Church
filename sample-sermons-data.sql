-- Sample sermons data for the YHWH series
-- Replace with your actual sermon data

-- First, get the series ID for YHWH
-- You'll need to run this query first to get the series ID:
-- SELECT id FROM sermon_series WHERE name = 'YHWH';

-- Then insert sermons (replace 'SERIES_ID_HERE' with the actual ID)
INSERT INTO sermons (title, speaker, date_preached, description, youtube_url, series_id, series_order) VALUES
  ('The Name Above All Names', 'Pastor Steven Brondyke', '2024-01-07', 'Exploring the significance of God''s name YHWH and what it reveals about His character.', 'https://www.youtube.com/watch?v=YOUR_VIDEO_ID_1', 'SERIES_ID_HERE', 1),
  ('I Am Who I Am', 'Pastor Steven Brondyke', '2024-01-14', 'Understanding the eternal nature of God and His unchanging character throughout history.', 'https://www.youtube.com/watch?v=YOUR_VIDEO_ID_2', 'SERIES_ID_HERE', 2),
  ('The Power of His Name', 'Pastor Steven Brondyke', '2024-01-21', 'Discovering the power and authority that comes from knowing and calling on God''s name.', 'https://www.youtube.com/watch?v=YOUR_VIDEO_ID_3', 'SERIES_ID_HERE', 3),
  ('YHWH Our Provider', 'Pastor Steven Brondyke', '2024-01-28', 'Learning how God provides for His people and what it means to trust in His provision.', 'https://www.youtube.com/watch?v=YOUR_VIDEO_ID_4', 'SERIES_ID_HERE', 4),
  ('YHWH Our Healer', 'Pastor Steven Brondyke', '2024-02-04', 'Understanding God as our healer and the restoration He brings to our lives.', 'https://www.youtube.com/watch?v=YOUR_VIDEO_ID_5', 'SERIES_ID_HERE', 5);

-- Repeat this pattern for each series you want to add sermons to
-- Just change the series name and get the corresponding series_id
