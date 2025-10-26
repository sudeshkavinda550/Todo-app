import React, { useState, useEffect, useCallback } from 'react';
import TaskForm from './components/TaskForm';
import TaskCard from './components/TaskCard';
import { getTasks, createTask, completeTask } from './services/api';
import './App.css';

function App() {
  const [task, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // Fetch task from API
  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      setError('Failed to load task. Please try again.');
      console.error('Error fetching task:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // Handle task creation
  const handleCreateTask = async (taskData) => {
    try {
      setError(null);
      const newTask = await createTask(taskData);
      
      // Add new task to the beginning of the list
      setTasks(prevTasks => {
        const updatedTasks = [newTask, ...prevTasks];
        // Keep only 5 most recent task
        return updatedTasks.slice(0, 5);
      });

      setSuccessMessage('Task created successfully!');
      setTimeout(() => setSuccessMessage(null), 3000);
      
      return true;
    } catch (err) {
      setError(err.message || 'Failed to create task. Please try again.');
      console.error('Error creating task:', err);
      return false;
    }
  };

  // Handle task completion
  const handleCompleteTask = async (taskId) => {
    try {
      setError(null);
      await completeTask(taskId);
      
      // Refetch the updated list
      await fetchTasks();
      
      setSuccessMessage('Task marked as completed!');
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err) {
      setError('Failed to complete task. Please try again.');
      console.error('Error completing task:', err);
    }
  };  

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>My Todo List</h1>
        <p>Stay organized and productive</p>
      </header>

      <main className="main-content">
        {/* Add Task Section */}
        <section className="add-task-section">
          <h2 className="section-title">Add a Task</h2>
          {error && <div className="error-message">{error}</div>}
          {successMessage && <div className="success-message">{successMessage}</div>}
          <TaskForm onSubmit={handleCreateTask} />
        </section>

        {/* Task List Section */}
        <section className="task-list-section">
          <h2 className="section-title">
            Recent Tasks
            {!loading && <span className="task-count">{task.length}</span>}
          </h2>

          {loading ? (
            <div className="loading">Loading task...</div>
          ) : task.length === 0 ? (
            <div className="empty-state">
              <h3>No task yet</h3>
              <p>Create your first task to get started!</p>
            </div>
          ) : (
            <div className="task-list">
              {task.map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onComplete={handleCompleteTask}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;