-- Add new pricing columns to elevator_parts table
ALTER TABLE elevator_parts 
ADD COLUMN IF NOT EXISTS price_myr TEXT,
ADD COLUMN IF NOT EXISTS price_sgd TEXT,
ADD COLUMN IF NOT EXISTS specifications JSONB;

-- Update the table structure to include all new fields
COMMENT ON COLUMN elevator_parts.price_myr IS 'Price in Malaysian Ringgit';
COMMENT ON COLUMN elevator_parts.price_sgd IS 'Price in Singapore Dollars';
COMMENT ON COLUMN elevator_parts.specifications IS 'Detailed product specifications as JSON';

-- Create index on specifications for better query performance
CREATE INDEX IF NOT EXISTS idx_elevator_parts_specifications ON elevator_parts USING GIN (specifications); 