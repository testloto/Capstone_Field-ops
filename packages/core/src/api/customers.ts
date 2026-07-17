import { CustomerSchema, CustomerPageSchema, CustomerInputSchema } from '../validators/customer.js';
import type { Customer, CustomerInput, CustomerPage } from '../types/customer.js';

const rawCustomers: Customer[] = [
  {
    id: '00000000-0000-4000-8000-000000000001',
    firstName: 'Ada',
    lastName: 'Lovelace',
    email: 'ada.lovelace@example.com',
    status: 'ACTIVE',
    createdAt: '2026-01-12T09:30:00Z',
    updatedAt: '2026-01-12T09:30:00Z',
  },
  {
    id: '00000000-0000-4000-8000-000000000002',
    firstName: 'Grace',
    lastName: 'Hopper',
    email: 'grace.hopper@example.com',
    status: 'ACTIVE',
    createdAt: '2026-01-15T14:05:00Z',
    updatedAt: '2026-02-01T11:20:00Z',
  },
  {
    id: '00000000-0000-4000-8000-000000000003',
    firstName: 'Alan',
    lastName: 'Turing',
    email: 'alan.turing@example.com',
    status: 'INACTIVE',
    createdAt: '2026-01-20T08:00:00Z',
    updatedAt: '2026-01-25T16:45:00Z',
  },
  {
    id: '00000000-0000-4000-8000-000000000004',
    firstName: 'Margaret',
    lastName: 'Hamilton',
    email: 'margaret.hamilton@example.com',
    status: 'ACTIVE',
    createdAt: '2026-02-02T10:15:00Z',
    updatedAt: '2026-02-02T10:15:00Z',
  },
  {
    id: '00000000-0000-4000-8000-000000000005',
    firstName: 'Katherine',
    lastName: 'Johnson',
    email: 'katherine.johnson@example.com',
    status: 'SUSPENDED',
    createdAt: '2026-02-05T13:40:00Z',
    updatedAt: '2026-03-01T09:10:00Z',
  },
  {
    id: '00000000-0000-4000-8000-000000000006',
    firstName: 'Tim',
    lastName: 'Berners-Lee',
    email: 'tim.bernerslee@example.com',
    status: 'ACTIVE',
    createdAt: '2026-02-10T17:25:00Z',
    updatedAt: '2026-02-10T17:25:00Z',
  },
  {
    id: '00000000-0000-4000-8000-000000000007',
    firstName: 'Radia',
    lastName: 'Perlman',
    email: 'radia.perlman@example.com',
    status: 'INACTIVE',
    createdAt: '2026-02-14T12:00:00Z',
    updatedAt: '2026-02-20T15:30:00Z',
  },
  {
    id: '00000000-0000-4000-8000-000000000008',
    firstName: 'Barbara',
    lastName: 'Liskov',
    email: 'barbara.liskov@example.com',
    status: 'ACTIVE',
    createdAt: '2026-02-18T09:50:00Z',
    updatedAt: '2026-02-18T09:50:00Z',
  },
  {
    id: '00000000-0000-4000-8000-000000000009',
    firstName: 'Edsger',
    lastName: 'Dijkstra',
    email: 'edsger.dijkstra@example.com',
    status: 'SUSPENDED',
    createdAt: '2026-02-22T11:05:00Z',
    updatedAt: '2026-03-05T08:40:00Z',
  },
  {
    id: '00000000-0000-4000-8000-000000000010',
    firstName: 'Hedy',
    lastName: 'Lamarr',
    email: 'hedy.lamarr@example.com',
    status: 'ACTIVE',
    createdAt: '2026-03-01T16:15:00Z',
    updatedAt: '2026-03-01T16:15:00Z',
  },
];

const mockCustomers: Customer[] = rawCustomers.map((customer) => CustomerSchema.parse(customer));

const MOCK_LATENCY_MS = 500;

function generateMockCustomerId(): string {
  const hex = () => Math.floor(Math.random() * 16).toString(16);
  const segment = (length: number) => Array.from({ length }, hex).join('');
  return `${segment(8)}-${segment(4)}-4${segment(3)}-8${segment(3)}-${segment(12)}`;
}

export function mockListCustomers(page = 0, size = 20): Promise<CustomerPage> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const start = page * size;
      const content = mockCustomers.slice(start, start + size);
      resolve(
        CustomerPageSchema.parse({
          content,
          totalElements: mockCustomers.length,
          totalPages: Math.max(1, Math.ceil(mockCustomers.length / size)),
          number: page,
          size,
        }),
      );
    }, MOCK_LATENCY_MS);
  });
}

export function mockGetCustomer(id: string): Promise<Customer> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const customer = mockCustomers.find((candidate) => candidate.id === id);
      if (!customer) {
        reject(new Error('Customer not found.'));
        return;
      }
      resolve(customer);
    }, MOCK_LATENCY_MS);
  });
}

export function mockCreateCustomer(input: CustomerInput): Promise<Customer> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const parsed = CustomerInputSchema.safeParse(input);
      if (!parsed.success) {
        reject(new Error(parsed.error.issues[0]?.message ?? 'Invalid customer details.'));
        return;
      }

      const now = new Date().toISOString();
      const newCustomer = CustomerSchema.parse({
        id: generateMockCustomerId(),
        ...parsed.data,
        createdAt: now,
        updatedAt: now,
      });
      mockCustomers.push(newCustomer);
      resolve(newCustomer);
    }, MOCK_LATENCY_MS);
  });
}

export function mockUpdateCustomer(id: string, input: CustomerInput): Promise<Customer> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const parsed = CustomerInputSchema.safeParse(input);
      if (!parsed.success) {
        reject(new Error(parsed.error.issues[0]?.message ?? 'Invalid customer details.'));
        return;
      }

      const index = mockCustomers.findIndex((candidate) => candidate.id === id);
      if (index === -1) {
        reject(new Error('Customer not found.'));
        return;
      }

      const existing = mockCustomers[index]!;
      const updated = CustomerSchema.parse({
        ...existing,
        ...parsed.data,
        updatedAt: new Date().toISOString(),
      });
      mockCustomers[index] = updated;
      resolve(updated);
    }, MOCK_LATENCY_MS);
  });
}

export function mockDeleteCustomer(id: string): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const index = mockCustomers.findIndex((candidate) => candidate.id === id);
      if (index === -1) {
        reject(new Error('Customer not found.'));
        return;
      }
      mockCustomers.splice(index, 1);
      resolve();
    }, MOCK_LATENCY_MS);
  });
}
