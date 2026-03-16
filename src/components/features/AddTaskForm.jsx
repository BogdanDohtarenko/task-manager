import { useState } from 'react';
import Button from '../ui/button';
import './AddTaskForm.css';

const AddTaskForm = ({ onAddTask }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) return;
    
    const newTask = {
      id: Date.now(),
      ...formData,
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0]
    };
    
    onAddTask(newTask);
    
    setFormData({
      title: '',
      description: '',
      priority: 'medium'
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="add-task-form-container">
      <h3>Добавить новую задачу</h3>
      <form onSubmit={handleSubmit} className="add-task-form">
        <input
          type="text"
          name="title"
          placeholder="Название задачи"
          value={formData.title}
          onChange={handleChange}
          className="form-input"
          required
        />
        
        <textarea
          name="description"
          placeholder="Описание задачи"
          value={formData.description}
          onChange={handleChange}
          className="form-textarea"
          rows="3"
        />
        
        <select
          name="priority"
          value={formData.priority}
          onChange={handleChange}
          className="form-select"
        >
          <option value="high">Высокий приоритет</option>
          <option value="medium">Средний приоритет</option>
          <option value="low">Низкий приоритет</option>
        </select>
        
        <Button type="submit" variant="primary">
          Добавить задачу
        </Button>
      </form>
    </div>
  );
};

export default AddTaskForm;