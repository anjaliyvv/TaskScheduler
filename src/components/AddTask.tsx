import { useState } from "react";
import { Task } from "../types";

interface AddTaskProps {
  onAdd: (task: Omit<Task, 'id'>) => void;
}

export function AddTask({ onAdd }: AddTaskProps) {
  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState("");
  const [priority, setPriority] = useState<Task['priority']>('medium');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !deadline) return;
    onAdd({
      title,
      deadline,
      priority,
      isRecurring: false,
      completed: false
    });
    setTitle("");
    setDeadline("");
    setPriority('medium');
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-white rounded-xl shadow-sm border border-slate-200 flex flex-wrap gap-4">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New task title"
        className="flex-1 min-w-[200px] p-2 border border-slate-300 rounded-lg"
      />
      <input
        type="date"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
        className="p-2 border border-slate-300 rounded-lg"
      />
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value as Task['priority'])}
        className="p-2 border border-slate-300 rounded-lg"
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <button type="submit" className="flex-1 sm:flex-none px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium">Add Task</button>
    </form>
  );
}
