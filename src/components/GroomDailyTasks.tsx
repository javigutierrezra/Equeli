import React, { useState } from 'react';
import { useEquestrian } from '../context/EquestrianContext';
import { DailyGroomTask } from '../types/equestrian';
import {
  ClipboardList,
  CheckCircle2,
  Circle,
  Clock,
  Printer,
  User,
  Filter,
  Utensils,
  Sun,
  Moon
} from 'lucide-react';

export const GroomDailyTasks: React.FC = () => {
  const { groomTasks, toggleTaskCompleted } = useEquestrian();
  const [selectedGroom, setSelectedGroom] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const groomsList = ['Juan Peticero', 'Beto Peticero', 'Nico Mozo'];

  const filteredTasks = groomTasks.filter(task => {
    if (selectedGroom !== 'all' && task.assignedGroom !== selectedGroom) return false;
    if (selectedCategory !== 'all' && task.category !== selectedCategory) return false;
    return true;
  });

  const completedCount = groomTasks.filter(t => t.completed).length;
  const progressPercent = Math.round((completedCount / groomTasks.length) * 100);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <ClipboardList className="w-6 h-6 text-amber-400" />
            <h2 className="text-xl font-bold text-white">Hoja de Ruta Diaria para Mozos de Cuadra & Peticeros</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Checklist digital sincronizado: Control de raciones exactas para evitar cólicos, salidas a piquetes, curaciones y atención al herrador.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="bg-slate-800 px-4 py-2 rounded-xl border border-slate-700 text-xs">
            <span className="text-slate-400 block text-[10px]">Progreso de la Cuadra</span>
            <div className="flex items-center space-x-2 mt-0.5">
              <span className="font-bold text-emerald-400">{completedCount} de {groomTasks.length} ({progressPercent}%)</span>
            </div>
          </div>

          <button
            onClick={() => window.print()}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 flex items-center space-x-1.5 transition"
          >
            <Printer className="w-4 h-4 text-amber-400" />
            <span>Imprimir Hoja</span>
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-3 bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-xs">
        <span className="text-slate-400 font-semibold flex items-center space-x-1">
          <Filter className="w-3.5 h-3.5" />
          <span>Filtrar por Mozo:</span>
        </span>
        <button
          onClick={() => setSelectedGroom('all')}
          className={`px-3 py-1 rounded-lg font-medium transition ${
            selectedGroom === 'all'
              ? 'bg-amber-500 text-slate-950 font-bold'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          Todos los Mozos
        </button>
        {groomsList.map(g => (
          <button
            key={g}
            onClick={() => setSelectedGroom(g)}
            className={`px-3 py-1 rounded-lg font-medium transition ${
              selectedGroom === g
                ? 'bg-amber-500 text-slate-950 font-bold'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      {/* Task Checklist Items */}
      <div className="space-y-3">
        {filteredTasks.map(task => (
          <div
            key={task.id}
            onClick={() => toggleTaskCompleted(task.id)}
            className={`p-4 rounded-2xl border transition cursor-pointer flex items-start justify-between gap-4 ${
              task.completed
                ? 'bg-slate-900/40 border-slate-800/80 text-slate-500'
                : 'bg-slate-900/90 border-slate-800 hover:border-slate-700 text-slate-200 shadow-md'
            }`}
          >
            <div className="flex items-start space-x-3.5">
              <div className="mt-0.5 flex-shrink-0">
                {task.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-500 hover:text-amber-400 transition" />
                )}
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                    task.completed ? 'bg-slate-800 text-slate-500' : 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
                  }`}>
                    {task.time}
                  </span>
                  <span className={`font-bold text-sm ${task.completed ? 'line-through text-slate-500' : 'text-white'}`}>
                    {task.horseName}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-semibold font-mono">
                    {task.stallCode}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                    {task.category}
                  </span>
                </div>

                <p className={`text-xs mt-1.5 ${task.completed ? 'line-through text-slate-500' : 'text-slate-300'}`}>
                  {task.description}
                </p>

                <div className="mt-2 flex items-center space-x-2 text-[11px] text-slate-500">
                  <User className="w-3 h-3 text-slate-600" />
                  <span>Responsable: <strong className="text-slate-400">{task.assignedGroom}</strong></span>
                </div>
              </div>
            </div>

            <div className="flex-shrink-0 text-right">
              <span className={`text-[11px] font-bold ${
                task.completed ? 'text-emerald-500' : 'text-amber-400'
              }`}>
                {task.completed ? 'Completado' : 'Pendiente'}
              </span>
            </div>
          </div>
        ))}

        {filteredTasks.length === 0 && (
          <div className="p-8 text-center bg-slate-900/60 rounded-2xl border border-slate-800 text-slate-500 text-xs">
            No hay tareas pendientes para este mozo o filtro.
          </div>
        )}
      </div>

    </div>
  );
};
