import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { mockListCustomers } from 'core';
import { useAuth } from '../auth/AuthContext';
import StatusBadge from '../components/StatusBadge';
import Skeleton from '../components/Skeleton';
import './Dashboard.css';

const OVERVIEW_SIZE = 100;
const PREVIEW_ROWS = 5;

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export default function Dashboard() {
  const { user } = useAuth();

  const { data, isLoading } = useQuery({
    queryKey: ['customers', 0, OVERVIEW_SIZE],
    queryFn: () => mockListCustomers(0, OVERVIEW_SIZE),
  });

  const active = data?.content.filter((c) => c.status === 'ACTIVE').length ?? 0;
  const inactive = data?.content.filter((c) => c.status === 'INACTIVE').length ?? 0;
  const suspended = data?.content.filter((c) => c.status === 'SUSPENDED').length ?? 0;
  const preview = data?.content.slice(0, PREVIEW_ROWS) ?? [];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Welcome back, {user?.name.split(' ')[0]}</h1>
        <p className="dashboard-subtitle">Here&apos;s what&apos;s happening with your customers.</p>
      </div>

      <div className="stat-grid">
        <div className="stat-tile">
          <span className="stat-label">Total customers</span>
          {isLoading ? (
            <Skeleton width={48} height={28} />
          ) : (
            <span className="stat-value">{data?.totalElements ?? 0}</span>
          )}
        </div>
        <div className="stat-tile">
          <span className="stat-label">Active</span>
          {isLoading ? (
            <Skeleton width={48} height={28} />
          ) : (
            <span className="stat-value stat-value--success">{active}</span>
          )}
        </div>
        <div className="stat-tile">
          <span className="stat-label">Inactive</span>
          {isLoading ? (
            <Skeleton width={48} height={28} />
          ) : (
            <span className="stat-value">{inactive}</span>
          )}
        </div>
        <div className="stat-tile">
          <span className="stat-label">Suspended</span>
          {isLoading ? (
            <Skeleton width={48} height={28} />
          ) : (
            <span className="stat-value stat-value--danger">{suspended}</span>
          )}
        </div>
      </div>

      <div className="dashboard-section">
        <div className="dashboard-section-header">
          <h2 className="dashboard-section-title">Recent customers</h2>
          <Link to="/customers" className="dashboard-section-link">
            View all customers →
          </Link>
        </div>

        <div className="dashboard-table-wrap">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Status</th>
                <th>Created</th>
              </tr>
            </thead>
            <tbody>
              {isLoading &&
                Array.from({ length: PREVIEW_ROWS }).map((_, index) => (
                  <tr key={`skeleton-row-${index}`}>
                    <td>
                      <Skeleton width="60%" />
                    </td>
                    <td>
                      <Skeleton width="80%" />
                    </td>
                    <td>
                      <Skeleton width={70} />
                    </td>
                    <td>
                      <Skeleton width="50%" />
                    </td>
                  </tr>
                ))}

              {!isLoading &&
                preview.map((customer) => (
                  <tr key={customer.id}>
                    <td>
                      <Link to={`/customers/${customer.id}`} className="dashboard-table-link">
                        {customer.firstName} {customer.lastName}
                      </Link>
                    </td>
                    <td>{customer.email}</td>
                    <td>
                      <StatusBadge status={customer.status} />
                    </td>
                    <td>{formatDate(customer.createdAt)}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
