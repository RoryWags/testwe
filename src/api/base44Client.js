import { createClient } from '@base44/sdk';
// import { getAccessToken } from '@base44/sdk/utils/auth-utils';

// Create a client with authentication required
export const base44 = createClient({
  appId: "68a4b0eb6c3de96a7c6c5c03", 
  requiresAuth: true // Ensure authentication is required for all operations
});
