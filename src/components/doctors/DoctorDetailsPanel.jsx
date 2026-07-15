import React from 'react';
import { X, Mail, Phone, MapPin, Clock } from 'lucide-react';

export const DoctorDetailsPanel = ({ doctor, isOpen, onClose }) => {
  if (!doctor) return null;

  return (
    <>
      {isOpen && (
        <div 
          className="modal-overlay" 
          onClick={onClose} 
          style={{ zIndex: 999 }}
        ></div>
      )}
      
      <div className={`details-panel ${isOpen ? 'open' : ''}`}>
        <div className="panel-header">
          <div style={{ width: 24 }}></div> {/* spacer */}
          <button onClick={onClose} className="modal-close" style={{ padding: '8px' }}>
            <X size={20} />
          </button>
        </div>

        <div style={{ padding: '0 32px 32px 32px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <img 
            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(doctor.user?.fullName || 'Doctor')}&background=e0f2fe&color=0284c7&size=128`} 
            alt="Doctor Profile" 
            style={{ width: '96px', height: '96px', borderRadius: '50%', marginBottom: '16px' }}
          />
          <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '4px', color: '#0f172a' }}>
            Dr. {doctor.user?.fullName}
          </h2>
          <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '16px' }}>
            {doctor.specialization} - {doctor.employeeId}
          </p>

          <div style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
            <span className={`dept-badge dept-badge-${doctor.department?.name?.toUpperCase() || 'OTHER'}`}>
              {doctor.department?.name || 'N/A'}
            </span>
            <span className={`dept-badge`} style={{ color: doctor.status === 'ACTIVE' ? '#22c55e' : '#ef4444', backgroundColor: doctor.status === 'ACTIVE' ? '#f0fdf4' : '#fef2f2' }}>
              {doctor.status}
            </span>
          </div>

          <div style={{ width: '100%', marginBottom: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <div style={{ width: '4px', height: '16px', backgroundColor: '#2563eb', borderRadius: '2px' }}></div>
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#1e293b' }}>Professional Details</h3>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div style={{ backgroundColor: '#f8fafc', padding: '12px', borderRadius: '8px' }}>
                <div style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase', fontWeight: '600', marginBottom: '4px' }}>Qualification</div>
                <div style={{ fontSize: '14px', fontWeight: '600', color: '#0f172a' }}>{doctor.qualifications?.[0] || 'MD'}</div>
              </div>
              <div style={{ backgroundColor: '#f8fafc', padding: '12px', borderRadius: '8px' }}>
                <div style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase', fontWeight: '600', marginBottom: '4px' }}>Experience</div>
                <div style={{ fontSize: '14px', fontWeight: '600', color: '#0f172a' }}>{doctor.experience} Years</div>
              </div>
              <div style={{ backgroundColor: '#f8fafc', padding: '12px', borderRadius: '8px', gridColumn: '1 / -1' }}>
                <div style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase', fontWeight: '600', marginBottom: '4px' }}>Registration Number</div>
                <div style={{ fontSize: '14px', fontWeight: '600', color: '#0f172a' }}>{doctor.licenseNumber || 'REG-198273'}</div>
              </div>
            </div>
          </div>

          <div style={{ width: '100%', marginBottom: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <div style={{ width: '4px', height: '16px', backgroundColor: '#2563eb', borderRadius: '2px' }}></div>
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#1e293b' }}>Contact Information</h3>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#64748b' }}>
                <Mail size={16} color="#3b82f6" />
                <span style={{ fontSize: '14px' }}>{doctor.user?.email || 'email@example.com'}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#64748b' }}>
                <Phone size={16} color="#3b82f6" />
                <span style={{ fontSize: '14px' }}>{doctor.user?.phoneNumber || '+1 (555) 019-3281'}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', color: '#64748b' }}>
                <MapPin size={16} color="#3b82f6" style={{ marginTop: '2px' }} />
                <span style={{ fontSize: '14px' }}>Wing B, {doctor.department?.name || 'Medical'} Unit, Level 4</span>
              </div>
            </div>
          </div>

          <div style={{ width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <div style={{ width: '4px', height: '16px', backgroundColor: '#2563eb', borderRadius: '2px' }}></div>
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#1e293b' }}>Shift Schedule</h3>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', backgroundColor: '#f8fafc', borderRadius: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#475569', fontSize: '14px', fontWeight: '500' }}>
                <Clock size={16} />
                Mon - Fri
              </div>
              <div style={{ color: '#2563eb', fontSize: '14px', fontWeight: '600' }}>
                09:00 AM - 05:00 PM
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};
