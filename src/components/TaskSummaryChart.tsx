import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Task } from '../types';

interface TaskSummaryChartProps {
  tasks: Task[];
}

export function TaskSummaryChart({ tasks }: TaskSummaryChartProps) {
  const completedTasks = tasks.filter(t => t.completed);
  
  const data = [
    { name: 'Low', value: completedTasks.filter(t => t.priority === 'low').length, color: '#60a5fa' }, // blue-400
    { name: 'Medium', value: completedTasks.filter(t => t.priority === 'medium').length, color: '#facc15' }, // yellow-400
    { name: 'High', value: completedTasks.filter(t => t.priority === 'high').length, color: '#f87171' }, // red-400
  ].filter(item => item.value > 0);

  if (data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-slate-500 bg-white rounded-xl border border-slate-200">
        <p className="text-sm">No completed tasks yet.</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-80">
      <h2 className="text-lg font-semibold text-slate-700 mb-4">Completed Tasks by Priority</h2>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
