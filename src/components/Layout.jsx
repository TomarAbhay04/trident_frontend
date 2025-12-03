import { useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { Menu, X } from "lucide-react";

const Layout = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { label: "Dashboard", to: "/dashboard" },
    { label: "Users", to: "/users" },
    { label: "Policies", to: "/policies" },
    { label: "Policy Categories", to: "/policy-categories" },
  ];

  const isActive = (path) => location.pathname.startsWith(path);

  const handleLogout = () => {
    logout();
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 bg-white border-r border-slate-200 shadow-md transform transition-transform duration-200 ease-in-out 
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0 md:static md:shadow-none`}
      >
        <div className="flex flex-col h-full">
          {/* Logo / header */}
          <div className="px-5 py-4 border-b border-slate-200">
            <h2 className="text-lg font-semibold text-slate-900">
              Admin Panel
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Policy Management
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 py-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={`block rounded-lg px-3 py-2 text-sm font-medium transition
                ${
                  isActive(item.to)
                    ? "bg-sky-500 text-white shadow-sm"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Footer */}
          {user && (
            <div className="border-t border-slate-200 px-4 py-3 text-sm">
              <div className="text-slate-700 font-semibold">{user.name}</div>
              <div className="text-xs text-slate-500 mb-2">
                Role: <span className="capitalize">{user.role}</span>
              </div>
              <button
                onClick={handleLogout}
                className="w-full rounded-lg bg-slate-900 text-white text-xs font-semibold px-3 py-2 hover:bg-slate-800 transition"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Main content area */}
      <div className="flex-1 flex flex-col">
        {/* Top navbar (for mobile only) */}
        <header className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-white shadow-sm md:hidden">
          <div>
            <div className="text-base font-semibold text-slate-900">
              {location.pathname.replace("/", "").toUpperCase()}
            </div>
          </div>

          {/* Hamburger toggle */}
          <button
            onClick={() => setSidebarOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-md border border-slate-300 bg-white p-2 text-slate-700 hover:bg-slate-100"
            aria-label="Toggle menu"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </header>

        {/* Routed page content */}
        <main className="flex-1 px-4 py-4 md:px-6 md:py-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
