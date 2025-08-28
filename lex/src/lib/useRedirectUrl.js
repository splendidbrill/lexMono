'use client';

/**
 * Custom hook to get the correct redirect URL based on environment
 * This ensures consistent redirect behavior across the application
 */
export function useRedirectUrl(path = '/workspace/welcome') {
  // Determine if we're in development mode
  const isDevelopment = 
    typeof window !== 'undefined' && 
    (process.env.NODE_ENV === 'development' || window.location.hostname === 'localhost');
  
  // In development, always use localhost:3000
  // In production, use the current origin
  const baseUrl = isDevelopment 
    ? 'http://localhost:3000' 
    : (typeof window !== 'undefined' ? window.location.origin : '');
  
  // Ensure path starts with a slash
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  
  // Combine base URL with path
  const redirectUrl = `${baseUrl}${normalizedPath}`;
  
  // Log in development for debugging
  if (isDevelopment && typeof window !== 'undefined') {
    console.log('Redirect URL:', redirectUrl);
    console.log('Environment:', process.env.NODE_ENV);
    console.log('Hostname:', window.location.hostname);
  }
  
  return redirectUrl;
}