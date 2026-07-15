import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';
import { Button } from '../common/Button';

export const DepartmentTable = ({ departments, onEdit, onDelete }) => {
  if (departments.length === 0) {
    return (
      <div className="empty-state">
        <p>No departments found matching your criteria.</p>
      </div>
    );
  }

  return (
    <div className="table-responsive">
      <table className="data-table">
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Description</th>
            <th>Status</th>
            <th className="text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {departments.map((dept) => (
            <tr key={dept._id}>
              <td className="font-medium text-primary-blue">{dept.code}</td>
              <td className="font-medium">{dept.name}</td>
              <td className="text-muted max-w-xs truncate">{dept.description || '-'}</td>
              <td>
                <span className={`status-badge status-${dept.status?.toLowerCase()}`}>
                  {dept.status}
                </span>
              </td>
              <td className="text-right flex items-center justify-end gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => onEdit(dept)}
                  title="Edit Department"
                >
                  <Edit2 size={16} />
                </Button>
                <Button 
                  variant="danger" 
                  size="sm" 
                  onClick={() => onDelete(dept)}
                  title="Delete Department"
                >
                  <Trash2 size={16} />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
