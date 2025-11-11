import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://plivnznzdvhxhzcfqfbs.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBsaXZuem56ZHZoeGh6Y2ZxZmJzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI4MTgyNzYsImV4cCI6MjA3ODM5NDI3Nn0.-tFIbs8ixBFKalMyp3fMJJ5fQxcUkuRF-ckjY1ZSTd0';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
