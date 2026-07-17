import { useState } from 'react';
import type { MouseEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { mockDeleteCustomer, mockListCustomers } from 'core';
import { useAuth } from '../auth/AuthContext';
import StatusBadge from '../components/StatusBadge';
import Skeleton from '../components/Skeleton';
import './CustomerList.css';

const PAGE_SIZE = 20;

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export default function CustomerList() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const queryClient = useQueryClient();
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['customers', page, PAGE_SIZE],
    queryFn: () => mockListCustomers(page, PAGE_SIZE),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => mockDeleteCustomer(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customers'] });
    },
  });

  function handleDelete(event: MouseEvent, id: string, fullName: string) {
    event.stopPropagation();
    const confirmed = window.confirm(`Delete ${fullName}? This cannot be undone.`);
    if (confirmed) {
      deleteMutation.mutate(id);
    }
  }

  const filtered =
    data?.content.filter((customer) => {
      const query = search.trim().toLowerCase();
      if (!query) return true;
      return (
        customer.firstName.toLowerCase().includes(query) ||
        customer.lastName.toLowerCase().includes(query) ||
        customer.email.toLowerCase().includes(query)
      );
    }) ?? [];

  return (
    <div className="customer-list">
      <div className="customer-list-header">
        <div>
          <h1 className="customer-list-title">Customers</h1>
          <p className="customer-list-subtitle">
            {data ? `${data.totalElements} total` : <Skeleton width={60} height={12} />}
          </p>
        </div>
        <input
          type="search"
          className="customer-list-search"
          placeholder="Search by name or email"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <div className="customer-table-wrap">
        <table className="customer-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading &&
              Array.from({ length: 6 }).map((_, index) => (
                <tr key={`skeleton-row-${index}`}>
                  <td>
                    <Skeleton width="55%" />
                  </td>
                  <td>
                    <Skeleton width="75%" />
                  </td>
                  <td>
                    <Skeleton width={70} />
                  </td>
                  <td>
                    <Skeleton width="50%" />
                  </td>
                  <td>
                    <Skeleton width="60%" />
                  </td>
                </tr>
              ))}

            {!isLoading && filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="customer-table-empty">
                  No customers match your search.
                </td>
              </tr>
            )}

            {!isLoading &&
              filtered.map((customer) => {
                const fullName = `${customer.firstName} ${customer.lastName}`;
                const isDeleting =
                  deleteMutation.isPending && deleteMutation.variables === customer.id;
                return (
                  <tr
                    key={customer.id}
                    className="customer-row"
                    onClick={() => navigate(`/customers/${customer.id}`)}
                  >
                    <td>{fullName}</td>
                    <td>{customer.email}</td>
                    <td>
                      <StatusBadge status={customer.status} />
                    </td>
                    <td>{formatDate(customer.createdAt)}</td>
                    <td className="customer-actions" onClick={(event) => event.stopPropagation()}>
                      <div className="customer-actions-inner">
                        <Link to={`/customers/${customer.id}`} className="action-link">
                          View
                        </Link>
                        {isAdmin && (
                          <>
                            <Link to={`/customers/${customer.id}/edit`} className="action-link">
                              Edit
                            </Link>
                            <button
                              type="button"
                              className="action-link action-link--danger"
                              onClick={(event) => handleDelete(event, customer.id, fullName)}
                              disabled={isDeleting}
                            >
                              {isDeleting ? 'Deleting…' : 'Delete'}
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>

      {data && data.totalPages > 1 && (
        <div className="customer-pagination">
          <button
            type="button"
            disabled={page === 0}
            onClick={() => setPage((current) => current - 1)}
          >
            Previous
          </button>
          <span>
            Page {data.number + 1} of {data.totalPages}
          </span>
          <button
            type="button"
            disabled={page + 1 >= data.totalPages}
            onClick={() => setPage((current) => current + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
