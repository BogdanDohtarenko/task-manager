import { 
  generateId, 
  sortTasksByDate, 
  sortTasksByPriority, 
  filterTasksByStatus, 
  filterTasksByPriority,
  countTasksByStatus,
  formatDate 
} from './taskUtils';

describe('Task Utilities', () => {
  const mockTasks = [
    { id: 1, title: 'Задача 1', priority: 'medium', status: 'active', createdAt: '2025-03-15' },
    { id: 2, title: 'Задача 2', priority: 'high', status: 'completed', createdAt: '2025-03-16' },
    { id: 3, title: 'Задача 3', priority: 'low', status: 'pending', createdAt: '2025-03-14' },
    { id: 4, title: 'Задача 4', priority: 'high', status: 'active', createdAt: '2025-03-17' },
  ];

  test('generateId should return a unique string', () => {
    const id1 = generateId();
    const id2 = generateId();
    
    expect(id1).toBeDefined();
    expect(id2).toBeDefined();
    expect(id1).not.toBe(id2);
    expect(typeof id1).toBe('string');
  });

  test('sortTasksByDate should sort tasks by date descending by default', () => {
    const sorted = sortTasksByDate(mockTasks);
    
    expect(sorted[0].createdAt).toBe('2025-03-17');
    expect(sorted[1].createdAt).toBe('2025-03-16');
    expect(sorted[2].createdAt).toBe('2025-03-15');
    expect(sorted[3].createdAt).toBe('2025-03-14');
  });

  test('sortTasksByDate should sort tasks by date ascending', () => {
    const sorted = sortTasksByDate(mockTasks, 'asc');
    
    expect(sorted[0].createdAt).toBe('2025-03-14');
    expect(sorted[3].createdAt).toBe('2025-03-17');
  });

  test('sortTasksByPriority should sort by priority (high -> medium -> low)', () => {
    const sorted = sortTasksByPriority(mockTasks);
    
    expect(sorted[0].priority).toBe('high');
    expect(sorted[1].priority).toBe('high');
    expect(sorted[2].priority).toBe('medium');
    expect(sorted[3].priority).toBe('low');
  });

  test('filterTasksByStatus should filter by active status', () => {
    const filtered = filterTasksByStatus(mockTasks, 'active');
    
    expect(filtered).toHaveLength(2);
    expect(filtered.every(task => task.status === 'active')).toBe(true);
  });

  test('filterTasksByStatus should return all tasks when status is "all"', () => {
    const filtered = filterTasksByStatus(mockTasks, 'all');
    
    expect(filtered).toHaveLength(4);
    expect(filtered).toEqual(mockTasks);
  });

  test('filterTasksByPriority should filter by high priority', () => {
    const filtered = filterTasksByPriority(mockTasks, 'high');
    
    expect(filtered).toHaveLength(2);
    expect(filtered.every(task => task.priority === 'high')).toBe(true);
  });

  test('countTasksByStatus should return correct counts', () => {
    const counts = countTasksByStatus(mockTasks);
    
    expect(counts).toEqual({
      active: 2,
      pending: 1,
      completed: 1
    });
  });

  test('formatDate should format date correctly', () => {
    const date = '2025-03-16';
    const formatted = formatDate(date);
    
    // Проверяем, что результат - строка и содержит месяц
    expect(typeof formatted).toBe('string');
    expect(formatted).toMatch(/март|16|2025/);
  });
});