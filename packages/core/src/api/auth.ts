import { mockUsers } from '../auth/mock-users.js';
import { PublicUserSchema, SignUpInputSchema } from '../validators/user.js';
import { toPublicUser } from '../utils/user.js';
import { mockCreateCustomer } from './customers.js';
import type { PublicUser, SignUpInput, User } from '../types/user.js';

const MOCK_LATENCY_MS = 700;

export function mockLogin(email: string, password: string): Promise<PublicUser> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = mockUsers.find(
        (candidate) => candidate.email.toLowerCase() === email.trim().toLowerCase(),
      );
      if (!user || user.password !== password) {
        reject(new Error('Invalid email or password.'));
        return;
      }
      resolve(PublicUserSchema.parse(toPublicUser(user)));
    }, MOCK_LATENCY_MS);
  });
}

function splitFullName(fullName: string): { firstName: string; lastName: string } {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return { firstName: '', lastName: '' };
  }
  if (parts.length === 1) {
    return { firstName: parts[0]!, lastName: parts[0]! };
  }
  return { firstName: parts[0]!, lastName: parts.slice(1).join(' ') };
}

export function mockSignUp(input: SignUpInput): Promise<PublicUser> {
  return new Promise((resolve, reject) => {
    setTimeout(async () => {
      try {
        const parsed = SignUpInputSchema.safeParse(input);
        if (!parsed.success) {
          reject(new Error(parsed.error.issues[0]?.message ?? 'Invalid sign-up details.'));
          return;
        }

        const email = parsed.data.email.trim().toLowerCase();
        const alreadyExists = mockUsers.some(
          (candidate) => candidate.email.toLowerCase() === email,
        );
        if (alreadyExists) {
          reject(new Error('An account with this email already exists.'));
          return;
        }

        const newUser: User = {
          id: `mock-${Date.now()}`,
          name: parsed.data.name,
          email: parsed.data.email,
          password: parsed.data.password,
          role: 'Client',
        };
        mockUsers.push(newUser);

        // New self-service accounts are provisioned as an active customer record too.
        const { firstName, lastName } = splitFullName(parsed.data.name);
        await mockCreateCustomer({
          firstName,
          lastName,
          email: parsed.data.email,
          status: 'ACTIVE',
        });

        resolve(PublicUserSchema.parse(toPublicUser(newUser)));
      } catch (err) {
        reject(
          err instanceof Error ? err : new Error('Something went wrong creating the account.'),
        );
      }
    }, MOCK_LATENCY_MS);
  });
}
