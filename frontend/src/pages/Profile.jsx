import React from 'react';
import { useAuth } from '../context/AuthContext';
import { FiUser, FiMail, FiCalendar } from 'react-icons/fi';

const Profile = () => {
  const { user } = useAuth();

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Mon Profil</h1>
        <p className="text-sm text-slate-500 mt-1">
          Gérez vos informations de compte.
        </p>
      </div>

      <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-xs space-y-8">
        {/* Avatar section */}
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6 border-b border-slate-100 pb-6">
          <img
            src={user?.avatar}
            alt={user?.nom}
            className="h-24 w-24 rounded-full border-2 border-slate-100 shadow-sm object-cover bg-slate-50"
            onError={(e) => {
              e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(user?.nom || 'User')}`;
            }}
          />
          <div className="text-center sm:text-left">
            <h2 className="text-xl font-bold text-slate-900">{user?.nom}</h2>
            <p className="text-sm text-slate-500">{user?.email}</p>
          </div>
        </div>

        {/* Detailed fields */}
        <div className="space-y-6">
          {/* Nom Field */}
          <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-500">
              <FiUser className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Nom complet</p>
              <p className="text-sm font-medium text-slate-800 mt-0.5">{user?.nom}</p>
            </div>
          </div>

          {/* Email Field */}
          <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-500">
              <FiMail className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Adresse email</p>
              <p className="text-sm font-medium text-slate-800 mt-0.5">{user?.email}</p>
            </div>
          </div>

          {/* CreatedAt Field */}
          <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-500">
              <FiCalendar className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Membre depuis le</p>
              <p className="text-sm font-medium text-slate-800 mt-0.5">{formatDate(user?.createdAt)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
