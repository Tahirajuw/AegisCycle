import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../context/AuthContext';
import { motion } from 'motion/react';
import { Loader2 } from 'lucide-react';

export default function AuthCallback() {
  const navigate = useNavigate();
  const { loginWithSupabase } = useAuth();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Handle the OAuth callback
    const handleCallback = async () => {
      try {
        // Get the session from the URL hash
        const { data: { session }, error: sessionError } = await supabase.auth.getSession();

        if (sessionError) {
          console.error('Session error:', sessionError);
          setError('Authentication failed. Please try again.');
          setTimeout(() => navigate('/login'), 3000);
          return;
        }

        if (session?.user) {
          // Successfully authenticated
          console.log('OAuth authentication successful:', session.user.email);
          
          // Update the auth context
          loginWithSupabase(session.user, session.access_token);
          
          // Determine where to redirect based on role
          const role = session.user.user_metadata?.role || 'admin';
          
          // Small delay to ensure state updates
          setTimeout(() => {
            if (role === 'admin') {
              navigate('/admin-dashboard', { replace: true });
            } else {
              navigate('/analyst-dashboard', { replace: true });
            }
          }, 500);
        } else {
          // No session found
          console.log('No session found, redirecting to login');
          setError('No session found. Redirecting to login...');
          setTimeout(() => navigate('/login'), 2000);
        }
      } catch (err: any) {
        console.error('Auth callback error:', err);
        setError('An error occurred during authentication.');
        setTimeout(() => navigate('/login'), 3000);
      }
    };

    handleCallback();
  }, [navigate, loginWithSupabase]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1F44] to-[#050F22] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        {error ? (
          <div className="space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-red-500/10 flex items-center justify-center">
              <svg className="w-8 h-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-white">{error}</h2>
            <p className="text-gray-400">You will be redirected shortly...</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#00B3B3]/10 flex items-center justify-center">
              <Loader2 className="w-8 h-8 text-[#00B3B3] animate-spin" />
            </div>
            <h2 className="text-2xl font-semibold text-white">Authenticating...</h2>
            <p className="text-gray-400">Please wait while we complete your sign in</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}