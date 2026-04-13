import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from '/utils/supabase/info';

// Create a single Supabase client instance to be shared across the application
// This prevents "Multiple GoTrueClient instances detected" warnings
export const supabase = createClient(
  `https://${projectId}.supabase.co`,
  publicAnonKey,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      storageKey: `sb-${projectId}-auth-token`
    }
  }
);

// Export types for convenience
export type { Session, User } from '@supabase/supabase-js';
