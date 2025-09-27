-- Create the elevator_parts table
CREATE TABLE IF NOT EXISTS elevator_parts (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    price TEXT NOT NULL,
    link TEXT NOT NULL,
    source TEXT NOT NULL,
    brand TEXT,
    part_number TEXT,
    description TEXT,
    image_url TEXT,
    search_query TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_elevator_parts_search_query ON elevator_parts(search_query);
CREATE INDEX IF NOT EXISTS idx_elevator_parts_title ON elevator_parts USING gin(to_tsvector('english', title));
CREATE INDEX IF NOT EXISTS idx_elevator_parts_brand ON elevator_parts(brand);
CREATE INDEX IF NOT EXISTS idx_elevator_parts_source ON elevator_parts(source);
CREATE INDEX IF NOT EXISTS idx_elevator_parts_created_at ON elevator_parts(created_at DESC);

-- Create a full-text search index
CREATE INDEX IF NOT EXISTS idx_elevator_parts_fulltext ON elevator_parts USING gin(
    to_tsvector('english', 
        COALESCE(title, '') || ' ' || 
        COALESCE(brand, '') || ' ' || 
        COALESCE(part_number, '') || ' ' || 
        COALESCE(description, '')
    )
);

-- Enable Row Level Security (RLS)
ALTER TABLE elevator_parts ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows all operations (you can modify this based on your needs)
CREATE POLICY "Allow all operations on elevator_parts" ON elevator_parts
    FOR ALL USING (true);

-- Create a function to clean up old records (optional)
CREATE OR REPLACE FUNCTION cleanup_old_parts()
RETURNS void AS $$
BEGIN
    DELETE FROM elevator_parts 
    WHERE created_at < NOW() - INTERVAL '30 days';
END;
$$ LANGUAGE plpgsql;

-- Create a scheduled job to clean up old records (runs daily)
SELECT cron.schedule(
    'cleanup-old-parts',
    '0 2 * * *', -- Daily at 2 AM
    'SELECT cleanup_old_parts();'
);

-- Create a view for popular searches
CREATE OR REPLACE VIEW popular_searches AS
SELECT 
    search_query,
    COUNT(*) as search_count,
    MAX(created_at) as last_searched
FROM elevator_parts
WHERE search_query IS NOT NULL
GROUP BY search_query
ORDER BY search_count DESC, last_searched DESC;

-- Create a view for source statistics
CREATE OR REPLACE VIEW source_stats AS
SELECT 
    source,
    COUNT(*) as total_parts,
    COUNT(DISTINCT search_query) as unique_searches,
    AVG(CAST(REPLACE(REPLACE(price, '$', ''), ',', '') AS DECIMAL)) as avg_price
FROM elevator_parts
WHERE price ~ '^[\$]?[0-9,]+\.?[0-9]*$'
GROUP BY source
ORDER BY total_parts DESC; 