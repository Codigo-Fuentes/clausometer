-- Single row table for global counter
CREATE TABLE spirit_meter (
  id INTEGER PRIMARY KEY DEFAULT 1,
  count INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert initial row
INSERT INTO spirit_meter (id, count) VALUES (1, 0);

-- Enable Realtime for this table
ALTER PUBLICATION supabase_realtime ADD TABLE spirit_meter;

-- Create a function for atomic increment (better for concurrent updates)
CREATE OR REPLACE FUNCTION increment_spirit_count()
RETURNS TABLE(new_count INTEGER, new_level INTEGER) AS $$
DECLARE
  current_count INTEGER;
  updated_count INTEGER;
BEGIN
  -- Atomic update with row lock
  UPDATE spirit_meter
  SET count = count + 1, updated_at = NOW()
  WHERE id = 1
  RETURNING count INTO updated_count;
  
  current_count := updated_count;
  
  RETURN QUERY SELECT current_count, FLOOR(current_count / 1000)::INTEGER;
END;
$$ LANGUAGE plpgsql;


