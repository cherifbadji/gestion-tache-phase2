import React from 'react';
import { FiCalendar, FiEdit3, FiTrash2, FiClock } from 'react-icons/fi';

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  const { _id, titre, description, priorite, statut, categorie, dateEcheance } = task;

  // Format date helper
  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  // Determine if the task is overdue (excluding completed ones)
  const isOverdue = statut !== 'Terminée' && new Date(dateEcheance) < new Date();

  // Priority color tags
  const priorityClasses = {
    Haute: 'bg-red-50 text-red-700 border-red-100',
    Moyenne: 'bg-amber-50 text-amber-700 border-amber-100',
    Faible: 'bg-blue-50 text-blue-700 border-blue-100',
  };

  // Category icons / background
  const categoryClasses = {
    Personnel: 'bg-purple-50 text-purple-700 border-purple-100',
    Travail: 'bg-indigo-50 text-indigo-700 border-indigo-100',
    Études: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    Santé: 'bg-rose-50 text-rose-700 border-rose-100',
    Autre: 'bg-slate-50 text-slate-700 border-slate-100',
  };

  return (
    <div className={`group relative rounded-2xl border bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
      statut === 'Terminée' 
        ? 'opacity-70 border-slate-100 bg-slate-50/50' 
        : isOverdue 
          ? 'border-red-200 ring-2 ring-red-500/5' 
          : 'border-slate-100'
    }`}>
      {/* Upper line: Priority & Category */}
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${priorityClasses[priorite]}`}>
          {priorite}
        </span>
        <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${categoryClasses[categorie]}`}>
          {categorie}
        </span>
      </div>

      {/* Title & Checkbox */}
      <div className="flex items-start gap-3 mb-2">
        <input
          type="checkbox"
          checked={statut === 'Terminée'}
          onChange={() => {
            const nextStatus = statut === 'Terminée' ? 'À faire' : 'Terminée';
            onStatusChange(_id, nextStatus);
          }}
          className="mt-1 h-5 w-5 shrink-0 rounded-md border-slate-300 text-brand-600 focus:ring-brand-500 cursor-pointer"
        />
        <h3 className={`text-base font-semibold text-slate-800 leading-tight ${statut === 'Terminée' ? 'line-through text-slate-400' : ''}`}>
          {titre}
        </h3>
      </div>

      {/* Description */}
      {description && (
        <p className={`text-sm text-slate-500 mb-4 line-clamp-2 ${statut === 'Terminée' ? 'line-through text-slate-400' : ''}`}>
          {description}
        </p>
      )}

      {/* Bottom section: Date & Action buttons */}
      <div className="flex items-center justify-between border-t border-slate-50 pt-3">
        {/* Date badge */}
        <div className={`flex items-center gap-1.5 text-xs font-medium ${
          statut === 'Terminée' 
            ? 'text-slate-400' 
            : isOverdue 
              ? 'text-red-600 animate-pulse' 
              : 'text-slate-500'
        }`}>
          {isOverdue && statut !== 'Terminée' ? (
            <FiClock className="h-4 w-4" />
          ) : (
            <FiCalendar className="h-4 w-4" />
          )}
          <span>{formatDate(dateEcheance)}</span>
          {isOverdue && statut !== 'Terminée' && (
            <span className="font-bold uppercase tracking-wider ml-1 text-[9px] bg-red-100 px-1 py-0.5 rounded-sm">
              En retard
            </span>
          )}
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-1 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            type="button"
            onClick={() => onEdit(task)}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
            title="Modifier"
          >
            <FiEdit3 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(_id)}
            className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 transition-colors"
            title="Supprimer"
          >
            <FiTrash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
