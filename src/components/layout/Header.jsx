import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { Bell, User, LogOut, Search } from 'lucide-react';

export const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header className="header" style={{ justifyContent: 'space-between', padding: '0 32px' }}>
      {/* Search Bar */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
        <div style={{ position: 'relative', width: '100%', maxWidth: '400px' }}>
          <Search style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} size={18} />
          <input 
            type="text" 
            placeholder="Search patient, doctor, or medical record..." 
            style={{ width: '100%', padding: '10px 16px 10px 44px', borderRadius: '9999px', border: '1px solid #e5e7eb', backgroundColor: '#f9fafb', fontSize: '14px', outline: 'none' }} 
          />
        </div>
      </div>

      <div className="header-actions">
        <button className="logout-btn" style={{ position: 'relative' }}>
          <Bell size={20} />
          <span style={{ position: 'absolute', top: 0, right: 0, width: '8px', height: '8px', backgroundColor: '#ef4444', borderRadius: '50%' }}></span>
        </button>
        
        <div className="profile-menu" style={{ borderLeft: 'none', paddingLeft: '16px' }}>
          <div style={{ textAlign: 'right', marginRight: '12px' }}>
            <div style={{ fontWeight: 700, fontSize: '14px', color: '#111827' }}>{user?.fullName || 'User'}</div>
            <div style={{ fontSize: '12px', color: '#6b7280' }}>{user?.role === 'SUPER_ADMIN' ? 'Super Admin' : user?.role === 'RECEPTIONIST' ? 'Receptionist' : 'Doctor'}</div>
          </div>
          <div className="avatar" style={{ backgroundColor: '#f3f4f6', color: '#374151' }}>
            <User size={20} />
          </div>
          <button onClick={logout} className="logout-btn" title="Logout" style={{marginLeft: '8px'}}>
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </header>
  );
};
