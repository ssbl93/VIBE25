'use client';

import { ReactNode } from 'react';

// Simple wrapper to check if Stack Auth is configured
export function StackAuthWrapper({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

// Hook wrapper that safely handles Stack Auth
export function useStackUser() {
  // Check if we're in a Stack Auth context
  if (typeof window !== 'undefined') {
    const hasStackAuth = process.env.NEXT_PUBLIC_STACK_PROJECT_ID;
    if (!hasStackAuth) {
      return null;
    }
  }
  
  try {
    // Only import and use if configured
    const { useUser } = require('@stackframe/stack');
    const userData = useUser({ or: 'redirect', allow: 'client' });
    return userData?.data || null;
  } catch (e) {
    return null;
  }
}

