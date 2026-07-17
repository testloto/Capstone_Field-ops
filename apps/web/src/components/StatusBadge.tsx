import type { CustomerStatus } from 'core';
import './StatusBadge.css';

export default function StatusBadge({ status }: { status: CustomerStatus }) {
  return <span className={`status-badge status-badge--${status.toLowerCase()}`}>{status}</span>;
}
