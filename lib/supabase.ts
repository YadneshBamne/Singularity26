import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

/** null = Demo Mode: state lives in this browser only (localStorage). */
export const supabase = url && key ? createClient(url, key) : null;
