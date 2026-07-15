import React, { useState } from 'react';
import { ToggleSwitch } from '../../common/ToggleSwitch';
import { Button } from '../../common/Button';
import { Mail, MessageSquare, CalendarClock, Megaphone, BellRing } from 'lucide-react';
import { toast } from 'react-hot-toast';

export const NotificationsTab = ({ user }) => {
  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    appointmentAlerts: true,
    scheduleUpdates: false,
    systemAnnouncements: true,
    smsNotifications: false
  });

  const handleToggle = (key) => {
    setPreferences(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleSave = () => {
    toast.success('Notification preferences saved successfully');
  };

  const handleReset = () => {
    setPreferences({
      emailNotifications: true,
      appointmentAlerts: true,
      scheduleUpdates: false,
      systemAnnouncements: true,
      smsNotifications: false
    });
    toast.success('Preferences reset to default');
  };

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', margin: '0 0 4px 0' }}>Notification Preferences</h2>
        <p style={{ fontSize: '13px', color: '#64748b', margin: 0 }}>Choose what updates you want to receive and how you want to receive them.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
        
        {/* Item */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 0', borderBottom: '1px solid #f1f5f9' }}>
          <div style={{ display: 'flex', gap: '16px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3b82f6' }}>
              <Mail size={20} />
            </div>
            <div>
              <div style={{ fontSize: '15px', fontWeight: '600', color: '#0f172a' }}>Email Notifications</div>
              <div style={{ fontSize: '13px', color: '#64748b', marginTop: '2px' }}>Receive daily summaries and critical alerts via email.</div>
            </div>
          </div>
          <ToggleSwitch checked={preferences.emailNotifications} onChange={() => handleToggle('emailNotifications')} />
        </div>

        {/* Item */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 0', borderBottom: '1px solid #f1f5f9' }}>
          <div style={{ display: 'flex', gap: '16px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#fef2f2', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ef4444' }}>
              <BellRing size={20} />
            </div>
            <div>
              <div style={{ fontSize: '15px', fontWeight: '600', color: '#0f172a' }}>Appointment Alerts</div>
              <div style={{ fontSize: '13px', color: '#64748b', marginTop: '2px' }}>Get notified instantly when an appointment is booked or cancelled.</div>
            </div>
          </div>
          <ToggleSwitch checked={preferences.appointmentAlerts} onChange={() => handleToggle('appointmentAlerts')} />
        </div>

        {/* Item */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 0', borderBottom: '1px solid #f1f5f9' }}>
          <div style={{ display: 'flex', gap: '16px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#f0fdf4', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#22c55e' }}>
              <CalendarClock size={20} />
            </div>
            <div>
              <div style={{ fontSize: '15px', fontWeight: '600', color: '#0f172a' }}>Schedule Updates</div>
              <div style={{ fontSize: '13px', color: '#64748b', marginTop: '2px' }}>Notifications about changes to your working hours or shifts.</div>
            </div>
          </div>
          <ToggleSwitch checked={preferences.scheduleUpdates} onChange={() => handleToggle('scheduleUpdates')} />
        </div>

        {/* Item */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 0', borderBottom: '1px solid #f1f5f9' }}>
          <div style={{ display: 'flex', gap: '16px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#475569' }}>
              <Megaphone size={20} />
            </div>
            <div>
              <div style={{ fontSize: '15px', fontWeight: '600', color: '#0f172a' }}>System Announcements</div>
              <div style={{ fontSize: '13px', color: '#64748b', marginTop: '2px' }}>Receive updates about EMR system maintenance and new features.</div>
            </div>
          </div>
          <ToggleSwitch checked={preferences.systemAnnouncements} onChange={() => handleToggle('systemAnnouncements')} />
        </div>

        {/* Item */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 0' }}>
          <div style={{ display: 'flex', gap: '16px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#fffbeb', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f59e0b' }}>
              <MessageSquare size={20} />
            </div>
            <div>
              <div style={{ fontSize: '15px', fontWeight: '600', color: '#0f172a' }}>SMS Notifications</div>
              <div style={{ fontSize: '13px', color: '#64748b', marginTop: '2px' }}>Receive urgent alerts directly to your mobile phone.</div>
            </div>
          </div>
          <ToggleSwitch checked={preferences.smsNotifications} onChange={() => handleToggle('smsNotifications')} />
        </div>

      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '32px', paddingTop: '24px', borderTop: '1px solid #e2e8f0' }}>
        <Button type="button" variant="outline" onClick={handleReset} style={{ padding: '10px 24px' }}>Reset Defaults</Button>
        <Button type="button" onClick={handleSave} style={{ padding: '10px 24px' }}>Save Preferences</Button>
      </div>

    </div>
  );
};
