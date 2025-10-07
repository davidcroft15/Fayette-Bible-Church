-- Add real sermon data with actual YouTube URLs
-- First, get the series IDs (run this first to get the actual IDs):
-- SELECT id, name FROM sermon_series ORDER BY order_index;

-- YHWH series with actual YouTube URLs
INSERT INTO sermons (title, speaker, date, description, video_url, series_id, series_order) VALUES
  ('YHWH #1', 'Pastor Steven Brondyke', '2024-01-07', 'The first message in our YHWH series exploring the name of God.', 'https://www.youtube.com/watch?v=6OH8wJ7Kdg', (SELECT id FROM sermon_series WHERE name = 'YHWH'), 1),
  ('YHWH #2', 'Pastor Steven Brondyke', '2024-01-14', 'The second message in our YHWH series.', 'https://www.youtube.com/watch?v=__8j-qb3xL4o', (SELECT id FROM sermon_series WHERE name = 'YHWH'), 2),
  ('YHWH #3', 'Pastor Steven Brondyke', '2024-01-21', 'The third message in our YHWH series.', 'https://www.youtube.com/watch?v=00sponsd8E7E', (SELECT id FROM sermon_series WHERE name = 'YHWH'), 3),
  ('YHWH #4', 'Pastor Steven Brondyke', '2024-01-28', 'The fourth message in our YHWH series.', 'https://www.youtube.com/watch?v=J-M7RZwsFQ', (SELECT id FROM sermon_series WHERE name = 'YHWH'), 4),
  ('YHWH #5', 'Pastor Steven Brondyke', '2024-02-04', 'The fifth message in our YHWH series.', 'https://www.youtube.com/watch?v=J_WwCanO0yM', (SELECT id FROM sermon_series WHERE name = 'YHWH'), 5),
  ('YHWH #6', 'Pastor Steven Brondyke', '2024-02-11', 'The sixth message in our YHWH series.', 'https://www.youtube.com/watch?v=OHaI8Mg4ORk', (SELECT id FROM sermon_series WHERE name = 'YHWH'), 6);

-- Example for Perspective & Purpose series (replace with actual YouTube URLs when available):
INSERT INTO sermons (title, speaker, date, description, video_url, series_id, series_order) VALUES
  ('Perspective & Purpose #1', 'Pastor Steven Brondyke', '2024-04-07', 'The first message in our Perspective & Purpose series.', 'YOUR_YOUTUBE_URL_6', (SELECT id FROM sermon_series WHERE name = 'Perspective & Purpose'), 1),
  ('Perspective & Purpose #2', 'Pastor Steven Brondyke', '2024-04-14', 'The second message in our Perspective & Purpose series.', 'YOUR_YOUTUBE_URL_7', (SELECT id FROM sermon_series WHERE name = 'Perspective & Purpose'), 2),
  ('Perspective & Purpose #3', 'Pastor Steven Brondyke', '2024-04-21', 'The third message in our Perspective & Purpose series.', 'YOUR_YOUTUBE_URL_8', (SELECT id FROM sermon_series WHERE name = 'Perspective & Purpose'), 3);

-- Continue this pattern for each series...
-- Just change the series name and add your YouTube URLs
