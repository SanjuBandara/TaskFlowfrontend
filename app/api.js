export const API_BASE_URL = '/mock'; // points to public/mock folder

export async function fetchTasks(userId) {
  const res = await fetch(`${API_BASE_URL}/Tasks.json`);
  if (!res.ok) throw new Error('Failed to fetch tasks');
  const data = await res.json();
  return userId === 1 ? data.user1 : data.user2;
}

export async function addTask(task) {
  // For mock, just return task with fake id
  return { ...task, id: Date.now() };
}

export async function updateTask(taskId, updatedFields) {
  // For mock, just return updated task
  return { id: taskId, ...updatedFields };
}

export async function deleteTask(taskId) {
  // For mock, just return true
  return true;
}
