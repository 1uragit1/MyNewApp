import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  'https://psprzhwbhdfyhbuixfuh.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBzcHJ6aHdiaGRmeWhidWl4ZnVoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE3OTA4OTAsImV4cCI6MjA3NzM2Njg5MH0.MbyGVhHO9ndsuJI5oDX5GRycJH0ZKfLG7tfvpGSNr8g'
);