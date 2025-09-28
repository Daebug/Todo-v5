import React from 'react';
import { useTasks } from '../context/TaskContext';
import TaskItem from './TaskItem';
import '../styles/TaskList.css';

const TaskList = ({ onAddTask }) => {
  const { getFilteredTasks, filter } = useTasks();
  const tasks = getFilteredTasks();
  
  const renderEmptyState = () => {
    let message = "You don't have any tasks yet";
    
    if (filter === 'active') {
      message = "You don't have any active tasks";
    } else if (filter === 'completed') {
      message = "You haven't completed any tasks yet";
    }
    
    return (
      <div className="empty-state">
        <div className="empty-icon">📋</div>
        <h3>No tasks found</h3>
        <p>{message}</p>
        {filter !== 'completed' && (
          <button className="add-task-btn-empty" onClick={onAddTask}>
            Add Task
          </button>
        )}
      </div>
    );
  };
  
  return (
    <div className="task-list-container">
      <div className="task-list-header">
        <h2>
          {filter === 'all' && 'All Tasks'}
          {filter === 'active' && 'Active Tasks'}
          {filter === 'completed' && 'Completed Tasks'}
        </h2>
        <span className="task-count">{tasks.length} tasks</span>
      </div>
      
      {tasks.length === 0 ? (
        renderEmptyState()
      ) : (
        <ul className="task-list">
          {tasks.map(task => (
            <TaskItem key={task.id} task={task} />
          ))}
        </ul>
      )}
    </div>
  );
};

export default TaskList;