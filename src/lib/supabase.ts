import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://zqtzkdwshlmugssjilsk.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6IjEwNTkxOTE4LWM0MGEtNDVmMy1iNzg5LWFjMDY1YzU2NGI4ZSJ9.eyJwcm9qZWN0SWQiOiJ6cXR6a2R3c2hsbXVnc3NqaWxzayIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzcxOTM4MDQ0LCJleHAiOjIwODcyOTgwNDQsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.plKngVNyPC61pmh5Zqc5Mo84F7FX95xf02MZuNNQKUM';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };