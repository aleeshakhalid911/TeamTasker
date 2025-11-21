import React, { useState, useContext } from "react";
import { TeamsContext } from "../context/TeamsContext.jsx";

export default function TaskModal({ task, onClose, onSave }) {
  const { teams } = useContext(TeamsContext);

  // Flatten all members from all teams
  const allMembers = teams.flatMap(team => team.members);

  const [title, setTitle] = useState(task?.title || "");
  const [description, setDescription] = useState(task?.description || "");
  const [assignedTo, setAssignedTo] = useState(task?.assignedTo || "");
  const [status, setStatus] = useState(task?.status || "To Do");

  const handleSave = () => {
    onSave({
      ...task,
      title,
      description,
      assignedTo,
      status,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white dark:bg-gray-800 p-4 rounded w-96">
        <h2 className="font-bold text-lg mb-2">
          {task && task.id ? "Edit Task" : "New Task"}
        </h2>

        <input
          type="text"
          placeholder="Title"
          className="w-full mb-2 p-2 border rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Description"
          className="w-full mb-2 p-2 border rounded"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        {/* Assigned To Dropdown */}
        <select
          className="w-full mb-2 p-2 border rounded"
          value={assignedTo}
          onChange={(e) => setAssignedTo(e.target.value)}
        >
          <option value="">Select Member</option>
          {allMembers.map((member, index) => (
            <option key={index} value={member}>
              {member}
            </option>
          ))}
        </select>

        <select
          className="w-full mb-2 p-2 border rounded"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>To Do</option>
          <option>In Progress</option>
          <option>Done</option>
        </select>

        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-2 py-1 border rounded"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-2 py-1 bg-green-500 text-white rounded"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
