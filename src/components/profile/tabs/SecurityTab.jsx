import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '../../common/Button';
import { toast } from 'react-hot-toast';
import { Eye, EyeOff, ShieldCheck, Key, Monitor, Smartphone } from 'lucide-react';
import { format } from 'date-fns';

export const SecurityTab = ({ user }) => {
  const { register, handleSubmit, watch } = useForm();
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const newPassword = watch('newPassword', '');
  
  // Calculate password strength simple mock
  let strength = 0;
  if (newPassword.length >= 8) strength += 1;
  if (/[A-Z]/.test(newPassword)) strength += 1;
  if (/[0-9]/.test(newPassword)) strength += 1;
  if (/[^A-Za-z0-9]/.test(newPassword)) strength += 1;

  const strengthColors = ['#e2e8f0', '#ef4444', '#f59e0b', '#10b981', '#059669'];
  const strengthText = ['Weak', 'Weak', 'Fair', 'Good', 'Strong'];

  const onSubmit = (data) => {
    if (data.newPassword !== data.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    toast.success('Password updated successfully');
  };

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', margin: '0 0 4px 0' }}>Account Security</h2>
        <p style={{ fontSize: '13px', color: '#64748b', margin: 0 }}>Manage your password and security preferences.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '32px' }}>
        
        {/* Left Side: Change Password Form */}
        <div>
          <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>Current Password</label>
              <div style={{ position: 'relative' }}>
                <input 
                  type={showCurrent ? "text" : "password"} 
                  {...register('currentPassword', { required: true })} 
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px', outline: 'none' }} 
                />
                <button type="button" onClick={() => setShowCurrent(!showCurrent)} style={{ position: 'absolute', right: '12px', top: '10px', background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
                  {showCurrent ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div style={{ height: '1px', backgroundColor: '#e2e8f0', margin: '4px 0' }} />

            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>New Password</label>
              <div style={{ position: 'relative', marginBottom: '8px' }}>
                <input 
                  type={showNew ? "text" : "password"} 
                  {...register('newPassword', { required: true, minLength: 8 })} 
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px', outline: 'none' }} 
                />
                <button type="button" onClick={() => setShowNew(!showNew)} style={{ position: 'absolute', right: '12px', top: '10px', background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
                  {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {/* Password Strength Indicator */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ display: 'flex', gap: '4px', flex: 1 }}>
                  {[1, 2, 3, 4].map(idx => (
                    <div key={idx} style={{ height: '4px', flex: 1, backgroundColor: newPassword.length > 0 && strength >= idx ? strengthColors[strength] : '#e2e8f0', borderRadius: '2px', transition: 'background-color 0.3s' }} />
                  ))}
                </div>
                <span style={{ fontSize: '11px', fontWeight: '600', color: newPassword.length > 0 ? strengthColors[strength] : '#94a3b8', width: '40px', textAlign: 'right' }}>
                  {newPassword.length > 0 ? strengthText[strength] : ''}
                </span>
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>Confirm New Password</label>
              <div style={{ position: 'relative' }}>
                <input 
                  type={showConfirm ? "text" : "password"} 
                  {...register('confirmPassword', { required: true })} 
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px', outline: 'none' }} 
                />
                <button type="button" onClick={() => setShowConfirm(!showConfirm)} style={{ position: 'absolute', right: '12px', top: '10px', background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
                  {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
              <Button type="button" variant="outline" style={{ padding: '10px 24px' }}>Cancel</Button>
              <Button type="submit" style={{ padding: '10px 24px' }}>Update Password</Button>
            </div>
          </form>
        </div>

        {/* Right Side: Security Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div style={{ backgroundColor: '#f8fafc', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#0f172a', margin: '0 0 16px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldCheck size={18} className="text-primary-blue" /> Security Status
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <div style={{ fontSize: '12px', color: '#64748b', fontWeight: '500' }}>Last Password Change</div>
                <div style={{ fontSize: '14px', color: '#0f172a', fontWeight: '600' }}>{user.updatedAt ? format(new Date(user.updatedAt), 'MMM dd, yyyy') : 'Unknown'}</div>
              </div>
              <div style={{ height: '1px', backgroundColor: '#e2e8f0' }} />
              <div>
                <div style={{ fontSize: '12px', color: '#64748b', fontWeight: '500' }}>Two-Factor Authentication</div>
                <div style={{ fontSize: '14px', color: '#ef4444', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '6px', height: '6px', backgroundColor: '#ef4444', borderRadius: '50%' }}></span> Not Enabled
                </div>
                <button style={{ marginTop: '8px', color: '#2563eb', fontSize: '13px', fontWeight: '600', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>Enable 2FA</button>
              </div>
            </div>
          </div>

          <div style={{ backgroundColor: '#f8fafc', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#0f172a', margin: '0 0 16px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Key size={18} className="text-primary-blue" /> Active Sessions
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <Monitor size={20} className="text-gray-500" style={{ marginTop: '2px' }} />
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '600', color: '#0f172a' }}>Windows • Chrome</div>
                  <div style={{ fontSize: '12px', color: '#10b981', fontWeight: '500' }}>Current Session</div>
                  <div style={{ fontSize: '11px', color: '#94a3b8' }}>IP: 192.168.1.45</div>
                </div>
              </div>

              <div style={{ height: '1px', backgroundColor: '#e2e8f0' }} />

              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <Smartphone size={20} className="text-gray-500" style={{ marginTop: '2px' }} />
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '600', color: '#0f172a' }}>iPhone 13 • Safari</div>
                  <div style={{ fontSize: '12px', color: '#64748b' }}>Last active: 2 hours ago</div>
                  <div style={{ fontSize: '11px', color: '#94a3b8' }}>IP: 10.0.0.12</div>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
