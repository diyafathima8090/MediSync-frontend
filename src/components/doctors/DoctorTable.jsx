import React from 'react';
import { Eye, Edit2, MoreVertical } from 'lucide-react';
import { Button } from '../common/Button';

export const DoctorTable = ({ doctors, onEdit, onView, onToggleStatus, currentUserRole }) => {
  if (doctors.length === 0) {
    return (
      <div className="empty-state">
        <p>No doctors found matching your criteria.</p>
      </div>
    );
  }

  const isAdmin = currentUserRole === 'ADMIN' || currentUserRole === 'SUPER_ADMIN';

  return (
    <div className="table-responsive">
      <table className="data-table">
        <thead>
          <tr>
            <th>Profile</th>
            <th>Doctor Name</th>
            <th>ID</th>
            <th>Department</th>
            <th>Specialization</th>
            <th>Contact</th>
            <th>Status</th>
            <th className="text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {doctors.map((doctor) => (
            <tr key={doctor._id}>
              <td>
                <img 
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(doctor.user?.fullName || 'Dr')}&background=e0f2fe&color=0284c7&size=40`} 
                  alt="Avatar" 
                  style={{ width: '36px', height: '36px', borderRadius: '50%' }}
                />
              </td>
              <td>
                <div className="font-medium" style={{ color: '#0f172a' }}>Dr. {doctor.user?.fullName}</div>
              </td>
              <td style={{ color: '#64748b', fontSize: '13px' }}>#{doctor.employeeId}</td>
              <td>
                <span className={`dept-badge dept-badge-${doctor.department?.name?.toUpperCase() || 'OTHER'}`}>
                  {doctor.department?.name || 'N/A'}
                </span>
              </td>
              <td style={{ color: '#475569', fontSize: '13px' }}>{doctor.specialization}</td>
              <td style={{ color: '#475569', fontSize: '13px' }}>{doctor.user?.phoneNumber || 'N/A'}</td>
              <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: doctor.status === 'ACTIVE' ? '#22c55e' : '#ef4444' }}></div>
                  <span style={{ color: doctor.status === 'ACTIVE' ? '#22c55e' : '#ef4444', fontSize: '13px', fontWeight: '600' }}>
                    {doctor.status === 'ACTIVE' ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </td>
              <td className="text-right flex items-center justify-end gap-1">
                <button 
                  onClick={() => onView(doctor)}
                  style={{ padding: '6px', background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}
                  title="View Profile"
                >
                  <Eye size={18} />
                </button>
                
                {isAdmin && (
                  <>
                    <button 
                      onClick={() => onEdit(doctor)}
                      style={{ padding: '6px', background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}
                      title="Edit Doctor"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button 
                      onClick={() => onToggleStatus(doctor)}
                      style={{ padding: '6px', background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}
                      title="More Options"
                    >
                      <MoreVertical size={18} />
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
