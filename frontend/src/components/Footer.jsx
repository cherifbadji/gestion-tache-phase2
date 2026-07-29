import React from 'react';

const Footer = () => {
  return (
    <footer className="border-t border-slate-100 bg-white py-4 text-center text-xs text-slate-400">
      <div className="flex flex-col items-center justify-between gap-2 px-6 sm:flex-row">
        <p>&copy; {new Date().getFullYear()} Task Manager Pro. Tous droits réservés.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-brand-500 transition-colors">Politique de confidentialité</a>
          <a href="#" className="hover:text-brand-500 transition-colors">Conditions d'utilisation</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
