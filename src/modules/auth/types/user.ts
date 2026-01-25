/**
 * Represents the main User resource.
 * This type is manually defined and should be kept in sync with the API response
 * and the UserSchema in user.zod.ts.
 */
export type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  email_verified_at: string | null;
  created_at: string | null;
  updated_at: string | null;
  avatar?: string;
};
