"use client";

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = 'https://aotdeuezcjswqpztbsyt.supabase.co';
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY;

if (!supabaseKey) {
  throw new Error("Supabase Key (VITE_SUPABASE_KEY) is required and not set in environment variables. Please create a .env file in your project root with VITE_SUPABASE_KEY=YOUR_SUPABASE_ANON_KEY.");
}

export const supabase = createClient(supabaseUrl, supabaseKey);