import React from 'react';
import { Link } from 'react-router-dom';
import { FiHome } from 'react-icons/fi';

const NotFound = () => {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center text-center p-6">
      <div className="inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-brand-50 text-brand-600 mb-6">
        <span className="text-4xl font-extrabold">404</span>
      </div>
      <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Page non trouvée</h1>
      <p className="mt-2 text-slate-500 max-w-md">
        Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
      </p>
      <Link
        to="/dashboard"
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-brand-500/10 hover:bg-brand-700 active:bg-brand-800 transition-colors"
      >
        <FiHome className="h-5 w-5" />
        Retour au tableau de bord
      </Link>
    </div>
  );
};

export default NotFound;
