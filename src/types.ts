export interface Task {
  id: string;
  title: string;
  description?: string;
  deadline: string; // ISO string
  priority: 'low' | 'medium' | 'high';
  isRecurring: boolean;
  completed: boolean;
}
