import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { LayoutDashboard, Users, Stethoscope, Calendar, Building2, Settings, Clock, Headphones } from 'lucide-react';

export const Sidebar = () => {
  const { user } = useAuth();
  
  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard, roles: ['ADMIN', 'RECEPTIONIST', 'DOCTOR'] },
    { name: 'Appointments', path: '/appointments', icon: Calendar, roles: ['ADMIN', 'RECEPTIONIST', 'DOCTOR'] },
    { name: 'Patients', path: '/patients', icon: Users, roles: ['ADMIN', 'RECEPTIONIST', 'DOCTOR'] },
    { name: 'Doctors', path: '/doctors', icon: Stethoscope, roles: ['ADMIN', 'RECEPTIONIST'] },
    { name: 'Receptionists', path: '/receptionists', icon: Headphones, roles: ['ADMIN'] },
    { name: 'Departments', path: '/departments', icon: Building2, roles: ['ADMIN'] },
    { name: 'My Schedule', path: '/schedules/my-schedule', icon: Clock, roles: ['DOCTOR'] },
    { name: 'Profile & Settings', path: '/profile', icon: Settings, roles: ['ADMIN', 'RECEPTIONIST', 'DOCTOR', 'PATIENT'] },
  ];

  const allowedNavItems = navItems.filter(item => item.roles.includes(user?.role || 'ADMIN'));

  return (
    <aside className="sidebar" style={{ justifyContent: 'space-between' }}>
      <div>
        <div className="sidebar-header">
          <div style={{ display: 'flex', alignItems: 'center', color: '#2563EB', fontWeight: 'bold', fontSize: '18px' }}>
            <svg style={{ marginRight: '8px' }} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>
            MediSync
          </div>
        </div>
        
        <nav className="sidebar-nav">
        {allowedNavItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            <item.icon size={20} className="nav-icon" />
            {item.name}
          </NavLink>
        ))}
      </nav>
      </div>

      {/* Bottom Profile Section */}
      <div style={{ padding: '24px 16px', borderTop: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', padding: '12px', backgroundColor: '#f1f5f9', borderRadius: '12px' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#e0f2fe', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '14px', marginRight: '12px' }}>
            {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
          </div>
          <div style={{ flex: 1, overflow: 'hidden' }}>
            <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#0f172a', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>{user?.fullName}</div>
            <div style={{ fontSize: '12px', color: '#64748b' }}>{user?.role === 'ADMIN' ? 'Super Admin' : user?.role === 'RECEPTIONIST' ? 'Receptionist' : 'Doctor'}</div>
          </div>
          <button style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
          </button>
        </div>
      </div>
    </aside>
  );
};
