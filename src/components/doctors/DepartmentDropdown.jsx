import React, { useState, useEffect } from 'react';
import departmentService from '../../services/department.service';

export const DepartmentDropdown = React.forwardRef(({ error, className = '', ...props }, ref) => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const res = await departmentService.getDepartments({ limit: 100, status: 'ACTIVE' });
        setDepartments(res.data.departments || []);
      } catch (err) {
        console.error('Failed to load departments');
      } finally {
        setLoading(false);
      }
    };
    fetchDepartments();
  }, []);

  return (
    <div className="w-full mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Department
      </label>
      <select
        ref={ref}
        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-colors
          ${error ? 'border-danger-red focus:ring-danger-red/20' : 'border-gray-300 focus:border-primary-blue focus:ring-primary-blue/20'}
          disabled:bg-gray-100 disabled:cursor-not-allowed ${className}`}
        disabled={loading}
        {...props}
      >
        <option value="">Select a department...</option>
        {departments.map((dept) => (
          <option key={dept._id} value={dept._id}>
            {dept.name} ({dept.code})
          </option>
        ))}
      </select>
      {error && (
        <p className="mt-1 text-sm text-danger-red">{error}</p>
      )}
    </div>
  );
});

DepartmentDropdown.displayName = 'DepartmentDropdown';
