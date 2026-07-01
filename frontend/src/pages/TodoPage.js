import React, { useState, useEffect } from 'react';
import '../styles/TodoPage.css';

function TodoPage({ user, onLogout, API }) {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Load tasks on mount
  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const response = await API.get('/tasks');
      setTasks(response.data.tasks);
    } catch (err) {
      setError('Failed to load tasks');
    }
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await API.post('/tasks', {
        title,
        priority,
      });
      setTasks([response.data.task, ...tasks]);
      setTitle('');
      setPriority('medium');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add task');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      setTasks(tasks.filter((t) => t.id !== id));
    } catch (err) {
      setError('Failed to delete task');
    }
  };

  const handleToggleTask = async (task) => {
    try {
      await API.put(`/tasks/${task.id}`, {
        completed: !task.completed,
      });
      setTasks(
        tasks.map((t) =>
          t.id === task.id ? { ...t, completed: !t.completed } : t
        )
      );
    } catch (err) {
      setError('Failed to update task');
    }
  };

  return (
    <div className="todo-container">
      <div className="todo-header">
        <h1>📝 My Tasks</h1>
        <div className="user-info">
          <span>{user.username}</span>
          <button onClick={onLogout} className="logout-btn" data-testid="logout-button">
            Logout
          </button>
        </div>
      </div>

      {error && <div className="error-message" data-testid="error-message">{error}</div>}

      <form onSubmit={handleAddTask} className="add-task-form">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add a new task..."
          data-testid="task-input"
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          data-testid="priority-select"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button type="submit" disabled={loading} data-testid="add-task-button">
          {loading ? 'Adding...' : 'Add Task'}
        </button>
      </form>

      <div className="tasks-list">
        {tasks.length === 0 ? (
          <p className="empty-state">No tasks yet. Create one to get started!</p>
        ) : (
          tasks.map((task) => (
            <div
              key={task.id}
              className={`task-item ${task.completed ? 'completed' : ''}`}
              data-testid={`task-${task.id}`}
            >
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => handleToggleTask(task)}
                data-testid={`task-checkbox-${task.id}`}
              />
              <div className="task-content">
                <span className="task-title">{task.title}</span>
                <span className={`task-priority priority-${task.priority}`}>
                  {task.priority}
                </span>
              </div>
              <button
                onClick={() => handleDeleteTask(task.id)}
                className="delete-btn"
                data-testid={`delete-task-${task.id}`}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default TodoPage;
