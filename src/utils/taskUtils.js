export const generateId = () => {
  return Date.now() + Math.random().toString(36).substr(2, 9);
};

export const sortTasksByDate = (tasks, order = 'desc') => {
  return [...tasks].sort((a, b) => {
    const dateA = new Date(a.createdAt);
    const dateB = new Date(b.createdAt);
    return order === 'desc' ? dateB - dateA : dateA - dateB;
  });
};

export const sortTasksByPriority = (tasks) => {
  const priorityWeight = { high: 1, medium: 2, low: 3 };
  return [...tasks].sort((a, b) => priorityWeight[a.priority] - priorityWeight[b.priority]);
};

export const filterTasksByStatus = (tasks, status) => {
  if (status === 'all') return tasks;
  return tasks.filter(task => task.status === status);
};

export const filterTasksByPriority = (tasks, priority) => {
  if (priority === 'all') return tasks;
  return tasks.filter(task => task.priority === priority);
};

export const countTasksByStatus = (tasks) => {
  return tasks.reduce((acc, task) => {
    acc[task.status] = (acc[task.status] || 0) + 1;
    return acc;
  }, { active: 0, pending: 0, completed: 0 });
};

export const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('ru-RU', options);
};