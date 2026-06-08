'use client';

import { useState } from 'react';
import { Task } from '@prisma/client';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, CircleDashed, Clock, ChevronRight } from 'lucide-react';
import { ReactNode } from 'react';

type Role = 'annotator' | 'client';
type Status = 'pending' | 'in_progress' | 'done';

const STATUS_ORDER: Status[] = ['pending', 'in_progress', 'done'];

export default function TaskBoard({ initialTasks }: { initialTasks: Task[] }) {
  const [role, setRole] = useState<Role>('annotator');
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [isUpdating, setIsUpdating] = useState<string | null>(null);

  const handleStatusUpdate = async (taskId: string, currentStatus: string) => {
    // Only allow forward movement
    const currentIndex = STATUS_ORDER.indexOf(currentStatus as Status);
    if (currentIndex === -1 || currentIndex >= STATUS_ORDER.length - 1) return;
    
    const nextStatus = STATUS_ORDER[currentIndex + 1];
    
    setIsUpdating(taskId);
    
    // Optimistic update
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: nextStatus } : t));

    try {
      const res = await fetch(`/api/tasks/${taskId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus })
      });
      if (!res.ok) throw new Error('Update failed');
    } catch (error) {
      console.error(error);
      // Revert on failure
      setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: currentStatus } : t));
    } finally {
      setIsUpdating(null);
    }
  };

  const pendingTasks = tasks.filter(t => t.status === 'pending');
  const inProgressTasks = tasks.filter(t => t.status === 'in_progress');
  const doneTasks = tasks.filter(t => t.status === 'done');
  
  const totalTasks = tasks.length;
  const progressPercent = totalTasks === 0 ? 0 : Math.round((doneTasks.length / totalTasks) * 100);

  return (
    <div className="space-y-6">
      {/* Role Toggle */}
      <div className="flex items-center gap-4 bg-white/5 p-1 rounded-lg w-max border border-white/10">
        <button 
          onClick={() => setRole('annotator')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${role === 'annotator' ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25' : 'text-gray-400 hover:text-white'}`}
        >
          Annotator
        </button>
        <button 
          onClick={() => setRole('client')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${role === 'client' ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25' : 'text-gray-400 hover:text-white'}`}
        >
          Client
        </button>
      </div>

      <AnimatePresence mode="wait">
        {role === 'annotator' ? (
          <motion.div 
            key="annotator"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {/* Pending Column */}
            <TaskColumn 
              title="Pending" 
              icon={<CircleDashed className="w-5 h-5 text-gray-400" />}
              tasks={pendingTasks} 
              onUpdate={handleStatusUpdate}
              isUpdating={isUpdating}
              nextLabel="Start"
            />
            {/* In Progress Column */}
            <TaskColumn 
              title="In Progress" 
              icon={<Clock className="w-5 h-5 text-amber-400" />}
              tasks={inProgressTasks} 
              onUpdate={handleStatusUpdate}
              isUpdating={isUpdating}
              nextLabel="Complete"
            />
            {/* Done Column */}
            <TaskColumn 
              title="Done" 
              icon={<CheckCircle2 className="w-5 h-5 text-emerald-400" />}
              tasks={doneTasks} 
              onUpdate={handleStatusUpdate}
              isUpdating={isUpdating}
            />
          </motion.div>
        ) : (
          <motion.div 
            key="client"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass-panel p-8"
          >
            <h2 className="text-2xl font-semibold mb-6">Project Progress</h2>
            
            <div className="mb-8">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">Overall Completion</span>
                <span className="font-bold text-emerald-400">{progressPercent}%</span>
              </div>
              <div className="h-4 bg-white/5 rounded-full overflow-hidden border border-white/10">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-blue-500 to-emerald-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <StatCard title="Pending" count={pendingTasks.length} icon={<CircleDashed className="w-6 h-6 text-gray-400" />} />
              <StatCard title="In Progress" count={inProgressTasks.length} icon={<Clock className="w-6 h-6 text-amber-400" />} />
              <StatCard title="Done" count={doneTasks.length} icon={<CheckCircle2 className="w-6 h-6 text-emerald-400" />} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface TaskColumnProps {
  title: string;
  icon: ReactNode;
  tasks: Task[];
  onUpdate: (taskId: string, currentStatus: string) => void;
  isUpdating: string | null;
  nextLabel?: string;
}

function TaskColumn({ title, icon, tasks, onUpdate, isUpdating, nextLabel }: TaskColumnProps) {
  return (
    <div className="glass-panel p-4 flex flex-col h-[600px]">
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/10">
        <div className="flex items-center gap-2">
          {icon}
          <h3 className="font-semibold">{title}</h3>
        </div>
        <span className="bg-white/10 px-2 py-0.5 rounded-full text-xs font-medium text-gray-300">
          {tasks.length}
        </span>
      </div>
      
      <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
        <AnimatePresence>
          {tasks.map((task: Task) => (
            <motion.div 
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              key={task.id} 
              className="glass-card p-4 flex flex-col gap-3 group"
            >
              <div>
                <h4 className="font-medium text-white mb-1 leading-tight">{task.title}</h4>
                <p className="text-xs text-gray-400">{task.projectName}</p>
              </div>
              
              {nextLabel && (
                <button
                  disabled={isUpdating === task.id}
                  onClick={() => onUpdate(task.id, task.status)}
                  className="mt-auto w-full flex items-center justify-center gap-1 py-1.5 px-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-md text-sm font-medium transition-colors disabled:opacity-50"
                >
                  {isUpdating === task.id ? 'Updating...' : nextLabel}
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              )}
            </motion.div>
          ))}
          {tasks.length === 0 && (
            <div className="h-full flex items-center justify-center text-sm text-gray-500 italic">
              No tasks
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function StatCard({ title, count, icon }: { title: string, count: number, icon: ReactNode }) {
  return (
    <div className="glass-card p-6 flex flex-col items-center justify-center text-center gap-2">
      {icon}
      <h4 className="text-gray-400 text-sm font-medium">{title}</h4>
      <p className="text-3xl font-bold text-white">{count}</p>
    </div>
  );
}
