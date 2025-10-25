// Stack Auth configuration and utilities
// Documentation: https://docs.stack-auth.com/docs/overview
// MCP Server: https://mcp.stack-auth.com
// Quick setup: https://login.new

export const stackAuthConfig = {
  projectId: process.env.NEXT_PUBLIC_STACK_PROJECT_ID || '',
  publishableClientKey: process.env.NEXT_PUBLIC_STACK_PUBLISHABLE_CLIENT_KEY || '',
  secretServerKey: process.env.STACK_SECRET_SERVER_KEY || '',
};

// Helper function to check if Stack Auth is properly configured
export function isStackAuthConfigured(): boolean {
  return !!(
    stackAuthConfig.projectId &&
    stackAuthConfig.publishableClientKey
  );
}

// User profile utilities
export interface UserProfile {
  id: string;
  email: string;
  displayName?: string;
  profileImageUrl?: string;
  createdAt: Date;
}

// Export types for use in components
export type { UserProfile };

