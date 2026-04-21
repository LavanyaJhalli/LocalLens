import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const navLinkClass =
  "rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition duration-200 hover:bg-civic-50 hover:text-civic-700";

function MainLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 px-4 pt-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 rounded-[28px] border border-white/70 bg-white/80 px-5 py-4 shadow-[0_18px_70px_rgba(15,23,42,0.08)] backdrop-blur xl:flex-row xl:items-center xl:justify-between">
          <div className="flex items-center justify-between gap-4">
            <Link to="/" className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-civic-600 to-sky-600 text-lg font-extrabold text-white shadow-lg shadow-civic-500/25">
                LL
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-civic-600">
                  Civic Operations
                </p>
                <p className="text-lg font-bold tracking-tight text-slate-900">Local Lens</p>
              </div>
            </Link>
            {user && (
              <div className="hidden rounded-full border border-civic-100 bg-civic-50 px-3 py-1 text-xs font-semibold text-civic-700 sm:block">
                Signed in as {user.name}
              </div>
            )}
          </div>

          <nav className="flex flex-wrap items-center gap-2">
            <Link to="/" className={navLinkClass}>
              Home
            </Link>
            <Link to="/report" className={navLinkClass}>
              Report Issue
            </Link>
            <Link to="/dashboard" className={navLinkClass}>
              My Dashboard
            </Link>
            {user?.role === "admin" && (
              <Link to="/admin" className={navLinkClass}>
                Admin
              </Link>
            )}
            {!user && (
              <Link to="/login" className={navLinkClass}>
                Login
              </Link>
            )}
            {!user && (
              <Link to="/register" className="primary-button px-4 py-2.5 text-sm">
                Get Started
              </Link>
            )}
            {user && (
              <button type="button" onClick={logout} className="secondary-button px-4 py-2.5 text-sm">
                Logout
              </button>
            )}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
