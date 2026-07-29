import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { FiUser, FiMail, FiLock, FiAlertCircle } from 'react-icons/fi';

const Register = () => {
  const { register: registerAccount } = useAuth();
  const navigate = useNavigate();
  const [errorMsg, setErrorMsg] = useState('');
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    setErrorMsg('');
    const result = await registerAccount(data.nom, data.email, data.password);
    if (result.success) {
      toast.success('Bienvenue ! Votre compte a été créé avec succès.', {
        icon: '🚀',
      });
      navigate('/dashboard');
    } else {
      setErrorMsg(result.message);
      toast.error('Échec de la création du compte.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 text-center">
          Créer un compte
        </h2>
        <p className="text-sm text-slate-500 text-center">
          Rejoignez-nous et commencez à gérer vos tâches
        </p>
      </div>

      {errorMsg && (
        <div className="flex items-center gap-2.5 rounded-xl bg-red-50 p-4 text-sm text-red-700 border border-red-100">
          <FiAlertCircle className="h-5 w-5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Nom Field */}
        <div>
          <label htmlFor="nom" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
            Nom complet
          </label>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <FiUser className="h-5 w-5" />
            </div>
            <input
              id="nom"
              type="text"
              placeholder="Jean Dupont"
              {...register('nom', {
                required: 'Le nom complet est obligatoire',
                minLength: { value: 2, message: 'Le nom doit faire au moins 2 caractères' },
              })}
              className={`w-full rounded-xl border pl-10 pr-4 py-2.5 text-sm focus:border-brand-500 focus:outline-hidden focus:ring-1 focus:ring-brand-500 ${
                errors.nom ? 'border-red-300 ring-1 ring-red-500/20' : 'border-slate-200'
              }`}
            />
          </div>
          {errors.nom && (
            <span className="text-xs text-red-500 mt-1 block">{errors.nom.message}</span>
          )}
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
            Adresse email
          </label>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <FiMail className="h-5 w-5" />
            </div>
            <input
              id="email"
              type="email"
              placeholder="nom@exemple.com"
              {...register('email', {
                required: 'L\'adresse email est obligatoire',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Adresse email invalide',
                },
              })}
              className={`w-full rounded-xl border pl-10 pr-4 py-2.5 text-sm focus:border-brand-500 focus:outline-hidden focus:ring-1 focus:ring-brand-500 ${
                errors.email ? 'border-red-300 ring-1 ring-red-500/20' : 'border-slate-200'
              }`}
            />
          </div>
          {errors.email && (
            <span className="text-xs text-red-500 mt-1 block">{errors.email.message}</span>
          )}
        </div>

        {/* Password Field */}
        <div>
          <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
            Mot de passe
          </label>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <FiLock className="h-5 w-5" />
            </div>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              {...register('password', {
                required: 'Le mot de passe est obligatoire',
                minLength: { value: 6, message: 'Le mot de passe doit contenir au moins 6 caractères' },
              })}
              className={`w-full rounded-xl border pl-10 pr-4 py-2.5 text-sm focus:border-brand-500 focus:outline-hidden focus:ring-1 focus:ring-brand-500 ${
                errors.password ? 'border-red-300 ring-1 ring-red-500/20' : 'border-slate-200'
              }`}
            />
          </div>
          {errors.password && (
            <span className="text-xs text-red-500 mt-1 block">{errors.password.message}</span>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-500/10 hover:bg-brand-700 active:bg-brand-800 transition-colors focus:outline-hidden focus:ring-2 focus:ring-brand-500 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Création du compte...' : 'S\'inscrire'}
        </button>
      </form>

      <div className="text-center text-sm text-slate-500 mt-4">
        Vous avez déjà un compte ?{' '}
        <Link to="/login" className="font-semibold text-brand-600 hover:text-brand-500 transition-colors">
          Se connecter
        </Link>
      </div>
    </div>
  );
};

export default Register;
