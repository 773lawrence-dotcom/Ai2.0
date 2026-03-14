import bcrypt from 'bcryptjs';

export type UserRole = 'admin' | 'developer' | 'user';

export interface User {
  id: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  name: string;
}

/** In-memory user store (replace with DB in production) */
const users: Map<string, User> = new Map();

async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function seedUsers(): Promise<void> {
  if (users.size > 0) return;

  const seedData: Array<Omit<User, 'passwordHash'> & { password: string }> = [
    {
      id: 'usr-admin-001',
      email: 'admin@ai2.local',
      password: 'Admin@123!',
      role: 'admin',
      name: 'Admin User',
    },
    {
      id: 'usr-dev-001',
      email: 'developer@ai2.local',
      password: 'Dev@123!',
      role: 'developer',
      name: 'Developer User',
    },
    {
      id: 'usr-user-001',
      email: 'user@ai2.local',
      password: 'User@123!',
      role: 'user',
      name: 'Regular User',
    },
  ];

  for (const seed of seedData) {
    const { password, ...rest } = seed;
    const passwordHash = await hashPassword(password);
    users.set(seed.email, { ...rest, passwordHash });
  }
}

export function findUserByEmail(email: string): User | undefined {
  return users.get(email);
}

export function findUserById(id: string): User | undefined {
  for (const user of users.values()) {
    if (user.id === id) return user;
  }
  return undefined;
}

export async function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

export function getAllUsers(): User[] {
  return Array.from(users.values()).map(({ passwordHash: _, ...u }) => ({
    ...u,
    passwordHash: '[REDACTED]',
  }));
}
