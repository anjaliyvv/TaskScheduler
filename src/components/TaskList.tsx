import { useState, useMemo } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Task } from "../types";
import { Check, Trash2, Inbox, Search } from "lucide-react";

interface TaskListProps {
  tasks: Task[];
  onToggleComplete: (id: string, completed: boolean) => void;
  onDelete: (id: string) => void;
}

export function TaskList({ tasks, onToggleComplete, onDelete }: TaskListProps) {
  const [sortBy, setSortBy] = useState<'priority' | 'deadline'>('deadline');
  const [searchQuery, setSearchQuery] = useState('');

  const priorityColors = {
    low: 'bg-blue-100 text-blue-600',
    medium: 'bg-yellow-100 text-yellow-600',
    high: 'bg-red-100 text-red-600',
  };

  const priorityOrder = { high: 3, medium: 2, low: 1 };

  const sortedAndFilteredTasks = useMemo(() => {
    let filtered = tasks.filter(task =>
      task.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return [...filtered].sort((a, b) => {
      if (sortBy === 'priority') {
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      }
      return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
    });
  }, [tasks, sortBy, searchQuery]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tasks..."
            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as 'priority' | 'deadline')}
          className="p-2 border border-slate-300 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="deadline">Sort by Deadline</option>
          <option value="priority">Sort by Priority</option>
        </select>
      </div>
      <AnimatePresence mode="popLayout">
        {sortedAndFilteredTasks.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-12 text-slate-500 bg-white rounded-xl border border-slate-200"
          >
            <Inbox className="mx-auto w-12 h-12 text-slate-300 mb-4" />
            <p className="font-semibold text-slate-700">No tasks found</p>
            <p className="text-sm">Try a different search query or add a new task!</p>
          </motion.div>
        ) : (
          sortedAndFilteredTasks.map((task) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              layout
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className={`flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border ${
                !task.completed && new Date(task.deadline).setHours(0, 0, 0, 0) < new Date().setHours(0, 0, 0, 0)
                  ? 'border-red-200 bg-red-50/30'
                  : 'border-slate-200'
              }`}
            >
              <div className="flex items-center gap-4">
                <button
                  onClick={() => onToggleComplete(task.id, !task.completed)}
                  className={`p-2 rounded-lg transition-colors ${task.completed ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-400'}`}
                >
                  <Check size={20} />
                </button>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className={`font-semibold ${task.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>{task.title}</h3>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${priorityColors[task.priority]}`}>{task.priority}</span>
                    {!task.completed && new Date(task.deadline).setHours(0, 0, 0, 0) < new Date().setHours(0, 0, 0, 0) && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-red-100 text-red-600">Overdue</span>
                    )}
                  </div>
                  <p className="text-sm text-slate-500">{new Date(task.deadline).toLocaleDateString()}</p>
                </div>
              </div>
              <button onClick={() => onDelete(task.id)} className="text-slate-400 hover:text-red-600 transition-colors">
                <Trash2 size={20} />
              </button>
            </motion.div>
          ))
        )}
      </AnimatePresence>
    </div>
  );
}
