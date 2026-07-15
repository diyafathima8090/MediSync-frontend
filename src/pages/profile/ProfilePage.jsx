import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { User, Shield, Bell } from 'lucide-react';
import { ProfileCard } from '../../components/profile/ProfileCard';
import { AccountInfoCard } from '../../components/profile/AccountInfoCard';
import { RecentActivityTimeline } from '../../components/profile/RecentActivityTimeline';
import { PersonalInfoTab } from '../../components/profile/tabs/PersonalInfoTab';
import { SecurityTab } from '../../components/profile/tabs/SecurityTab';
import { NotificationsTab } from '../../components/profile/tabs/NotificationsTab';

export const ProfilePage = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('personal');

  const tabs = [
    { id: 'personal', label: 'Personal Information', icon: User },
    { id: 'security', label: 'Account Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell }
  ];

  return (
    <div className="page-container pb-12" style={{ backgroundColor: '#f8fafc', minHeight: '100vh', padding: '24px' }}>
      
      {/* Header */}
      <div className="mb-6">
        <h1 className="page-title" style={{ fontSize: '28px', color: '#0f172a', fontWeight: '700', margin: 0 }}>Profile & Settings</h1>
        <div style={{ fontSize: '13px', color: '#64748b', fontWeight: '500', marginTop: '4px' }}>Dashboard &gt; Profile & Settings</div>
      </div>

      <div style={{ display: 'flex', gap: '32px', flexDirection: 'column' }} className="md:flex-row">
        
        {/* Left Column: Profile Cards */}
        <div style={{ width: '100%', maxWidth: '350px', display: 'flex', flexDirection: 'column', gap: '24px', flexShrink: 0 }}>
          <ProfileCard user={user} />
          <AccountInfoCard user={user} />
          <RecentActivityTimeline />
        </div>

        {/* Right Column: Settings Panel */}
        <div style={{ flex: 1, backgroundColor: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
          
          {/* Tabs Navigation */}
          <div style={{ display: 'flex', borderBottom: '1px solid #e2e8f0', overflowX: 'auto' }}>
            {tabs.map(tab => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    padding: '16px 24px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    backgroundColor: 'transparent',
                    border: 'none',
                    borderBottom: isActive ? '2px solid #2563eb' : '2px solid transparent',
                    color: isActive ? '#2563eb' : '#64748b',
                    fontWeight: isActive ? '600' : '500',
                    fontSize: '14px',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    transition: 'all 0.2s'
                  }}
                >
                  <tab.icon size={18} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div style={{ padding: '32px' }}>
            {activeTab === 'personal' && <PersonalInfoTab user={user} />}
            {activeTab === 'security' && <SecurityTab user={user} />}
            {activeTab === 'notifications' && <NotificationsTab user={user} />}
          </div>

        </div>
      </div>
    </div>
  );
};
