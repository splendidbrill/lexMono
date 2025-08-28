'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from './supabaseClient';
import { useRedirectUrl } from './useRedirectUrl';

export function useAuth() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Get the current session
    const getSession = async () => {
      const { data } = await supabase.auth.getSession();
      setSession(data.session);
      setLoading(false);
    };

    getSession();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
        setLoading(false);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  // Sign in with email and password
  const signInWithEmail = async (email, password) => {
    setLoading(true);
    const redirectUrl = useRedirectUrl('/workspace/welcome');
    
    const { error } = await supabase.auth.signInWithPassword({ 
      email, 
      password,
      options: {
        redirectTo: redirectUrl
      }
    });
    
    if (error) {
      alert(error.message);
      setLoading(false);
      return false;
    }
    
    console.log('Redirecting to:', redirectUrl);
    window.location.href = redirectUrl;
    return true;
  };

  // Sign in with Google
  const signInWithGoogle = async () => {
    setLoading(true);
    
    // Get the correct redirect URL based on environment
    const redirectUrl = useRedirectUrl('/workspace/welcome');
    console.log('Using redirect URL:', redirectUrl);
    
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: redirectUrl,
      },
    });
    
    if (error) {
      alert(error.message);
      setLoading(false);
      return false;
    }
    return true;
  };

  // Sign out
  const signOut = async () => {
    await supabase.auth.signOut();
    router.push('/signin');
  };

  // Sign up with email and password
  const signUp = async (email, password) => {
    setLoading(true);
    
    // Get the correct redirect URL based on environment
    const redirectUrl = useRedirectUrl('/workspace/welcome');
    
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        redirectTo: redirectUrl
      }
    });
    
    if (error) {
      alert(error.message);
      setLoading(false);
      return false;
    }
    
    alert("Check your email to confirm your account.");
    console.log('Redirect URL for confirmation:', redirectUrl);
    setLoading(false);
    return true;
  };

  return {
    session,
    loading,
    signInWithEmail,
    signInWithGoogle,
    signUp,
    signOut,
  };
}