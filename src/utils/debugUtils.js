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

export const calculateTaskStats = (tasks) => {
  debugger; 
  
  const total = tasks.length;
  const completed = tasks.filter(t => t.status === 'completed').length;
  const active = tasks.filter(t => t.status === 'active').length;
  const pending = tasks.filter(t => t.status === 'pending').length;
  
  const completionRate = total > 0 ? (completed / total * 100).toFixed(1) : 0;
  
  debugger; 
  
  return {
    total,
    completed,
    active,
    pending,
    completionRate
  };
};

export const measurePerformance = (fn, label) => {
  console.time(label);
  const result = fn();
  console.timeEnd(label);
  return result;
};

export const setupDragDropDebug = () => {
  document.addEventListener('dragstart', (e) => {
    console.group('🖱️ Drag Start Event');
    console.log('Target:', e.target);
    console.log('Data:', e.dataTransfer);
    console.groupEnd();
  });

  document.addEventListener('drop', (e) => {
    console.group('📌 Drop Event');
    console.log('Target:', e.target);
    console.log('Position:', { x: e.clientX, y: e.clientY });
    console.groupEnd();
  });
};