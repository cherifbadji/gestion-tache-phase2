import React, { useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import ConfirmDialog from '../components/ConfirmDialog';
import { TaskListSkeleton } from '../components/SkeletonLoader';
import { FiPlus, FiSearch, FiSliders, FiList, FiColumns, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, pages: 1, limit: 9 });
  const [loading, setLoading] = useState(true);

  // Filters state
  const [statut, setStatut] = useState('');
  const [priorite, setPriorite] = useState('');
  const [categorie, setCategorie] = useState('');
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [trierPar, setTrierPar] = useState('dateCreation');
  const [page, setPage] = useState(1);

  // Layout preference
  const [layout, setLayout] = useState('list'); // 'list' or 'kanban'

  // Modals state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1); // reset to page 1 on search change
    }, 400);

    return () => clearTimeout(handler);
  }, [search]);

  // Fetch tasks helper
  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const params = {
        page,
        limit: layout === 'kanban' ? 50 : 9, // fetch all for kanban to group locally
        statut: layout === 'kanban' ? '' : statut, // ignore status filter in kanban view to distribute columns
        priorite,
        categorie,
        trierPar,
        recherche: debouncedSearch,
      };

      const res = await api.get('/api/tasks', { params });
      if (res.data.success) {
        setTasks(res.data.tasks);
        setPagination(res.data.pagination);
      }
    } catch (error) {
      console.error('Error fetching tasks:', error);
      toast.error('Erreur lors du chargement des tâches.');
    } finally {
      setLoading(false);
    }
  }, [page, statut, priorite, categorie, trierPar, debouncedSearch, layout]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // Handle task status quick update (checkbox click)
  const handleStatusChange = async (taskId, nextStatus) => {
    try {
      const res = await api.put(`/api/tasks/${taskId}`, { statut: nextStatus });
      if (res.data.success) {
        toast.success(`Statut mis à jour : ${nextStatus}`);
        fetchTasks();
      }
    } catch (error) {
      console.error('Error changing task status:', error);
      toast.error('Erreur lors de la mise à jour du statut.');
    }
  };

  // Handle task submission (create or edit)
  const handleModalSubmit = async (taskData) => {
    try {
      if (selectedTask) {
        // Update task
        const res = await api.put(`/api/tasks/${selectedTask._id}`, taskData);
        if (res.data.success) {
          toast.success('Tâche modifiée avec succès.');
          fetchTasks();
        }
      } else {
        // Create task
        const res = await api.post('/api/tasks', taskData);
        if (res.data.success) {
          toast.success('Tâche ajoutée avec succès.');
          fetchTasks();
        }
      }
    } catch (error) {
      console.error('Error saving task:', error);
      toast.error(error.response?.data?.message || 'Erreur lors de l\'enregistrement de la tâche.');
    }
  };

  // Open task edit modal
  const openEditModal = (task) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  // Open task create modal
  const openCreateModal = () => {
    setSelectedTask(null);
    setIsModalOpen(true);
  };

  // Trigger task deletion flow
  const triggerDelete = (taskId) => {
    setTaskToDelete(taskId);
    setIsConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!taskToDelete) return;
    try {
      const res = await api.delete(`/api/tasks/${taskToDelete}`);
      if (res.data.success) {
        toast.success('Tâche supprimée avec succès.');
        fetchTasks();
      }
    } catch (error) {
      console.error('Error deleting task:', error);
      toast.error('Erreur lors de la suppression.');
    } finally {
      setIsConfirmOpen(false);
      setTaskToDelete(null);
    }
  };

  // Reset all filters
  const resetFilters = () => {
    setStatut('');
    setPriorite('');
    setCategorie('');
    setSearch('');
    setTrierPar('dateCreation');
    setPage(1);
  };

  // Partition tasks for Kanban columns
  const kanbanColumns = {
    'À faire': tasks.filter((t) => t.statut === 'À faire'),
    'En cours': tasks.filter((t) => t.statut === 'En cours'),
    'Terminée': tasks.filter((t) => t.statut === 'Terminée'),
  };

  return (
    <div className="space-y-6">
      {/* Header section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Mes tâches</h1>
          <p className="text-sm text-slate-500 mt-1">
            Gérez, filtrez et suivez vos tâches quotidiennes.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {/* Layout switches */}
          <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200">
            <button
              type="button"
              onClick={() => {
                setLayout('list');
                setPage(1);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                layout === 'list' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <FiList className="h-4 w-4" />
              Liste
            </button>
            <button
              type="button"
              onClick={() => {
                setLayout('kanban');
                setPage(1);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                layout === 'kanban' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <FiColumns className="h-4 w-4" />
              Kanban
            </button>
          </div>

          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-500/10 hover:bg-brand-700 active:bg-brand-800 transition-colors cursor-pointer"
          >
            <FiPlus className="h-5 w-5" />
            Ajouter
          </button>
        </div>
      </div>

      {/* Search and Filters panel */}
      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-xs space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {/* Search Input */}
          <div className="relative lg:col-span-2">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <FiSearch className="h-5 w-5" />
            </div>
            <input
              type="text"
              placeholder="Rechercher par titre..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-slate-200 pl-10 pr-4 py-2.5 text-sm focus:border-brand-500 focus:outline-hidden focus:ring-1 focus:ring-brand-500"
            />
          </div>

          {/* Category Filter */}
          <select
            value={categorie}
            onChange={(e) => {
              setCategorie(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm focus:border-brand-500 focus:outline-hidden focus:ring-1 focus:ring-brand-500 bg-white"
          >
            <option value="">Toutes les catégories</option>
            <option value="Personnel">Personnel</option>
            <option value="Travail">Travail</option>
            <option value="Études">Études</option>
            <option value="Santé">Santé</option>
            <option value="Autre">Autre</option>
          </select>

          {/* Priority Filter */}
          <select
            value={priorite}
            onChange={(e) => {
              setPriorite(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm focus:border-brand-500 focus:outline-hidden focus:ring-1 focus:ring-brand-500 bg-white"
          >
            <option value="">Toutes les priorités</option>
            <option value="Faible">Faible</option>
            <option value="Moyenne">Moyenne</option>
            <option value="Haute">Haute</option>
          </select>

          {/* Sorting / Status (if list view) */}
          {layout === 'list' ? (
            <select
              value={statut}
              onChange={(e) => {
                setStatut(e.target.value);
                setPage(1);
              }}
              className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm focus:border-brand-500 focus:outline-hidden focus:ring-1 focus:ring-brand-500 bg-white"
            >
              <option value="">Tous les statuts</option>
              <option value="À faire">À faire</option>
              <option value="En cours">En cours</option>
              <option value="Terminée">Terminée</option>
            </select>
          ) : (
            <div className="flex items-center text-xs text-slate-400 font-semibold italic border border-slate-100 rounded-xl px-4 py-2.5 justify-center bg-slate-50/50">
              Colonnes Kanban actives
            </div>
          )}
        </div>

        {/* Sort and Reset Row */}
        <div className="flex flex-wrap items-center justify-between border-t border-slate-50 pt-4 gap-3">
          <div className="flex items-center gap-2.5">
            <FiSliders className="text-slate-400 h-4.5 w-4.5" />
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mr-2">
              Trier par
            </span>
            <div className="inline-flex gap-2">
              {[
                { value: 'dateCreation', label: 'Création' },
                { value: 'dateEcheance', label: 'Échéance' },
                { value: 'alphabetique', label: 'A-Z' },
              ].map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setTrierPar(opt.value)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all border cursor-pointer ${
                    trierPar === opt.value
                      ? 'bg-slate-100 text-slate-900 border-slate-200'
                      : 'bg-white text-slate-500 border-slate-100 hover:bg-slate-50 hover:text-slate-800'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={resetFilters}
            className="text-xs font-semibold text-brand-600 hover:text-brand-500 transition-colors cursor-pointer"
          >
            Réinitialiser les filtres
          </button>
        </div>
      </div>

      {/* Main tasks layout area */}
      {loading ? (
        <TaskListSkeleton />
      ) : tasks.length === 0 ? (
        <div className="rounded-2xl border border-slate-100 bg-white p-12 text-center shadow-xs">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-slate-50 text-slate-400 mb-4">
            <FiSearch className="h-6 w-6" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900">Aucune tâche trouvée</h3>
          <p className="mt-1 text-sm text-slate-500">
            Essayez de modifier vos filtres ou de créer une nouvelle tâche pour commencer.
          </p>
        </div>
      ) : layout === 'list' ? (
        /* List Layout Grid */
        <div className="space-y-6">
          <div className="grid gap-5 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={openEditModal}
                onDelete={triggerDelete}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>

          {/* Pagination Controls */}
          {pagination.pages > 1 && (
            <div className="flex items-center justify-between border-t border-slate-100 pt-6">
              <span className="text-sm text-slate-500">
                Affichage de <span className="font-semibold text-slate-800">{tasks.length}</span> tâches sur{' '}
                <span className="font-semibold text-slate-800">{pagination.total}</span>
              </span>
              <div className="inline-flex items-center gap-1">
                <button
                  type="button"
                  disabled={page === 1}
                  onClick={() => setPage((p) => Math.max(p - 1, 1))}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <FiChevronLeft className="h-5 w-5" />
                </button>
                <span className="text-sm text-slate-600 px-3">
                  Page <span className="font-semibold">{page}</span> sur {pagination.pages}
                </span>
                <button
                  type="button"
                  disabled={page === pagination.pages}
                  onClick={() => setPage((p) => Math.min(p + 1, pagination.pages))}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <FiChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Kanban Layout */
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {Object.entries(kanbanColumns).map(([colName, colTasks]) => (
            <div key={colName} className="rounded-2xl bg-slate-100/50 p-4 border border-slate-200/40 flex flex-col min-h-[450px]">
              {/* Column Header */}
              <div className="flex items-center justify-between mb-4 px-1.5">
                <div className="flex items-center gap-2">
                  <span className={`inline-block h-2.5 w-2.5 rounded-full ${
                    colName === 'À faire' ? 'bg-slate-400' : colName === 'En cours' ? 'bg-amber-400' : 'bg-emerald-500'
                  }`} />
                  <h3 className="font-semibold text-slate-700 text-sm">{colName}</h3>
                </div>
                <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-xs font-bold text-slate-600">
                  {colTasks.length}
                </span>
              </div>

              {/* Column Tasks */}
              <div className="flex-1 space-y-4 overflow-y-auto">
                {colTasks.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-xs text-slate-400 italic">
                    Aucune tâche ici
                  </div>
                ) : (
                  colTasks.map((task) => (
                    <TaskCard
                      key={task._id}
                      task={task}
                      onEdit={openEditModal}
                      onDelete={triggerDelete}
                      onStatusChange={handleStatusChange}
                    />
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Creation/Edit Modal */}
      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleModalSubmit}
        task={selectedTask}
      />

      {/* Delete Confirmation modal */}
      <ConfirmDialog
        isOpen={isConfirmOpen}
        title="Supprimer la tâche"
        message="Êtes-vous sûr de vouloir supprimer cette tâche ? Cette action est irréversible."
        confirmText="Supprimer"
        onConfirm={handleConfirmDelete}
        onCancel={() => setIsConfirmOpen(false)}
      />
    </div>
  );
};

export default Tasks;
