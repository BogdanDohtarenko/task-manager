import Card from '../ui/Card';
import Button from '../ui/Button';
import PriorityBadge from '../ui/PriorityBadge';
import './TaskItem.css';

const TaskItem = ({ task, onStatusChange, onDelete }) => {
  const getStatusIcon = (status) => {
    switch(status) {
      case 'completed': return 'Done';
      case 'active': return 'Progress';
      case 'pending': return 'Wait';
      default: return 'Write';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('ru-RU');
  };

  return (
    <Card className={`task-item task-status-${task.status}`}>
      <div className="task-header">
        <h3 className="task-title">
          <span className="status-icon">{getStatusIcon(task.status)}</span>
          {task.title}
        </h3>
        <PriorityBadge priority={task.priority} />
      </div>
      
      <p className="task-description">{task.description}</p>
      
      <div className="task-footer">
        <span className="task-date">Создано: {formatDate(task.createdAt)}</span>
        
        <div className="task-actions">
          {task.status !== 'completed' && (
            <Button 
              variant="success" 
              onClick={() => onStatusChange(task.id, 'completed')}
            >
              Завершить
            </Button>
          )}
          
          {task.status === 'pending' && (
            <Button 
              variant="primary" 
              onClick={() => onStatusChange(task.id, 'active')}
            >
              Начать
            </Button>
          )}
          
          <Button 
            variant="danger" 
            onClick={() => onDelete(task.id)}
          >
            Удалить
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default TaskItem;