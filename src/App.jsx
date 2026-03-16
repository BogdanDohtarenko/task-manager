import { useState } from 'react';
import Header from './components/layout/Header';
import AddTaskForm from './components/features/AddTaskForm';
import FilterButtons from './components/features/FilterButtons';
import TaskList from './components/features/TaskList';  // Добавили список задач
import tasksData from './data/tasksData';
import './App.css';

function App() {
  const [tasks, setTasks] = useState(tasksData.tasks);
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');

  const handleAddTask = (newTask) => {
    setTasks([...tasks, newTask]);
  };

  const handleStatusChange = (taskId, newStatus) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, status: newStatus } : task
    ));
  };

  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const getFilteredTasks = () => {
    return tasks.filter(task => {
      if (statusFilter !== 'all' && task.status !== statusFilter) {
        return false;
      }
      if (priorityFilter !== 'all' && task.priority !== priorityFilter) {
        return false;
      }
      return true;
    });
  };

  const filteredTasks = getFilteredTasks();

  return (
    <div className="app">
      <Header 
        title="Менеджер задач" 
        taskCount={tasks.length}
      />
      
      <main className="main-content">
        <AddTaskForm onAddTask={handleAddTask} />
        
        <FilterButtons 
          currentFilter={statusFilter}
          onFilterChange={setStatusFilter}
          currentPriority={priorityFilter}
          onPriorityChange={setPriorityFilter}
        />
        
        <TaskList 
          tasks={filteredTasks}
          onStatusChange={handleStatusChange}
          onDelete={handleDeleteTask}
          title="Список задач"
        />
      </main>
    </div>
  );
}

export default App;