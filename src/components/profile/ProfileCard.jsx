import React from 'react';
import { Mail, Phone, Hash, ShieldCheck, Upload, Trash2 } from 'lucide-react';
import { Button } from '../common/Button';

export const ProfileCard = ({ user }) => {
  if (!user) return null;

  return (
    <div className="card" style={{ padding: '24px', backgroundColor: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
      
      {/* Avatar Section */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '24px' }}>
        <div style={{ position: 'relative', marginBottom: '16px' }}>
          <div style={{ width: '120px', height: '120px', borderRadius: '50%', backgroundColor: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '36px', fontWeight: 'bold', color: '#2563eb', border: '4px solid white', boxShadow: '0 4px 10px rgba(0,0,0,0.08)' }}>
            {user.firstName?.charAt(0)}{user.lastName?.charAt(0)}
          </div>
          <div style={{ position: 'absolute', bottom: '4px', right: '4px', width: '24px', height: '24px', backgroundColor: '#10b981', borderRadius: '50%', border: '3px solid white' }} title="Active" />
        </div>
        
        <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#0f172a', margin: '0 0 4px 0' }}>{user.fullName}</h2>
        
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ backgroundColor: '#e0f2fe', color: '#0284c7', padding: '4px 12px', borderRadius: '9999px', fontSize: '12px', fontWeight: '600' }}>
            {user.role}
          </span>
          {user.department && (
            <span style={{ backgroundColor: '#f1f5f9', color: '#475569', padding: '4px 12px', borderRadius: '9999px', fontSize: '12px', fontWeight: '600' }}>
              {user.department.name || user.department}
            </span>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
        <Button variant="outline" style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
          <Upload size={16} /> Upload
        </Button>
        <Button variant="outline" style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#ef4444', borderColor: '#fee2e2' }}>
          <Trash2 size={16} /> Remove
        </Button>
      </div>

      {/* Contact Info */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>
            <Mail size={18} />
          </div>
          <div>
            <div style={{ fontSize: '12px', color: '#64748b', fontWeight: '500' }}>Email Address</div>
            <div style={{ fontSize: '14px', color: '#0f172a', fontWeight: '600' }}>{user.email}</div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>
            <Phone size={18} />
          </div>
          <div>
            <div style={{ fontSize: '12px', color: '#64748b', fontWeight: '500' }}>Phone Number</div>
            <div style={{ fontSize: '14px', color: '#0f172a', fontWeight: '600' }}>{user.phoneNumber || 'Not provided'}</div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>
            <Hash size={18} />
          </div>
          <div>
            <div style={{ fontSize: '12px', color: '#64748b', fontWeight: '500' }}>Employee ID</div>
            <div style={{ fontSize: '14px', color: '#0f172a', fontWeight: '600' }}>EMP-{user._id.slice(-6).toUpperCase()}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
