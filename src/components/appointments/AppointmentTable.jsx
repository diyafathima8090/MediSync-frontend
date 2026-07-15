import React from 'react';
import { Eye, CheckCircle, XCircle, UserCheck, MoreVertical, Edit2, Printer } from 'lucide-react';

export const AppointmentStatusBadge = ({ status }) => {
  const getStatusStyle = () => {
    switch(status) {
      case 'SCHEDULED': return { bg: '#eff6ff', text: '#1d4ed8', border: '#bfdbfe' };
      case 'ARRIVED': return { bg: '#fff7ed', text: '#c2410c', border: '#fed7aa' };
      case 'COMPLETED': return { bg: '#f0fdf4', text: '#15803d', border: '#bbf7d0' };
      case 'CANCELLED': return { bg: '#fef2f2', text: '#b91c1c', border: '#fecaca' };
      default: return { bg: '#f8fafc', text: '#475569', border: '#e2e8f0' };
    }
  };

  const style = getStatusStyle();

  return (
    <span style={{ 
      padding: '4px 10px', 
      borderRadius: '9999px', 
      fontSize: '12px', 
      fontWeight: '600', 
      backgroundColor: style.bg, 
      color: style.text, 
      border: `1px solid ${style.border}`,
      display: 'inline-flex',
      alignItems: 'center',
      gap: '4px'
    }}>
      <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: style.text }} />
      {status}
    </span>
  );
};

export const AppointmentTable = ({ appointments, onView, onEdit, onCancel, onMarkArrived, onComplete, currentUserRole }) => {
  if (appointments.length === 0) {
    return null; // Let the parent component render the empty state
  }

  const isDoctor = currentUserRole === 'DOCTOR';
  const canManageStatus = ['SUPER_ADMIN', 'ADMIN', 'RECEPTIONIST'].includes(currentUserRole);

  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #e2e8f0', color: '#64748b', fontWeight: '600' }}>
            <th style={{ padding: '12px 16px', whiteSpace: 'nowrap' }}>Appointment ID</th>
            <th style={{ padding: '12px 16px', whiteSpace: 'nowrap' }}>Patient</th>
            <th style={{ padding: '12px 16px', whiteSpace: 'nowrap' }}>Doctor & Dept</th>
            <th style={{ padding: '12px 16px', whiteSpace: 'nowrap' }}>Date & Time</th>
            <th style={{ padding: '12px 16px', whiteSpace: 'nowrap' }}>Purpose</th>
            <th style={{ padding: '12px 16px', whiteSpace: 'nowrap' }}>Status</th>
            <th style={{ padding: '12px 16px', textAlign: 'right' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map((apt) => (
            <tr key={apt._id} style={{ borderBottom: '1px solid #f1f5f9', transition: 'background-color 0.2s' }} className="hover:bg-gray-50">
              
              <td style={{ padding: '16px', color: '#0f172a', fontWeight: '500', fontFamily: 'monospace' }}>
                {apt.appointmentNumber || apt._id.slice(-6).toUpperCase()}
              </td>
              
              <td style={{ padding: '16px' }}>
                <div style={{ fontWeight: '600', color: '#0f172a' }}>{apt.patient?.firstName} {apt.patient?.lastName}</div>
                <div style={{ fontSize: '12px', color: '#64748b' }}>{apt.patient?.patientId || 'New Patient'}</div>
              </td>
              
              <td style={{ padding: '16px' }}>
                <div style={{ fontWeight: '500', color: '#0f172a' }}>Dr. {apt.doctor?.user?.fullName || 'Unassigned'}</div>
                <div style={{ fontSize: '12px', color: '#64748b' }}>{apt.department?.name || 'General'}</div>
              </td>
              
              <td style={{ padding: '16px' }}>
                <div style={{ fontWeight: '500', color: '#0f172a' }}>{new Date(apt.appointmentDate).toLocaleDateString()}</div>
                <div style={{ fontSize: '13px', color: '#3b82f6', fontWeight: '500' }}>{apt.appointmentTime || `${apt.startTime} - ${apt.endTime}`}</div>
              </td>

              <td style={{ padding: '16px', color: '#475569', maxWidth: '150px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {apt.purpose || 'General Consultation'}
              </td>
              
              <td style={{ padding: '16px' }}>
                <AppointmentStatusBadge status={apt.status} />
              </td>
              
              <td style={{ padding: '16px', textAlign: 'right' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px' }}>
                  
                  {/* View Details */}
                  <button 
                    onClick={() => onView(apt)}
                    style={{ background: 'none', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '6px', color: '#64748b', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    title="View Details"
                  >
                    <Eye size={16} />
                  </button>

                  {/* Actions based on role and status */}
                  {canManageStatus && apt.status === 'SCHEDULED' && (
                    <>
                      <button 
                        onClick={() => onMarkArrived(apt._id)}
                        style={{ background: '#fff7ed', border: '1px solid #fed7aa', borderRadius: '6px', padding: '6px', color: '#ea580c', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                        title="Mark Patient Arrived"
                      >
                        <UserCheck size={16} />
                      </button>
                      <button 
                        onClick={() => onEdit(apt)}
                        style={{ background: 'none', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '6px', color: '#64748b', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                        title="Edit Appointment"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                        onClick={() => onCancel(apt)}
                        style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '6px', padding: '6px', color: '#dc2626', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                        title="Cancel Appointment"
                      >
                        <XCircle size={16} />
                      </button>
                    </>
                  )}

                  {/* Doctor Actions */}
                  {isDoctor && apt.status === 'ARRIVED' && (
                    <button 
                      onClick={() => onComplete(apt)}
                      style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '6px', padding: '6px 12px', color: '#16a34a', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: '600', gap: '4px' }}
                      title="Complete Consultation"
                    >
                      <CheckCircle size={14} /> Complete
                    </button>
                  )}

                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
