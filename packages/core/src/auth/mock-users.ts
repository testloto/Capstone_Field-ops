import { UserSchema } from '../validators/user.js';
import type { User } from '../types/user.js';

const rawUsers: User[] = [
  {
    id: '1',
    name: 'Ava Patel',
    email: 'ava@fieldops.dev',
    password: 'password123',
    role: 'admin',
  },
  {
    id: '2',
    name: 'Rahul Singh',
    email: 'rahul@fieldops.dev',
    password: 'password123',
    role: 'Client',
  },
];

export const mockUsers: User[] = rawUsers.map((user) => UserSchema.parse(user));

// Fixed snapshot of the seed accounts, for the login screen's demo-account list.
// mockUsers grows as people sign up; this deliberately does not.
export const demoUsers: User[] = [...mockUsers];
