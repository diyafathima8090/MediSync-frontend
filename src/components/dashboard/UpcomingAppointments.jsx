import React from 'react';
import { Card } from '../common/Card';
import { format } from 'date-fns';
import { MoreVertical } from 'lucide-react';

export const UpcomingAppointments = ({ appointments = [] }) => {
  return (
    <Card className="dashboard-stat-card" style={{ padding: 0, overflow: 'hidden' }}>
      <div style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ fontSize: '15px', fontWeight: 'bold', color: '#0f172a' }}>Upcoming Appointments</h3>
        <a href="/appointments" style={{ fontSize: '13px', fontWeight: 'bold', color: '#2563eb', textDecoration: 'none' }}>View All</a>
      </div>
      <div className="table-responsive">
        <table className="data-table" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead style={{ backgroundColor: '#f8fafc', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0' }}>
            <tr>
              <th style={{ padding: '12px 24px', fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Patient Name</th>
              <th style={{ padding: '12px 24px', fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Doctor</th>
              <th style={{ padding: '12px 24px', fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Department</th>
              <th style={{ padding: '12px 24px', fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Date/Time</th>
              <th style={{ padding: '12px 24px', fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Status</th>
              <th style={{ padding: '12px 24px', fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', textAlign: 'center' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
                  No upcoming appointments scheduled
                </td>
              </tr>
            ) : (
              appointments.map((apt) => (
                <tr key={apt._id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '16px 24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#e2e8f0', color: '#0f172a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 'bold', marginRight: '12px' }}>
                      {apt.patient?.firstName?.charAt(0)}{apt.patient?.lastName?.charAt(0)}
                    </div>
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#0f172a' }}>{apt.patient?.firstName} {apt.patient?.lastName}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '16px 24px', fontSize: '13px', color: '#334155' }}>
                  <div style={{ fontWeight: '500' }}>Dr. {apt.doctor?.user?.fullName || 'N/A'}</div>
                </td>
                <td style={{ padding: '16px 24px', fontSize: '13px', color: '#334155' }}>
                  {apt.doctor?.department?.name || 'General'}
                </td>
                <td style={{ padding: '16px 24px', fontSize: '13px', color: '#334155' }}>
                  <div style={{ fontWeight: '500' }}>{apt.appointmentDate ? format(new Date(apt.appointmentDate), 'MMM dd, yyyy') : '-'}</div>
                  <div style={{ color: '#64748b', fontSize: '12px' }}>{apt.appointmentTime || '-'}</div>
                </td>
                <td style={{ padding: '16px 24px' }}>
                  <span className={`status-badge status-${apt.status?.toLowerCase()}`} style={{ fontSize: '11px', padding: '4px 10px' }}>
                    {apt.status}
                  </span>
                </td>
                <td style={{ padding: '16px 24px', textAlign: 'center' }}>
                  <button style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
                    <MoreVertical size={16} />
                  </button>
                </td>
              </tr>
            ))
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
};
