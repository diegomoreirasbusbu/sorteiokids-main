-- Fix session_id type from uuid to text
-- This migration fixes the session_id column type to accept text values

-- First, drop the existing index if it exists
DROP INDEX IF EXISTS idx_lottery_draws_session_id;

-- Alter the column type from uuid to text
ALTER TABLE lottery_draws 
ALTER COLUMN session_id TYPE text;

-- Recreate the index
CREATE INDEX IF NOT EXISTS idx_lottery_draws_session_id ON lottery_draws(session_id);
