import React from 'react';
import { CalendarDays, Clock, Activity, Fingerprint } from 'lucide-react';
import { format } from 'date-fns';

export const AccountInfoCard = ({ user }) => {
  if (!user) return null;

  return (
    <div className="card" style={{ padding: '24px', backgroundColor: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
      <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#0f172a', margin: '0 0 20px 0' }}>Account Information</h3>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b' }}>
            <CalendarDays size={16} />
            <span style={{ fontSize: '13px', fontWeight: '500' }}>Member Since</span>
          </div>
          <div style={{ fontSize: '13px', fontWeight: '600', color: '#0f172a' }}>
            {user.createdAt ? format(new Date(user.createdAt), 'MMM dd, yyyy') : 'N/A'}
          </div>
        </div>

        <div style={{ height: '1px', backgroundColor: '#f1f5f9' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b' }}>
            <Clock size={16} />
            <span style={{ fontSize: '13px', fontWeight: '500' }}>Last Login</span>
          </div>
          <div style={{ fontSize: '13px', fontWeight: '600', color: '#0f172a' }}>
            Today, 09:41 AM
          </div>
        </div>

        <div style={{ height: '1px', backgroundColor: '#f1f5f9' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b' }}>
            <Activity size={16} />
            <span style={{ fontSize: '13px', fontWeight: '500' }}>Account Status</span>
          </div>
          <div style={{ fontSize: '13px', fontWeight: '600', color: '#10b981', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '6px', height: '6px', backgroundColor: '#10b981', borderRadius: '50%' }}></span>
            Active
          </div>
        </div>

        <div style={{ height: '1px', backgroundColor: '#f1f5f9' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b' }}>
            <Fingerprint size={16} />
            <span style={{ fontSize: '13px', fontWeight: '500' }}>System User ID</span>
          </div>
          <div style={{ fontSize: '13px', fontWeight: '600', color: '#94a3b8', fontFamily: 'monospace' }}>
            {user._id}
          </div>
        </div>

      </div>
    </div>
  );
};
