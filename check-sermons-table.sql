-- Check the structure of your existing sermons table
-- Run this in your Supabase SQL Editor

-- Check table structure
SELECT column_name, data_type, is_nullable, column_default
FROM information_schema.columns 
WHERE table_name = 'sermons' 
ORDER BY ordinal_position;

-- Check if there are any existing records
SELECT COUNT(*) as total_sermons FROM sermons;

-- Check sample data if any exists
SELECT * FROM sermons LIMIT 5;
