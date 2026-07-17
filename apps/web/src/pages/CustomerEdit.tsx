import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { mockGetCustomer, mockUpdateCustomer } from 'core';
import type { Customer, CustomerStatus } from 'core';
import '../pages/Form.css';
import './CustomerEdit.css';

const STATUS_OPTIONS: CustomerStatus[] = ['ACTIVE', 'INACTIVE', 'SUSPENDED'];

export default function CustomerEdit() {
  const { id } = useParams<{ id: string }>();

  const { data: customer, isLoading } = useQuery({
    queryKey: ['customer', id],
    queryFn: () => mockGetCustomer(id!),
    enabled: Boolean(id),
    retry: false,
  });

  if (isLoading) {
    return <p className="customer-edit-status">Loading customer…</p>;
  }

  if (!customer) {
    return <p className="customer-edit-status customer-edit-status--error">Customer not found.</p>;
  }

  // Keyed by id so state re-initializes cleanly if the route ever targets a different customer.
  return <CustomerEditForm key={customer.id} customer={customer} />;
}

function CustomerEditForm({ customer }: { customer: Customer }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [firstName, setFirstName] = useState(customer.firstName);
  const [lastName, setLastName] = useState(customer.lastName);
  const [email, setEmail] = useState(customer.email);
  const [status, setStatus] = useState<CustomerStatus>(customer.status);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      const updated = await mockUpdateCustomer(customer.id, { firstName, lastName, email, status });
      queryClient.setQueryData(['customer', customer.id], updated);
      await queryClient.invalidateQueries({ queryKey: ['customers'] });
      navigate(`/customers/${customer.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="customer-edit">
      <Link to={`/customers/${customer.id}`} className="customer-edit-back">
        ← Back to Customer
      </Link>

      <div className="customer-edit-card">
        <h1 className="customer-edit-title">Edit customer</h1>

        <form className="customer-edit-form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="firstName">First name</label>
            <input
              id="firstName"
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="field">
            <label htmlFor="lastName">Last name</label>
            <input
              id="lastName"
              value={lastName}
              onChange={(event) => setLastName(event.target.value)}
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="field">
            <label htmlFor="edit-email">Email</label>
            <input
              id="edit-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="field">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              value={status}
              onChange={(event) => setStatus(event.target.value as CustomerStatus)}
              disabled={isSubmitting}
            >
              {STATUS_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <div className="customer-edit-actions">
            <button type="submit" className="auth-submit" disabled={isSubmitting}>
              {isSubmitting ? 'Saving…' : 'Save changes'}
            </button>
            <Link to={`/customers/${customer.id}`} className="auth-submit auth-submit--ghost">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
