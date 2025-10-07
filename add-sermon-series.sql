-- Add all 14 sermon series to the database
-- Run this in your Supabase SQL Editor

INSERT INTO sermon_series (name, description, image_url, start_date, end_date, order_index) VALUES
  ('YHWH', 'A deep exploration of the name of God and what it means for our lives today.', 'https://drqgspfhpdimzegrkhmo.supabase.co/storage/v1/object/public/sermon-series-images/YHWH.jpg', '2024-01-01', '2024-03-31', 1),
  ('Perspective & Purpose', 'Discovering God''s perspective on our lives and finding our true purpose in Him.', 'https://drqgspfhpdimzegrkhmo.supabase.co/storage/v1/object/public/sermon-series-images/Perspective & Purpose.jpg', '2024-04-01', '2024-06-30', 2),
  ('New Beginnings', 'A series about fresh starts, new seasons, and the hope found in new beginnings with God.', 'https://drqgspfhpdimzegrkhmo.supabase.co/storage/v1/object/public/sermon-series-images/New Beginnings.jpg', '2024-07-01', '2024-09-30', 3),
  ('The Life of the Church', 'Exploring what it means to be the body of Christ and live in authentic Christian community.', 'https://drqgspfhpdimzegrkhmo.supabase.co/storage/v1/object/public/sermon-series-images/The Life of the Church.jpg', '2024-10-01', '2024-12-31', 4),
  ('Emmanuel God With Us', 'A Christmas series celebrating the incarnation and what it means that God is with us.', 'https://drqgspfhpdimzegrkhmo.supabase.co/storage/v1/object/public/sermon-series-images/Emmanuel God With Us.jpg', '2024-12-01', '2024-12-31', 5),
  ('Fathers Day', 'Honoring fathers and the important role they play in our lives and families.', 'https://drqgspfhpdimzegrkhmo.supabase.co/storage/v1/object/public/sermon-series-images/Fathers Day.jpg', '2024-06-16', '2024-06-16', 6),
  ('Guest Speaker- Jim Diehl', 'A special message from our guest speaker Jim Diehl.', 'https://drqgspfhpdimzegrkhmo.supabase.co/storage/v1/object/public/sermon-series-images/Guest Speaker- Jim Diehl.jpg', '2024-05-01', '2024-05-01', 7),
  ('History in the Making', 'A study of the book of Daniel and how God works through history.', 'https://drqgspfhpdimzegrkhmo.supabase.co/storage/v1/object/public/sermon-series-images/History in the Making.jpg', '2024-02-01', '2024-04-30', 8),
  ('Marks of a True Christian', 'Exploring the characteristics that define authentic Christian living.', 'https://drqgspfhpdimzegrkhmo.supabase.co/storage/v1/object/public/sermon-series-images/Marks of a True Christian.jpg', '2024-08-01', '2024-10-31', 9),
  ('The Life of Joseph', 'Learning from Joseph''s journey of faith, forgiveness, and God''s providence.', 'https://drqgspfhpdimzegrkhmo.supabase.co/storage/v1/object/public/sermon-series-images/The Life of Joseph.jpg', '2024-03-01', '2024-05-31', 10),
  ('Mother''s Day', 'Celebrating mothers and the love, sacrifice, and wisdom they bring to our lives.', 'https://drqgspfhpdimzegrkhmo.supabase.co/storage/v1/object/public/sermon-series-images/Mother''s Day.jpg', '2024-05-12', '2024-05-12', 11),
  ('A Baby Changes Everything', 'A Christmas series about how the birth of Jesus changed everything.', 'https://drqgspfhpdimzegrkhmo.supabase.co/storage/v1/object/public/sermon-series-images/A Baby Changes Everything.jpg', '2024-12-01', '2024-12-25', 12),
  ('Resurrection Sunday', 'Celebrating the resurrection of Jesus Christ and the hope it brings.', 'https://drqgspfhpdimzegrkhmo.supabase.co/storage/v1/object/public/sermon-series-images/Resurrection Sunday.jpg', '2024-03-31', '2024-03-31', 13),
  ('Palm Sunday', 'Remembering Jesus'' triumphal entry into Jerusalem and the beginning of Holy Week.', 'https://drqgspfhpdimzegrkhmo.supabase.co/storage/v1/object/public/sermon-series-images/Palm Sunday.jpg', '2024-03-24', '2024-03-24', 14);

-- Verify the data was inserted
SELECT name, image_url, start_date, end_date, order_index FROM sermon_series ORDER BY order_index;
