import React from "react";

export default function TaskCard({ task, onEdit, onDelete }) {
  return (
    <div className="p-4 border rounded mb-2 bg-white dark:bg-gray-700">
      <h3 className="font-bold">{task.title}</h3>
      <p>{task.description}</p>
      <p>Status: {task.status}</p>
      <p>Assigned to: {task.assignedTo}</p>
      <div className="flex gap-2 mt-2">
        <button
          onClick={() => onEdit(task)}
          className="px-2 py-1 bg-blue-500 text-white rounded"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="px-2 py-1 bg-red-500 text-white rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
