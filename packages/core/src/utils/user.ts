import type { User, PublicUser } from '../types/user.js';

export function toPublicUser(user: User): PublicUser {
  const publicUser: PublicUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
  return publicUser;
}
