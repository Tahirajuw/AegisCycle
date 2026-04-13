import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '../../lib/supabase';

export type UserRole = 'admin' | 'security-analyst' | null;

interface User {
  email: string;
  role: UserRole;
  username: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => { success: boolean; role?: UserRole; message?: string };
  loginWithSupabase: (supabaseUser: any, accessToken: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

// Credential-based role mapping (for demo/testing purposes)
const CREDENTIALS: Record<string, { password: string; role: UserRole; email: string }> = {
  'admin123': { password: '12345678', role: 'admin', email: 'admin@aegiscycle.ai' },
  'secureanalyst': { password: '123', role: 'security-analyst', email: 'analyst1@aegiscycle.ai' },
  'sAnalyst': { password: '514', role: 'security-analyst', email: 'analyst2@aegiscycle.ai' }
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  // Check for existing session on mount
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        // Determine role based on user metadata or default to admin
        const role = session.user.user_metadata?.role || 'admin';
        setUser({
          email: session.user.email || '',
          role: role as UserRole,
          username: session.user.user_metadata?.full_name || session.user.email || ''
        });
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        const role = session.user.user_metadata?.role || 'admin';
        setUser({
          email: session.user.email || '',
          role: role as UserRole,
          username: session.user.user_metadata?.full_name || session.user.email || ''
        });
      } else {
        setUser(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const login = (username: string, password: string) => {
    // Check if username exists in demo credentials
    const userCredentials = CREDENTIALS[username];
    
    if (!userCredentials) {
      return { success: false, message: 'Invalid username or password' };
    }
    
    // Check if password matches
    if (userCredentials.password !== password) {
      return { success: false, message: 'Invalid username or password' };
    }
    
    // Successful login - set user with role
    setUser({ 
      email: userCredentials.email, 
      role: userCredentials.role,
      username: username
    });
    
    return { success: true, role: userCredentials.role };
  };

  const loginWithSupabase = (supabaseUser: any, accessToken: string) => {
    const role = supabaseUser?.user_metadata?.role || 'admin';
    setUser({
      email: supabaseUser.email || '',
      role: role as UserRole,
      username: supabaseUser.user_metadata?.full_name || supabaseUser.email || ''
    });
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        loginWithSupabase,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};