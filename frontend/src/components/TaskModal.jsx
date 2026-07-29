import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { FiX } from 'react-icons/fi';

const TaskModal = ({ isOpen, onClose, onSubmit, task = null }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  // Reset form values when task changes or modal opens/closes
  useEffect(() => {
    if (task) {
      // Format the ISO date to YYYY-MM-DD for the HTML date input
      const formattedDate = task.dateEcheance
        ? new Date(task.dateEcheance).toISOString().split('T')[0]
        : '';
      
      reset({
        titre: task.titre,
        description: task.description || '',
        priorite: task.priorite || 'Moyenne',
        statut: task.statut || 'À faire',
        categorie: task.categorie || 'Personnel',
        dateEcheance: formattedDate,
      });
    } else {
      // Default values for new task
      reset({
        titre: '',
        description: '',
        priorite: 'Moyenne',
        statut: 'À faire',
        categorie: 'Personnel',
        dateEcheance: new Date().toISOString().split('T')[0], // today
      });
    }
  }, [task, reset, isOpen]);

  if (!isOpen) return null;

  const handleFormSubmit = async (data) => {
    await onSubmit(data);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog container */}
      <div className="relative w-full max-w-lg transform overflow-hidden rounded-3xl bg-white shadow-2xl transition-all border border-slate-100 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <h2 className="text-xl font-bold text-slate-900">
            {task ? 'Modifier la tâche' : 'Créer une tâche'}
          </h2>
          <button
            type="button"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-50 hover:text-slate-700"
            onClick={onClose}
          >
            <FiX className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(handleFormSubmit)} className="p-6 space-y-4">
          {/* Title */}
          <div>
            <label htmlFor="titre" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
              Titre <span className="text-red-500">*</span>
            </label>
            <input
              id="titre"
              type="text"
              placeholder="ex: Finaliser la présentation"
              {...register('titre', {
                required: 'Le titre est obligatoire',
                maxLength: { value: 100, message: 'Le titre ne peut pas dépasser 100 caractères' },
              })}
              className={`w-full rounded-xl border px-4 py-2.5 text-sm focus:border-brand-500 focus:outline-hidden focus:ring-1 focus:ring-brand-500 ${
                errors.titre ? 'border-red-300 ring-1 ring-red-500/20' : 'border-slate-200'
              }`}
            />
            {errors.titre && (
              <span className="text-xs text-red-500 mt-1 block">{errors.titre.message}</span>
            )}
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
              Description
            </label>
            <textarea
              id="description"
              rows="3"
              placeholder="Ajouter des notes à cette tâche..."
              {...register('description')}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-brand-500 focus:outline-hidden focus:ring-1 focus:ring-brand-500"
            />
          </div>

          {/* Core Select grids */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {/* Status */}
            <div>
              <label htmlFor="statut" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                Statut
              </label>
              <select
                id="statut"
                {...register('statut')}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm focus:border-brand-500 focus:outline-hidden focus:ring-1 focus:ring-brand-500 bg-white"
              >
                <option value="À faire">À faire</option>
                <option value="En cours">En cours</option>
                <option value="Terminée">Terminée</option>
              </select>
            </div>

            {/* Priority */}
            <div>
              <label htmlFor="priorite" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                Priorité
              </label>
              <select
                id="priorite"
                {...register('priorite')}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm focus:border-brand-500 focus:outline-hidden focus:ring-1 focus:ring-brand-500 bg-white"
              >
                <option value="Faible">Faible</option>
                <option value="Moyenne">Moyenne</option>
                <option value="Haute">Haute</option>
              </select>
            </div>

            {/* Category */}
            <div>
              <label htmlFor="categorie" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                Catégorie
              </label>
              <select
                id="categorie"
                {...register('categorie')}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm focus:border-brand-500 focus:outline-hidden focus:ring-1 focus:ring-brand-500 bg-white"
              >
                <option value="Personnel">Personnel</option>
                <option value="Travail">Travail</option>
                <option value="Études">Études</option>
                <option value="Santé">Santé</option>
                <option value="Autre">Autre</option>
              </select>
            </div>
          </div>

          {/* Date d'échéance */}
          <div>
            <label htmlFor="dateEcheance" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
              Date d'échéance <span className="text-red-500">*</span>
            </label>
            <input
              id="dateEcheance"
              type="date"
              {...register('dateEcheance', { required: 'La date d\'échéance est obligatoire' })}
              className={`w-full rounded-xl border px-4 py-2.5 text-sm focus:border-brand-500 focus:outline-hidden focus:ring-1 focus:ring-brand-500 ${
                errors.dateEcheance ? 'border-red-300 ring-1 ring-red-500/20' : 'border-slate-200'
              }`}
            />
            {errors.dateEcheance && (
              <span className="text-xs text-red-500 mt-1 block">{errors.dateEcheance.message}</span>
            )}
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 border-t border-slate-50 pt-4 mt-6">
            <button
              type="button"
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Annuler
            </button>
            <button
              type="submit"
              className="rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-brand-700 active:bg-brand-800 transition-colors cursor-pointer"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Enregistrement...' : task ? 'Enregistrer les modifications' : 'Créer la tâche'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;
