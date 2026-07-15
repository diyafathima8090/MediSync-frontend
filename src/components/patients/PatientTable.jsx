import React from 'react';
import { Eye, Edit2, ShieldAlert } from 'lucide-react';
import { Button } from '../common/Button';

export const PatientTable = ({ patients, onEdit, onView, onToggleStatus, currentUserRole }) => {
  if (patients.length === 0) {
    return (
      <div className="empty-state" style={{ padding: '64px 0', textAlign: 'center' }}>
        <img src="https://illustrations.popsy.co/amber/medical-staff.svg" alt="No patients" style={{ height: '160px', margin: '0 auto 24px auto', opacity: '0.8' }} />
        <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1e293b', marginBottom: '8px' }}>No patients found</h3>
        <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '24px' }}>There are no patients matching your current filters.</p>
        {['ADMIN', 'SUPER_ADMIN', 'RECEPTIONIST'].includes(currentUserRole) && (
          <Button onClick={() => window.location.href = '/patients/create'}>Register Patient</Button>
        )}
      </div>
    );
  }

  // Admin and Receptionist can edit and toggle status
  const canModify = ['ADMIN', 'SUPER_ADMIN', 'RECEPTIONIST'].includes(currentUserRole);

  const getBloodGroupColor = (bg) => {
    if (!bg) return '#64748b';
    if (bg.includes('+')) return '#dc2626'; // Red
    if (bg.includes('-')) return '#ea580c'; // Orange
    return '#64748b';
  };

  return (
    <div className="table-responsive">
      <table className="data-table">
        <thead>
          <tr>
            <th>Patient ID</th>
            <th>Profile</th>
            <th>Patient Name</th>
            <th>Age/Gender</th>
            <th>Mobile Number</th>
            <th>Blood Group</th>
            <th>Last Visit</th>
            <th>Status</th>
            <th className="text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((patient) => (
            <tr key={patient._id}>
              <td style={{ color: '#64748b', fontSize: '13px' }}>#{patient.patientId}</td>
              <td>
                <img 
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(patient.firstName + ' ' + patient.lastName)}&background=f1f5f9&color=475569&size=40`} 
                  alt="Avatar" 
                  style={{ width: '36px', height: '36px', borderRadius: '50%' }}
                />
              </td>
              <td>
                <div className="font-medium" style={{ color: '#0f172a' }}>{patient.firstName} {patient.lastName}</div>
              </td>
              <td style={{ color: '#475569', fontSize: '13px' }}>
                {patient.age} / {patient.gender}
              </td>
              <td style={{ color: '#475569', fontSize: '13px' }}>{patient.mobileNumber || 'N/A'}</td>
              <td>
                <span style={{ 
                  fontSize: '12px', 
                  fontWeight: '700', 
                  color: getBloodGroupColor(patient.bloodGroup),
                  backgroundColor: '#fff1f2',
                  padding: '4px 10px',
                  borderRadius: '4px'
                }}>
                  {patient.bloodGroup || 'N/A'}
                </span>
              </td>
              <td style={{ color: '#475569', fontSize: '13px' }}>Oct 12, 2023</td>
              <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: patient.status === 'ACTIVE' ? '#22c55e' : '#ef4444' }}></div>
                  <span style={{ color: patient.status === 'ACTIVE' ? '#22c55e' : '#ef4444', fontSize: '13px', fontWeight: '600' }}>
                    {patient.status === 'ACTIVE' ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </td>
              <td className="text-right flex items-center justify-end gap-1">
                <button 
                  onClick={() => onView(patient._id)}
                  style={{ padding: '6px', background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}
                  title="View Profile"
                >
                  <Eye size={18} />
                </button>
                
                {canModify && (
                  <>
                    <button 
                      onClick={() => onEdit(patient)}
                      style={{ padding: '6px', background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}
                      title="Edit Patient"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button 
                      onClick={() => onToggleStatus(patient)}
                      style={{ padding: '6px', background: 'none', border: 'none', color: patient.status === 'ACTIVE' ? '#ef4444' : '#22c55e', cursor: 'pointer' }}
                      title={patient.status === 'ACTIVE' ? 'Deactivate Patient' : 'Activate Patient'}
                    >
                      <ShieldAlert size={18} />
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
