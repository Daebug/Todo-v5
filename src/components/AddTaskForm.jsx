import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import '../styles/AddTaskForm.css';

const AddTaskForm = ({ onClose, editTask = null }) => {
  const { addTask, updateTask } = useTasks();
  
  const [formValues, setFormValues] = useState({
    title: editTask?.title || '',
    notes: editTask?.notes || '',
    estimatedPomodoros: editTask?.estimatedPomodoros || 1
  });
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues(prev => ({
      ...prev,
      [name]: name === 'estimatedPomodoros' ? Number(value) : value
    }));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formValues.title.trim()) return;
    
    if (editTask) {
      updateTask({
        ...editTask,
        ...formValues
      });
    } else {
      addTask(formValues);
    }
    
    onClose();
  };
  
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="add-task-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{editTask ? 'Edit Task' : 'Add Task'}</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Task Title</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formValues.title}
              onChange={handleChange}
              placeholder="What are you working on?"
              required
              autoFocus
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="notes">Notes (optional)</label>
            <textarea
              id="notes"
              name="notes"
              value={formValues.notes}
              onChange={handleChange}
              placeholder="Add some notes about this task..."
              rows={3}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="estimatedPomodoros">
              Estimated Pomodoros
            </label>
            <div className="pomodoro-input">
              <button 
                type="button"
                className="decrement-btn"
                onClick={() => {
                  if (formValues.estimatedPomodoros > 1) {
                    setFormValues(prev => ({
                      ...prev,
                      estimatedPomodoros: prev.estimatedPomodoros - 1
                    }));
                  }
                }}
              >
                -
              </button>
              <input
                type="number"
                id="estimatedPomodoros"
                name="estimatedPomodoros"
                min="1"
                max="10"
                value={formValues.estimatedPomodoros}
                onChange={handleChange}
              />
              <button 
                type="button"
                className="increment-btn"
                onClick={() => {
                  if (formValues.estimatedPomodoros < 10) {
                    setFormValues(prev => ({
                      ...prev,
                      estimatedPomodoros: prev.estimatedPomodoros + 1
                    }));
                  }
                }}
              >
                +
              </button>
            </div>
          </div>
          
          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="save-btn">
              {editTask ? 'Save Task' : 'Add Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTaskForm;