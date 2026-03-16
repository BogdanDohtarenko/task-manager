import './PriorityBadge.css';

const PriorityBadge = ({ priority }) => {
  const getPriorityClass = () => {
    switch(priority) {
      case 'high': return 'priority-high';
      case 'medium': return 'priority-medium';
      case 'low': return 'priority-low';
      default: return 'priority-medium';
    }
  };

  const getPriorityText = () => {
    switch(priority) {
      case 'high': return 'Высокий';
      case 'medium': return 'Средний';
      case 'low': return 'Низкий';
      default: return 'Средний';
    }
  };

  return (
    <span className={`priority-badge ${getPriorityClass()}`}>
      {getPriorityText()}
    </span>
  );
};

export default PriorityBadge;