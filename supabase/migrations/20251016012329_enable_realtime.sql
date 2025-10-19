/*
  # Enable Realtime for SorteKids

  1. Changes
    - Enable Realtime publication for lottery_draws table
    - Enable Realtime publication for lottery_config table
    
  2. Important Notes
    - This allows real-time synchronization between control and display pages
    - Supabase will now broadcast INSERT, UPDATE, and DELETE events
*/

-- Enable Realtime for lottery_draws
ALTER PUBLICATION supabase_realtime ADD TABLE lottery_draws;

-- Enable Realtime for lottery_config
ALTER PUBLICATION supabase_realtime ADD TABLE lottery_config;