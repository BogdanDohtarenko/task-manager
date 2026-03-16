import { render, screen, fireEvent } from '@testing-library/react';
import TaskItem from './TaskItem';

// Мок для Card, чтобы не тестировать вложенные компоненты
jest.mock('../ui/Card', () => {
  return ({ children }) => <div data-testid="mock-card">{children}</div>;
});

jest.mock('../ui/Button', () => {
  return ({ children, onClick, variant }) => (
    <button data-testid={`mock-button-${variant}`} onClick={onClick}>
      {children}
    </button>
  );
});

jest.mock('../ui/PriorityBadge', () => {
  return ({ priority }) => <span data-testid="mock-priority">{priority}</span>;
});

describe('TaskItem Component', () => {
  const mockTask = {
    id: 1,
    title: 'Тестовая задача',
    description: 'Описание тестовой задачи',
    priority: 'high',
    status: 'active',
    createdAt: '2025-03-16'
  };

  const mockHandlers = {
    onStatusChange: jest.fn(),
    onDelete: jest.fn()
  };

  test('renders task title and description', () => {
    render(<TaskItem task={mockTask} {...mockHandlers} />);
    
    expect(screen.getByText('Тестовая задача')).toBeInTheDocument();
    expect(screen.getByText('Описание тестовой задачи')).toBeInTheDocument();
  });

  test('shows complete button for active task', () => {
    render(<TaskItem task={mockTask} {...mockHandlers} />);
    
    const completeButton = screen.getByText('Завершить');
    expect(completeButton).toBeInTheDocument();
  });

  test('does not show complete button for completed task', () => {
    const completedTask = { ...mockTask, status: 'completed' };
    render(<TaskItem task={completedTask} {...mockHandlers} />);
    
    expect(screen.queryByText('Завершить')).not.toBeInTheDocument();
  });

  test('calls onStatusChange when complete button clicked', () => {
    render(<TaskItem task={mockTask} {...mockHandlers} />);
    
    const completeButton = screen.getByText('Завершить');
    fireEvent.click(completeButton);
    
    expect(mockHandlers.onStatusChange).toHaveBeenCalledWith(1, 'completed');
  });

  test('calls onDelete when delete button clicked', () => {
    render(<TaskItem task={mockTask} {...mockHandlers} />);
    
    const deleteButton = screen.getByText('Удалить');
    fireEvent.click(deleteButton);
    
    expect(mockHandlers.onDelete).toHaveBeenCalledWith(1);
  });
});