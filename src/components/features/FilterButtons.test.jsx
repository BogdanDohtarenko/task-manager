import { render, screen, fireEvent } from '@testing-library/react';
import FilterButtons from './FilterButtons';

jest.mock('../ui/Button', () => {
  return ({ children, onClick, variant }) => (
    <button 
      data-testid={`filter-button-${children}`} 
      data-variant={variant}
      onClick={onClick}
    >
      {children}
    </button>
  );
});

describe('FilterButtons Component', () => {
  const mockHandlers = {
    onFilterChange: jest.fn(),
    onPriorityChange: jest.fn()
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders all filter buttons', () => {
    render(
      <FilterButtons 
        currentFilter="all"
        currentPriority="all"
        {...mockHandlers}
      />
    );
    
    expect(screen.getByText('Все')).toBeInTheDocument();
    expect(screen.getByText('Активные')).toBeInTheDocument();
    expect(screen.getByText('В ожидании')).toBeInTheDocument();
    expect(screen.getByText('Завершенные')).toBeInTheDocument();
    expect(screen.getByText('Все приоритеты')).toBeInTheDocument();
    expect(screen.getByText('Высокий')).toBeInTheDocument();
    expect(screen.getByText('Средний')).toBeInTheDocument();
    expect(screen.getByText('Низкий')).toBeInTheDocument();
  });

  test('highlights active status filter', () => {
    render(
      <FilterButtons 
        currentFilter="active"
        currentPriority="all"
        {...mockHandlers}
      />
    );
    
    const activeButton = screen.getByTestId('filter-button-Активные');
    expect(activeButton).toHaveAttribute('data-variant', 'primary');
    
    const allButton = screen.getByTestId('filter-button-Все');
    expect(allButton).toHaveAttribute('data-variant', 'secondary');
  });

  test('highlights active priority filter', () => {
    render(
      <FilterButtons 
        currentFilter="all"
        currentPriority="high"
        {...mockHandlers}
      />
    );
    
    const highButton = screen.getByTestId('filter-button-Высокий');
    expect(highButton).toHaveAttribute('data-variant', 'primary');
    
    const allPriorityButton = screen.getByTestId('filter-button-Все приоритеты');
    expect(allPriorityButton).toHaveAttribute('data-variant', 'secondary');
  });

  test('calls onFilterChange when status filter clicked', () => {
    render(
      <FilterButtons 
        currentFilter="all"
        currentPriority="all"
        {...mockHandlers}
      />
    );
    
    const activeButton = screen.getByText('Активные');
    fireEvent.click(activeButton);
    
    expect(mockHandlers.onFilterChange).toHaveBeenCalledWith('active');
    expect(mockHandlers.onFilterChange).toHaveBeenCalledTimes(1);
  });

  test('calls onPriorityChange when priority filter clicked', () => {
    render(
      <FilterButtons 
        currentFilter="all"
        currentPriority="all"
        {...mockHandlers}
      />
    );
    
    const highButton = screen.getByText('Высокий');
    fireEvent.click(highButton);
    
    expect(mockHandlers.onPriorityChange).toHaveBeenCalledWith('high');
    expect(mockHandlers.onPriorityChange).toHaveBeenCalledTimes(1);
  });

  test('different filters can be selected', () => {
    render(
      <FilterButtons 
        currentFilter="all"
        currentPriority="all"
        {...mockHandlers}
      />
    );
    
    const pendingButton = screen.getByText('В ожидании');
    fireEvent.click(pendingButton);
    expect(mockHandlers.onFilterChange).toHaveBeenCalledWith('pending');
    
    const lowButton = screen.getByText('Низкий');
    fireEvent.click(lowButton);
    expect(mockHandlers.onPriorityChange).toHaveBeenCalledWith('low');
  });
});