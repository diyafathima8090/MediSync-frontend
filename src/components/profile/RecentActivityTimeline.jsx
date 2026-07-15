import React from 'react';
import { Activity, LogIn, KeyRound, UserCog, Settings2 } from 'lucide-react';

export const RecentActivityTimeline = () => {
  const activities = [
    { id: 1, action: 'Logged In', device: 'Windows PC (Chrome)', time: 'Today, 09:41 AM', icon: LogIn, color: '#3b82f6', bg: '#eff6ff' },
    { id: 2, action: 'Updated Profile', device: 'Added Phone Number', time: 'Yesterday, 02:30 PM', icon: UserCog, color: '#10b981', bg: '#f0fdf4' },
    { id: 3, action: 'Changed Password', device: 'Security settings', time: 'Oct 12, 2023, 10:15 AM', icon: KeyRound, color: '#f59e0b', bg: '#fffbeb' },
    { id: 4, action: 'Notification Settings', device: 'Enabled Email Alerts', time: 'Oct 10, 2023, 04:00 PM', icon: Settings2, color: '#8b5cf6', bg: '#f5f3ff' },
  ];

  return (
    <div className="card" style={{ padding: '24px', backgroundColor: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
      <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#0f172a', margin: '0 0 20px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Activity size={18} className="text-gray-400" /> Recent Activity
      </h3>

      {activities.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '32px 0' }}>
          <div style={{ width: '64px', height: '64px', backgroundColor: '#f1f5f9', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', color: '#cbd5e1' }}>
            <Activity size={32} />
          </div>
          <p style={{ fontSize: '14px', fontWeight: '600', color: '#0f172a', margin: '0 0 4px 0' }}>No recent activities found</p>
          <p style={{ fontSize: '13px', color: '#64748b', margin: 0 }}>Your recent account activity will appear here.</p>
        </div>
      ) : (
        <div style={{ position: 'relative' }}>
          {/* Timeline Line */}
          <div style={{ position: 'absolute', left: '15px', top: '24px', bottom: '24px', width: '2px', backgroundColor: '#e2e8f0' }} />
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {activities.map((activity, index) => (
              <div key={activity.id} style={{ display: 'flex', gap: '16px', position: 'relative', zIndex: 1 }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: activity.bg, color: activity.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: '4px solid white' }}>
                  <activity.icon size={14} />
                </div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: '600', color: '#0f172a' }}>{activity.action}</div>
                  <div style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>{activity.device}</div>
                  <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '4px' }}>{activity.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
