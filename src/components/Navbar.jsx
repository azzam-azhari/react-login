import { Link, useLocation } from 'react-router-dom';

export default function Navbar({ user, onLogout }) {
  const { pathname } = useLocation();

  return (
    <header className="navbar">
      <div className="nav-left">
        <Link to="/" className="brand">
          ViteAuth
        </Link>
        {user && (
          <>
            <Link className={pathname === '/dashboard' ? 'active' : ''} to="/dashboard">
              Dashboard
            </Link>
          </>
        )}
      </div>

      <div className="nav-right">
        {!user ? (
          <>
            <Link className={pathname === '/login' ? 'btn primary' : 'btn'} to="/login">
              Login
            </Link>
            <Link className={pathname === '/register' ? 'btn outline' : 'btn outline'} to="/register">
              Register
            </Link>
          </>
        ) : (
          <div className="userbox">
            <span className="userchip" title={user.email}>
              {user.name || user.email}
            </span>
            <button className="btn danger" onClick={onLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
