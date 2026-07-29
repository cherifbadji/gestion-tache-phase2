import React from 'react';

export const StatsSkeleton = () => {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="animate-pulse rounded-2xl bg-white p-5 border border-slate-100 shadow-xs">
          <div className="h-4 w-16 rounded-md bg-slate-200 mb-3"></div>
          <div className="h-8 w-12 rounded-md bg-slate-300"></div>
        </div>
      ))}
    </div>
  );
};

export const TaskCardSkeleton = () => {
  return (
    <div className="animate-pulse rounded-xl bg-white p-5 border border-slate-100 shadow-xs">
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="h-6 w-3/4 rounded-md bg-slate-300"></div>
        <div className="h-5 w-12 rounded-full bg-slate-200"></div>
      </div>
      <div className="h-4 w-full rounded-md bg-slate-200 mb-2"></div>
      <div className="h-4 w-5/6 rounded-md bg-slate-200 mb-5"></div>
      <div className="flex items-center justify-between border-t border-slate-50 pt-3">
        <div className="h-5 w-24 rounded-md bg-slate-200"></div>
        <div className="h-5 w-20 rounded-md bg-slate-200"></div>
      </div>
    </div>
  );
};

export const TaskListSkeleton = () => {
  return (
    <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {[...Array(6)].map((_, i) => (
        <TaskCardSkeleton key={i} />
      ))}
    </div>
  );
};

export const ChartSkeleton = () => {
  return (
    <div className="animate-pulse rounded-2xl bg-white p-6 border border-slate-100 shadow-xs flex flex-col justify-between h-[300px]">
      <div className="h-5 w-40 rounded-md bg-slate-300 mb-4"></div>
      <div className="flex-1 w-full bg-slate-100 rounded-md flex items-end justify-around p-4 gap-2">
        <div className="h-1/3 w-12 bg-slate-200 rounded-t-sm"></div>
        <div className="h-2/3 w-12 bg-slate-200 rounded-t-sm"></div>
        <div className="h-1/2 w-12 bg-slate-200 rounded-t-sm"></div>
        <div className="h-4/5 w-12 bg-slate-200 rounded-t-sm"></div>
      </div>
    </div>
  );
};
