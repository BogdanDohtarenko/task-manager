import TaskItem from './TaskItem';
import './TaskList.css';

const TaskList = ({ tasks, onStatusChange, onDelete, title }) => {
  if (tasks.length === 0) {
    return (
      <div className="task-list-empty">
        <h3>{title}</h3>
        <p>Задачи не найдены</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      <h3>{title} ({tasks.length})</h3>
      <div className="tasks-container">
        {tasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            onStatusChange={onStatusChange}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default TaskList;