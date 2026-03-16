import { render, screen, fireEvent } from '@testing-library/react';
import Button from './Button';

describe('Button Component', () => {
  test('renders button with children', () => {
    render(<Button>Нажми меня</Button>);
    
    const button = screen.getByText('Нажми меня');
    expect(button).toBeInTheDocument();
  });

  test('applies correct variant class', () => {
    render(<Button variant="primary">Primary</Button>);
    
    const button = screen.getByText('Primary');
    expect(button).toHaveClass('btn-primary');
  });

  test('calls onClick handler when clicked', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    
    const button = screen.getByText('Click me');
    fireEvent.click(button);
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test('renders as submit button when type is submit', () => {
    render(<Button type="submit">Submit</Button>);
    
    const button = screen.getByText('Submit');
    expect(button).toHaveAttribute('type', 'submit');
  });
});