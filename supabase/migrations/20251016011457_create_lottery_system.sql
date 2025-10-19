/*
  # SorteKids Lottery System Database Schema

  1. New Tables
    - `lottery_config`
      - `id` (uuid, primary key)
      - `min_number` (integer) - Minimum number in range
      - `max_number` (integer) - Maximum number in range
      - `event_name` (text) - Name of the event
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `lottery_draws`
      - `id` (uuid, primary key)
      - `number` (integer) - The drawn number
      - `drawn_at` (timestamp) - When the number was drawn
      - `session_id` (uuid) - Session identifier
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on both tables
    - Allow public read access (for display page)
    - Allow public insert/update (for control page)
    
  3. Important Notes
    - Uses Supabase Realtime for instant synchronization
    - Public access enabled since this is for events without authentication
*/

-- Create lottery_config table
CREATE TABLE IF NOT EXISTS lottery_config (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  min_number integer NOT NULL DEFAULT 1,
  max_number integer NOT NULL DEFAULT 100,
  event_name text NOT NULL DEFAULT 'SorteKids Event',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create lottery_draws table
CREATE TABLE IF NOT EXISTS lottery_draws (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  number integer NOT NULL,
  drawn_at timestamptz DEFAULT now(),
  session_id text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE lottery_config ENABLE ROW LEVEL SECURITY;
ALTER TABLE lottery_draws ENABLE ROW LEVEL SECURITY;

-- Public access policies for lottery_config
CREATE POLICY "Anyone can view lottery config"
  ON lottery_config FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert lottery config"
  ON lottery_config FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update lottery config"
  ON lottery_config FOR UPDATE
  USING (true)
  WITH CHECK (true);

-- Public access policies for lottery_draws
CREATE POLICY "Anyone can view lottery draws"
  ON lottery_draws FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert lottery draws"
  ON lottery_draws FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can delete lottery draws"
  ON lottery_draws FOR DELETE
  USING (true);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_lottery_draws_session_id ON lottery_draws(session_id);
CREATE INDEX IF NOT EXISTS idx_lottery_draws_drawn_at ON lottery_draws(drawn_at DESC);

-- Insert default configuration
INSERT INTO lottery_config (min_number, max_number, event_name)
VALUES (1, 100, 'SorteKids Event')
ON CONFLICT DO NOTHING;