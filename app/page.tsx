'use client';
import { useEffect, useState } from 'react';
import Header from '@/components/Header';
import DashboardSection from '@/components/DashboardSection';
import { fetchTasks, addTask, updateTask, deleteTask } from './api';


type Task = {
  id: number;
  title: string;
  description: string;
  date: string;
  status: string;
};

type Tasks = {
  user1: Task[];
  user2: Task[];
};



export default function Home() {
  const [tasks, setTasks] = useState<Tasks>({ user1: [], user2: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const user1Tasks = await fetchTasks(1);
        const user2Tasks = await fetchTasks(2);
        setTasks({ user1: user1Tasks, user2: user2Tasks });
      } catch (err) {
        console.error('Error fetching tasks:', err);
      } finally {
        setLoading(false);
      }
    };
    loadTasks();
  }, []);

  const handleStatusChange = async (taskId: number, newStatus: string) => {
    try {
      await updateTask(taskId, { status: newStatus });
      setTasks(prev => ({
        user1: prev.user1.map(t => t.id === taskId ? { ...t, status: newStatus } : t),
        user2: prev.user2.map(t => t.id === taskId ? { ...t, status: newStatus } : t)
      }));
    } catch (err) {
      console.error('Error updating task:', err);
    }
  };

  const handleDelete = async (taskId: number) => {
    if (!confirm('Are you sure you want to delete this task?')) return;
    try {
      await deleteTask(taskId);
      setTasks(prev => ({
        user1: prev.user1.filter(t => t.id !== taskId),
        user2: prev.user2.filter(t => t.id !== taskId)
      }));
    } catch (err) {
      console.error('Error deleting task:', err);
    }
  };

  const handleEdit = async (task: Task) => {
    const newTitle = prompt('Edit task title', task.title);
    const newDescription = prompt('Edit task description', task.description);
    if (!newTitle || !newDescription) return;

    try {
      const updated = await updateTask(task.id, { title: newTitle, description: newDescription });
      setTasks(prev => ({
        user1: prev.user1.map(t => t.id === task.id ? updated : t),
        user2: prev.user2.map(t => t.id === task.id ? updated : t)
      }));
    } catch (err) {
      console.error('Error editing task:', err);
    }
  };

  const handleAddTask = async (user: 'user1' | 'user2') => {
    const newTaskData = {
      title: 'New Task',
      description: 'Click edit to update task details.',
      date: new Date().toISOString(),
      status: 'Not Started',
      userId: user === 'user1' ? 1 : 2
    };

    try {
      const newTask = await addTask(newTaskData);
      setTasks(prev => ({
        ...prev,
        [user]: [...prev[user], newTask]
      }));
    } catch (err) {
      console.error('Error adding task:', err);
    }
  };

  if (loading) return <div className="text-white p-8">Loading tasks...</div>;

  return (
    <div className="h-screen flex bg-slate-950 text-white">
      <Header />
      <main className="flex flex-1 overflow-hidden">
        <section className="flex-1 p-8 bg-slate-900 overflow-y-auto border-r border-slate-800">
          <DashboardSection
            userName="User 1"
            tasks={tasks.user1}
            onStatusChange={handleStatusChange}
            onDelete={handleDelete}
            onEdit={handleEdit}
            onAddTask={() => handleAddTask('user1')}
            userColor="purple"
          />
        </section>

        <section className="flex-1 p-8 bg-slate-900 overflow-y-auto">
          <DashboardSection
            userName="User 2"
            tasks={tasks.user2}
            onStatusChange={handleStatusChange}
            onDelete={handleDelete}
            onEdit={handleEdit}
            onAddTask={() => handleAddTask('user2')}
            userColor="blue"
          />
        </section>
      </main>
    </div>
  );
}
