import React from 'react';
import { Eye, Edit2, ShieldAlert } from 'lucide-react';
import { Button } from '../common/Button';

export const ScheduleTable = ({ schedules, onEdit, onView, onToggleStatus, currentUserRole }) => {
  if (schedules.length === 0) {
    return (
      <div className="empty-state" style={{ padding: '64px 0', textAlign: 'center' }}>
        <img src="https://illustrations.popsy.co/amber/medical-staff.svg" alt="No schedules" style={{ height: '160px', margin: '0 auto 24px auto', opacity: '0.8' }} />
        <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1e293b', marginBottom: '8px' }}>No schedules found</h3>
        <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '24px' }}>There are no doctor schedules matching your criteria.</p>
        {currentUserRole === 'SUPER_ADMIN' && (
          <Button onClick={() => window.location.href = '/schedules/create'}>Create Schedule</Button>
        )}
      </div>
    );
  }

  const isSuperAdmin = currentUserRole === 'SUPER_ADMIN';

  const formatTime = (timeStr) => {
    if (!timeStr) return 'N/A';
    // Ensure timeStr is HH:MM
    const [h, m] = timeStr.split(':');
    if (!h || !m) return timeStr;
    const date = new Date();
    date.setHours(parseInt(h, 10));
    date.setMinutes(parseInt(m, 10));
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  };

  const getSessionString = (start, end) => {
    if (!start || !end) return 'Not Set';
    return `${formatTime(start)} - ${formatTime(end)}`;
  };

  return (
    <div className="table-responsive">
      <table className="data-table" style={{ whiteSpace: 'nowrap' }}>
        <thead>
          <tr>
            <th>Doctor</th>
            <th>Department</th>
            <th>Working Days</th>
            <th>Morning Session</th>
            <th>Evening Session</th>
            <th>Break Time</th>
            <th>Slot</th>
            <th>Status</th>
            <th className="text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {schedules.map((schedule) => {
            const docName = schedule.doctor?.user?.fullName || 'Unknown';
            const docId = schedule.doctor?.doctorId || 'N/A';
            return (
              <tr key={schedule._id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <img 
                      src={`https://ui-avatars.com/api/?name=${encodeURIComponent(docName)}&background=f1f5f9&color=475569&size=40`} 
                      alt="Avatar" 
                      style={{ width: '36px', height: '36px', borderRadius: '50%' }}
                    />
                    <div>
                      <div className="font-medium" style={{ color: '#0f172a' }}>Dr. {docName}</div>
                      <div style={{ color: '#64748b', fontSize: '12px' }}>#{docId}</div>
                    </div>
                  </div>
                </td>
                <td style={{ color: '#475569', fontSize: '13px' }}>
                  {schedule.doctor?.department?.name || 'N/A'}
                </td>
                <td>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', maxWidth: '180px' }}>
                    {schedule.workingDays.map(day => (
                      <span key={day} style={{ fontSize: '11px', fontWeight: '600', backgroundColor: '#f1f5f9', color: '#475569', padding: '2px 6px', borderRadius: '4px' }}>
                        {day.substring(0, 3)}
                      </span>
                    ))}
                  </div>
                </td>
                <td style={{ color: '#475569', fontSize: '13px' }}>
                  {getSessionString(schedule.morningSession?.startTime, schedule.morningSession?.endTime)}
                </td>
                <td style={{ color: '#475569', fontSize: '13px' }}>
                  {getSessionString(schedule.eveningSession?.startTime, schedule.eveningSession?.endTime)}
                </td>
                <td style={{ color: '#475569', fontSize: '13px' }}>
                  {getSessionString(schedule.breakTiming?.startTime, schedule.breakTiming?.endTime)}
                </td>
                <td style={{ color: '#475569', fontSize: '13px', fontWeight: '500' }}>
                  {schedule.slotDuration} min
                </td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: schedule.status === 'ACTIVE' ? '#22c55e' : '#ef4444' }}></div>
                    <span style={{ color: schedule.status === 'ACTIVE' ? '#22c55e' : '#ef4444', fontSize: '13px', fontWeight: '600' }}>
                      {schedule.status === 'ACTIVE' ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                </td>
                <td className="text-right flex items-center justify-end gap-1">
                  <button 
                    onClick={() => onView(schedule._id)}
                    style={{ padding: '6px', background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}
                    title="View Schedule"
                  >
                    <Eye size={18} />
                  </button>
                  
                  {isSuperAdmin && (
                    <>
                      <button 
                        onClick={() => onEdit(schedule)}
                        style={{ padding: '6px', background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}
                        title="Edit Schedule"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button 
                        onClick={() => onToggleStatus(schedule)}
                        style={{ padding: '6px', background: 'none', border: 'none', color: schedule.status === 'ACTIVE' ? '#ef4444' : '#22c55e', cursor: 'pointer' }}
                        title={schedule.status === 'ACTIVE' ? 'Deactivate Schedule' : 'Activate Schedule'}
                      >
                        <ShieldAlert size={18} />
                      </button>
                    </>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
