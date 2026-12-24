import { useState } from "react";
import { Trash2, Pencil, Check, X } from "lucide-react";

function TaskItem({ task, deleteTask, toggleTask, editTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(task.title);

  const handleEdit = () => {
    if (!newTitle.trim()) return;

    editTask(task.id, newTitle);
    setIsEditing(false);
  };

  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
      />

      {isEditing ? (
        <input
          className="edit-input"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          autoFocus
        />
      ) : (
        <span className="task-title">{task.title}</span>
      )}

      <div className="task-actions">
        {isEditing ? (
          <>
            <button className="save-btn" onClick={handleEdit}>
              <Check size={18} />
            </button>

            <button
              className="cancel-btn"
              onClick={() => {
                setNewTitle(task.title);
                setIsEditing(false);
              }}
            >
              <X size={18} />
            </button>
          </>
        ) : (
          <>
            <button
              className="edit-btn"
              onClick={() => setIsEditing(true)}
            >
              <Pencil size={18} />
            </button>

            <button
              className="delete-btn"
              onClick={() => deleteTask(task.id)}
            >
              <Trash2 size={18} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default TaskItem;