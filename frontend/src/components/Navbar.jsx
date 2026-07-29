import React from 'react';
import { FiMenu, FiLogOut, FiUser } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Navbar = ({ onMenuToggle }) => {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-slate-100 bg-white/85 px-4 shadow-xs backdrop-blur-md sm:px-6">
      {/* Left side: Hamburger (mobile only) & Brand */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-50 hover:text-slate-700 lg:hidden focus:outline-hidden"
          onClick={onMenuToggle}
        >
          <FiMenu className="h-6 w-6" />
        </button>
        <span className="hidden text-xl font-bold tracking-tight text-slate-900 sm:block">
          Task Manager Pro
        </span>
      </div>

      {/* Right side: User info & Action */}
      <div className="flex items-center gap-4">
        {/* Profile Link */}
        <Link 
          to="/profile"
          className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-slate-50 transition-colors"
        >
          <img
            src={user?.avatar}
            alt={user?.nom}
            className="h-8 w-8 rounded-full border border-slate-100 object-cover bg-slate-50"
            onError={(e) => {
              e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(user?.nom || 'User')}`;
            }}
          />
          <div className="hidden text-left sm:block">
            <p className="text-sm font-semibold text-slate-800 leading-tight">
              {user?.nom}
            </p>
            <p className="text-xs text-slate-400">
              {user?.email}
            </p>
          </div>
        </Link>

        {/* Divider */}
        <div className="h-6 w-px bg-slate-200" />

        {/* Logout Button */}
        <button
          type="button"
          onClick={logout}
          className="flex items-center justify-center rounded-xl p-2.5 text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
          title="Se déconnecter"
        >
          <FiLogOut className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
};

export default Navbar;
