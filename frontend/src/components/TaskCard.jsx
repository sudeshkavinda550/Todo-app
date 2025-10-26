import React, { useState } from 'react';

function TaskCard({ task, onComplete }) {
  const [isCompleting, setIsCompleting] = useState(false);

  const handleComplete = async () => {
    if (window.confirm('Mark this task as completed?')) {
      setIsCompleting(true);
      await onComplete(task.id);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined 
    });
  };

  return (
    <div className="task-card">
      <div className="task-content">
        <h3 className="task-title">{task.title}</h3>
        {task.description && (
          <p className="task-description">{task.description}</p>
        )}
        <span className="task-date">
          Created {formatDate(task.created_at)}
        </span>
      </div>
      <button
        className="done-button"
        onClick={handleComplete}
        disabled={isCompleting}
      >
        {isCompleting ? '...' : 'Done'}
      </button>
    </div>
  );
}

export default TaskCard;