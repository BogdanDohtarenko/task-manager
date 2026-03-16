import Button from '../ui/Button';
import './FilterButtons.css';

const FilterButtons = ({ currentFilter, onFilterChange, currentPriority, onPriorityChange }) => {
  const statusFilters = [
    { value: 'all', label: 'Все' },
    { value: 'active', label: 'Активные' },
    { value: 'pending', label: 'В ожидании' },
    { value: 'completed', label: 'Завершенные' }
  ];

  const priorityFilters = [
    { value: 'all', label: 'Все приоритеты' },
    { value: 'high', label: 'Высокий' },
    { value: 'medium', label: 'Средний' },
    { value: 'low', label: 'Низкий' }
  ];

  return (
    <div className="filters-container">
      <div className="filter-group">
        <h4>Статус:</h4>
        <div className="filter-buttons">
          {statusFilters.map(filter => (
            <Button
              key={filter.value}
              variant={currentFilter === filter.value ? 'primary' : 'secondary'}
              onClick={() => onFilterChange(filter.value)}
            >
              {filter.label}
            </Button>
          ))}
        </div>
      </div>
      
      <div className="filter-group">
        <h4>Приоритет:</h4>
        <div className="filter-buttons">
          {priorityFilters.map(filter => (
            <Button
              key={filter.value}
              variant={currentPriority === filter.value ? 'primary' : 'secondary'}
              onClick={() => onPriorityChange(filter.value)}
            >
              {filter.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilterButtons;