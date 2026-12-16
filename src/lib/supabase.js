import { createClient } from '@supabase/supabase-js';

const defaultUrl = 'https://cibrkcfxeydwdwnwelmo.supabase.co';
const defaultAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNpYnJrY2Z4ZXlkd2R3bndlbG1vIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAyMDcwNjYsImV4cCI6MjA5NTc4MzA2Nn0.blnU3qhQvPX3-N678kdqEGf-QjsNzdyXwnYCPVw2BiU';

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL || defaultUrl,
  import.meta.env.VITE_SUPABASE_ANON_KEY || defaultAnonKey,
  {
    global: {
      fetch: (input, init) => {
        const timeout = AbortSignal.timeout(12000);
        const signal = init?.signal ? AbortSignal.any([init.signal, timeout]) : timeout;
        return fetch(input, { ...init, signal });
      },
    },
    auth: {
      persistSession: true,
      autoRefreshToken: true,
    },
  }
);
