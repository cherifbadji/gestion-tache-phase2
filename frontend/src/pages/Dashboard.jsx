import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { StatsSkeleton, ChartSkeleton } from '../components/SkeletonLoader';
import { FiCheckSquare, FiLoader, FiList, FiAlertCircle, FiClipboard, FiPlus } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import TaskModal from '../components/TaskModal';
import toast from 'react-hot-toast';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  PieChart,
  Pie,
  Legend,
} from 'recharts';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await api.get('/api/tasks/stats');
      if (res.data.success) {
        setStats(res.data);
      }
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      toast.error('Erreur lors du chargement des statistiques du tableau de bord.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleCreateTask = async (taskData) => {
    try {
      const res = await api.post('/api/tasks', taskData);
      if (res.data.success) {
        toast.success('Tâche créée avec succès !');
        fetchStats(); // Refresh stats after creation
      }
    } catch (error) {
      console.error('Error creating task:', error);
      toast.error(error.response?.data?.message || 'Erreur lors de la création de la tâche.');
    }
  };

  if (loading && !stats) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 rounded-md bg-slate-200 animate-pulse"></div>
        <StatsSkeleton />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <ChartSkeleton />
          <ChartSkeleton />
        </div>
      </div>
    );
  }

  const { stats: counts, charts } = stats || {
    stats: { total: 0, terminees: 0, enCours: 0, aFaire: 0, enRetard: 0 },
    charts: { category: [], status: [], priority: [] },
  };

  // Stats Card configurations
  const statCards = [
    {
      title: 'Total des tâches',
      value: counts.total,
      icon: FiClipboard,
      color: 'text-blue-600 bg-blue-50 border-blue-100',
    },
    {
      title: 'À faire',
      value: counts.aFaire,
      icon: FiList,
      color: 'text-slate-600 bg-slate-50 border-slate-200',
    },
    {
      title: 'En cours',
      value: counts.enCours,
      icon: FiLoader,
      color: 'text-amber-600 bg-amber-50 border-amber-100',
      animate: 'animate-spin-slow',
    },
    {
      title: 'Terminées',
      value: counts.terminees,
      icon: FiCheckSquare,
      color: 'text-emerald-600 bg-emerald-50 border-emerald-100',
    },
    {
      title: 'En retard',
      value: counts.enRetard,
      icon: FiAlertCircle,
      color: counts.enRetard > 0 ? 'text-red-600 bg-red-50 border-red-100 animate-pulse' : 'text-slate-400 bg-slate-50 border-slate-100',
    },
  ];

  // Recharts color palettes
  const PRIORITY_COLORS = {
    Haute: '#ef4444', // red
    Moyenne: '#f59e0b', // amber
    Faible: '#3b82f6', // blue
  };

  const CATEGORY_COLORS = {
    Personnel: '#a855f7', // purple
    Travail: '#6366f1', // indigo
    Études: '#10b981', // emerald
    Santé: '#f43f5e', // rose
    Autre: '#64748b', // slate
  };

  // Default color mapper for dynamic values
  const COLORS = ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#a855f7', '#6366f1'];

  return (
    <div className="space-y-8">
      {/* Welcome header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            Bonjour, {user?.nom} !
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Voici un aperçu de vos tâches et de votre productivité actuelle.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-500/10 hover:bg-brand-700 active:bg-brand-800 transition-all cursor-pointer w-fit self-start sm:self-auto"
        >
          <FiPlus className="h-5 w-5" />
          Nouvelle tâche
        </button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              className={`rounded-2xl border p-5 bg-white shadow-xs transition-all duration-300 hover:shadow-md ${
                card.color
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {card.title}
                </span>
                <Icon className={`h-5 w-5 ${card.animate || ''}`} />
              </div>
              <p className="mt-3 text-3xl font-bold tracking-tight text-slate-800">
                {card.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Chart blocks */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Priority breakdown (Bar Chart) */}
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs flex flex-col h-[380px]">
          <h2 className="text-base font-bold text-slate-800 mb-4">Répartition par priorité</h2>
          <div className="flex-1 min-h-0 w-full">
            {charts.priority.length === 0 ? (
              <div className="flex h-full items-center justify-center text-sm text-slate-400">
                Aucune donnée à afficher. Créez des tâches pour voir les graphiques.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={charts.priority} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      border: '1px solid #f1f5f9',
                      borderRadius: '12px',
                      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)',
                    }}
                  />
                  <Bar dataKey="value" name="Tâches" radius={[8, 8, 0, 0]}>
                    {charts.priority.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={PRIORITY_COLORS[entry.name] || '#64748b'}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Category breakdown (Pie Chart) */}
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs flex flex-col h-[380px]">
          <h2 className="text-base font-bold text-slate-800 mb-4">Répartition par catégorie</h2>
          <div className="flex-1 min-h-0 w-full">
            {charts.category.length === 0 ? (
              <div className="flex h-full items-center justify-center text-sm text-slate-400">
                Aucune donnée à afficher. Créez des tâches pour voir les graphiques.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={charts.category}
                    cx="50%"
                    cy="45%"
                    innerRadius={65}
                    outerRadius={90}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {charts.category.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={CATEGORY_COLORS[entry.name] || COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      border: '1px solid #f1f5f9',
                      borderRadius: '12px',
                      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)',
                    }}
                  />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>

      {/* Task Creation Modal */}
      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateTask}
      />
    </div>
  );
};

export default Dashboard;
