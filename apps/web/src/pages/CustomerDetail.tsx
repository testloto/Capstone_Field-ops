import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { mockGetCustomer } from 'core';
import StatusBadge from '../components/StatusBadge';
import './CustomerDetail.css';

function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export default function CustomerDetail() {
  const { id } = useParams<{ id: string }>();

  const {
    data: customer,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['customer', id],
    queryFn: () => mockGetCustomer(id!),
    enabled: Boolean(id),
    retry: false,
  });

  return (
    <div className="customer-detail">
      <Link to="/customers" className="customer-detail-back">
        ← Back to Customers
      </Link>

      {isLoading && <p className="customer-detail-loading">Loading customer…</p>}

      {!isLoading && error && (
        <p className="customer-detail-error" role="alert">
          {error instanceof Error ? error.message : 'Something went wrong.'}
        </p>
      )}

      {!isLoading && customer && (
        <div className="customer-detail-card">
          <div className="customer-detail-header">
            <h1 className="customer-detail-title">
              {customer.firstName} {customer.lastName}
            </h1>
            <StatusBadge status={customer.status} />
          </div>

          <dl className="customer-detail-fields">
            <div>
              <dt>Email</dt>
              <dd>{customer.email}</dd>
            </div>
            <div>
              <dt>Customer ID</dt>
              <dd className="customer-detail-id">{customer.id}</dd>
            </div>
            <div>
              <dt>Created</dt>
              <dd>{formatDateTime(customer.createdAt)}</dd>
            </div>
            <div>
              <dt>Last updated</dt>
              <dd>{formatDateTime(customer.updatedAt)}</dd>
            </div>
          </dl>
        </div>
      )}
    </div>
  );
}
