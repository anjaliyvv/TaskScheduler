/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { db } from "./lib/firebase";
import { collection, addDoc, onSnapshot, query, updateDoc, doc, deleteDoc } from "firebase/firestore";
import confetti from 'canvas-confetti';
import { Task } from "./types";
import { TaskList } from "./components/TaskList";
import { AddTask } from "./components/AddTask";
import { TaskSummaryChart } from "./components/TaskSummaryChart";

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const [taskToDelete, setTaskToDelete] = useState<string | null>(null);

  useEffect(() => {
    const q = query(collection(db, "tasks"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const tasksData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Task));
      setTasks(tasksData);
    });
    return unsubscribe;
  }, []);

  const handleAddTask = async (task: Omit<Task, 'id'>) => {
    await addDoc(collection(db, "tasks"), task);
  };

  const handleToggleComplete = async (id: string, completed: boolean) => {
    await updateDoc(doc(db, "tasks", id), { completed });

    if (completed) {
      const allCompleted = tasks.every(t => t.id === id ? true : t.completed);
      if (allCompleted && tasks.length > 0) {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    }
  };

  const handleDelete = async () => {
    if (taskToDelete) {
      await deleteDoc(doc(db, "tasks", taskToDelete));
      setTaskToDelete(null);
    }
  };

  const completedTasks = tasks.filter(t => t.completed).length;
  const totalTasks = tasks.length;
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-8">
      <div className="max-w-2xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold text-slate-800">Task Scheduler</h1>
        
        <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-lg font-semibold text-slate-700">Progress</h2>
            <span className="text-sm text-slate-500">{completedTasks} / {totalTasks} tasks</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2.5">
            <div className="bg-indigo-600 h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        <AddTask onAdd={handleAddTask} />
        <TaskSummaryChart tasks={tasks} />
        <TaskList tasks={tasks} onToggleComplete={handleToggleComplete} onDelete={(id) => setTaskToDelete(id)} />
      </div>
      {taskToDelete && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 shadow-xl max-w-sm w-full space-y-4">
            <h3 className="text-lg font-bold text-slate-800">Delete Task</h3>
            <p className="text-slate-600">Are you sure you want to permanently delete this task? This action cannot be undone.</p>
            <div className="flex gap-3 pt-2">
              <button onClick={() => setTaskToDelete(null)} className="flex-1 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg font-medium">Cancel</button>
              <button onClick={handleDelete} className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
