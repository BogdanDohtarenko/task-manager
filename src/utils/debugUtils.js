// Функция для демонстрации console.table
export const logTasksTable = (tasks) => {
  console.group('📋 Список задач');
  console.table(tasks.map(({ id, title, priority, status }) => ({
    ID: id,
    Название: title,
    Приоритет: priority,
    Статус: status
  })));
  console.groupEnd();
};

// Функция с точками останова для демонстрации Sources
export const calculateTaskStats = (tasks) => {
  debugger; // Точка останова
  
  const total = tasks.length;
  const completed = tasks.filter(t => t.status === 'completed').length;
  const active = tasks.filter(t => t.status === 'active').length;
  const pending = tasks.filter(t => t.status === 'pending').length;
  
  const completionRate = total > 0 ? (completed / total * 100).toFixed(1) : 0;
  
  debugger; // Еще одна точка останова
  
  return {
    total,
    completed,
    active,
    pending,
    completionRate
  };
};

// Функция для демонстрации производительности
export const measurePerformance = (fn, label) => {
  console.time(label);
  const result = fn();
  console.timeEnd(label);
  return result;
};