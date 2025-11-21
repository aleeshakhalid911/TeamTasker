import React, { useState } from "react";

export default function FilterBar({ onFilter }) {
  const [status, setStatus] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [search, setSearch] = useState("");

  const handleFilter = () => {
    onFilter({ status, assignedTo, search });
  };

  return (
    <div className="flex flex-wrap gap-2 mb-4">
      <select
        className="p-2 border rounded"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="">All Status</option>
        <option value="To Do">To Do</option>
        <option value="In Progress">In Progress</option>
        <option value="Done">Done</option>
      </select>

      <input
        type="text"
        placeholder="Assigned To"
        className="p-2 border rounded"
        value={assignedTo}
        onChange={(e) => setAssignedTo(e.target.value)}
      />

      <input
        type="text"
        placeholder="Search Title"
        className="p-2 border rounded"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button
        onClick={handleFilter}
        className="px-3 py-1 bg-blue-500 text-white rounded"
      >
        Apply
      </button>
    </div>
  );
}
