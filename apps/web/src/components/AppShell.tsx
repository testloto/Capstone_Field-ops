import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import Brand from './Brand';
import './AppShell.css';

export default function AppShell() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  function handleSignOut() {
    logout();
    navigate('/login');
  }

  return (
    <div className="shell">
      <aside className={`shell-sidebar${collapsed ? ' shell-sidebar--collapsed' : ''}`}>
        <div className="shell-brand-row">
          <Brand compact={collapsed} />
          <button
            type="button"
            className="shell-collapse-toggle"
            onClick={() => setCollapsed((value) => !value)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? '›' : '‹'}
          </button>
        </div>

        <nav className="shell-nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `shell-nav-link${isActive ? ' shell-nav-link--active' : ''}`
            }
          >
            <span className="shell-nav-icon" aria-hidden="true">
              ▦
            </span>
            <span className="shell-nav-label">Dashboard</span>
          </NavLink>
          <NavLink
            to="/customers"
            className={({ isActive }) =>
              `shell-nav-link${isActive ? ' shell-nav-link--active' : ''}`
            }
          >
            <span className="shell-nav-icon" aria-hidden="true">
              ☰
            </span>
            <span className="shell-nav-label">Customers</span>
          </NavLink>
        </nav>

        <div className="shell-user">
          <div className="shell-user-avatar" aria-hidden="true">
            {user?.name.charAt(0)}
          </div>
          <div className="shell-user-info">
            <span className="shell-user-name">{user?.name}</span>
            <span className="shell-user-role">{user?.role}</span>
          </div>
        </div>
        <button type="button" className="shell-signout" onClick={handleSignOut}>
          Sign out
        </button>
      </aside>
      <main className="shell-main">
        <Outlet />
      </main>
    </div>
  );
}
