-- Add speaker column to sermon_series table
-- Run this in your Supabase SQL Editor

-- Add the speaker column
ALTER TABLE sermon_series ADD COLUMN IF NOT EXISTS speaker TEXT;

-- Update existing series with speakers
UPDATE sermon_series SET speaker = 'Pastor Steven Brondyke' WHERE name = 'YHWH';
UPDATE sermon_series SET speaker = 'Pastor Steven Brondyke' WHERE name = 'Perspective & Purpose';
UPDATE sermon_series SET speaker = 'Pastor Steven Brondyke' WHERE name = 'New Beginnings';
UPDATE sermon_series SET speaker = 'Pastor Steven Brondyke' WHERE name = 'The Life of the Church';
UPDATE sermon_series SET speaker = 'Pastor Steven Brondyke' WHERE name = 'Emmanuel God With Us';
UPDATE sermon_series SET speaker = 'Pastor Steven Brondyke' WHERE name = 'Fathers Day';
UPDATE sermon_series SET speaker = 'Jim Diehl' WHERE name = 'Guest Speaker- Jim Diehl';
UPDATE sermon_series SET speaker = 'Pastor Chris Hanners' WHERE name = 'History in the Making';
UPDATE sermon_series SET speaker = 'Pastor Steven Brondyke' WHERE name = 'Marks of a True Christian';
UPDATE sermon_series SET speaker = 'Pastor Steven Brondyke' WHERE name = 'The Life of Joseph';
UPDATE sermon_series SET speaker = 'Pastor Steven Brondyke' WHERE name = 'Mother''s Day';
UPDATE sermon_series SET speaker = 'Pastor Steven Brondyke' WHERE name = 'A Baby Changes Everything';
UPDATE sermon_series SET speaker = 'Pastor Steven Brondyke' WHERE name = 'Resurrection Sunday';
UPDATE sermon_series SET speaker = 'Pastor Steven Brondyke' WHERE name = 'Palm Sunday';

-- Verify the updates
SELECT name, speaker, start_date, end_date FROM sermon_series ORDER BY order_index;
