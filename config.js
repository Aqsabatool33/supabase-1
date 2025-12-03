
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'; 

const supabaseUrl = 'https://jftzxuwzbbkyrgebhwhb.supabase.co'
const supabaseKey = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpmdHp4dXd6YmJreXJnZWJod2hiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ0OTEzNjQsImV4cCI6MjA4MDA2NzM2NH0.lzZ-xXtH5A_lrL20pTtXoZmMC5TJNuenyeguQAP7GNU
const supabase = createClient(supabaseUrl, supabaseKey)  

export default supabase