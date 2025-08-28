import { NextResponse } from 'next/server';

/**
 * Middleware to handle redirects and ensure they use the correct URL
 * This is especially important for authentication redirects
 */
export function redirectMiddleware(request, response) {
  const url = request.nextUrl.clone();
  const hostname = url.hostname;
  
  // If we're in production but the URL contains 'lexlaunchcrew.com',
  // and we're in a local development environment, redirect to localhost
  if (process.env.NODE_ENV === 'development' && hostname === 'lexlaunchcrew.com') {
    console.log('Redirecting from production domain to localhost');
    const newUrl = new URL(url.pathname, 'http://localhost:3000');
    return NextResponse.redirect(newUrl);
  }
  
  return response;
}