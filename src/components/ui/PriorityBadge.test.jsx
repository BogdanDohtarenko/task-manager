import { render, screen } from '@testing-library/react';
import PriorityBadge from './PriorityBadge';

describe('PriorityBadge Component', () => {
  test('renders high priority badge', () => {
    render(<PriorityBadge priority="high" />);
    
    const badge = screen.getByText('Высокий');
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveClass('priority-high');
  });

  test('renders medium priority badge', () => {
    render(<PriorityBadge priority="medium" />);
    
    const badge = screen.getByText('Средний');
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveClass('priority-medium');
  });

  test('renders low priority badge', () => {
    render(<PriorityBadge priority="low" />);
    
    const badge = screen.getByText('Низкий');
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveClass('priority-low');
  });
});