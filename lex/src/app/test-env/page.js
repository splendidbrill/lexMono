'use client';

import { useEffect, useState } from 'react';

export default function TestEnvPage() {
  const [envVars, setEnvVars] = useState({
    NODE_ENV: process.env.NODE_ENV || 'not set',
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || 'not set',
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL || 'not set',
    origin: typeof window !== 'undefined' ? window.location.origin : 'not available'
  });

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Environment Variables Test</h1>
      <div className="bg-gray-100 p-4 rounded">
        <pre className="whitespace-pre-wrap">
          {JSON.stringify(envVars, null, 2)}
        </pre>
      </div>
    </div>
  );
}