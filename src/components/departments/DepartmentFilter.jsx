import React from 'react';

export const DepartmentFilter = ({ status, onChange }) => {
  return (
    <div className="filter-wrapper">
      <select 
        className="filter-select" 
        value={status} 
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">All Statuses</option>
        <option value="ACTIVE">Active</option>
        <option value="INACTIVE">Inactive</option>
      </select>
    </div>
  );
};
