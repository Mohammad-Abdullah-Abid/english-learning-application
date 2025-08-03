import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL!;
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY!;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
});

// Database types (to be updated based on your schema)
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Teacher' | 'Student';
  is_verified: boolean;
  created_at: string;
}

export interface Course {
  id: string;
  title: string;
  explanation: string;
  image_url?: string;
  course_item: string;
  is_visible: boolean;
  tag: string;
  created_at: string;
}

export interface Question {
  id: string;
  course_id: string;
  question: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_answer: string;
  explanation?: string;
  difficulty: 'easy' | 'medium' | 'hard';
  created_at: string;
}

export interface Note {
  id: string;
  user_id: string;
  type: 'word' | 'course' | 'quiz' | 'custom';
  title: string;
  content: string;
  images?: string[];
  submitted: boolean;
  feedback?: string;
  reviewed_by?: string;
  created_at: string;
}

export interface Game {
  id: string;
  room_name: string;
  passcode: string;
  course_id: string;
  mode: 'speed' | 'evaluation';
  question_count: number;
  creator_id: string;
  status: 'waiting' | 'active' | 'finished';
  created_at: string;
} 