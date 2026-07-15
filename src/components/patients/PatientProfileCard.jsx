import React from 'react';
import { Mail, Phone, MapPin, Activity, AlertCircle, PhoneCall, Calendar } from 'lucide-react';
import { format } from 'date-fns';

export const PatientProfileCard = ({ patient }) => {
  if (!patient) return null;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px' }}>
      {/* Top Banner and Basic Info */}
      <div className="card" style={{ overflow: 'hidden' }}>
        <div style={{ height: '140px', backgroundColor: '#eff6ff', position: 'relative' }}></div>
        <div className="card-body" style={{ padding: '0 32px 32px 32px', position: 'relative' }}>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginTop: '-48px' }}>
            <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-end' }}>
              <img 
                src={`https://ui-avatars.com/api/?name=${encodeURIComponent(patient.firstName + ' ' + patient.lastName)}&background=ffffff&color=2563eb&size=120`} 
                alt="Patient Profile" 
                style={{ 
                  width: '120px', 
                  height: '120px', 
                  borderRadius: '12px', 
                  border: '4px solid white', 
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                  backgroundColor: 'white'
                }} 
              />
              <div style={{ paddingBottom: '8px' }}>
                <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#0f172a', margin: '0 0 4px 0' }}>
                  {patient.firstName} {patient.lastName}
                </h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#64748b', fontSize: '14px', fontWeight: '500' }}>
                  <span>{patient.age} yrs</span>
                  <span style={{ color: '#cbd5e1' }}>•</span>
                  <span>{patient.gender}</span>
                  <span style={{ color: '#cbd5e1' }}>•</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: patient.status === 'ACTIVE' ? '#22c55e' : '#ef4444' }}></div>
                    <span style={{ color: patient.status === 'ACTIVE' ? '#22c55e' : '#ef4444' }}>
                      {patient.status === 'ACTIVE' ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ textAlign: 'right', marginTop: '64px' }}>
              <div style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Patient ID</div>
              <div style={{ fontSize: '20px', fontWeight: '700', color: '#2563eb' }}>#{patient.patientId}</div>
            </div>
          </div>

        </div>
      </div>

      {/* Detail Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
        
        {/* Contact Information */}
        <div className="card">
          <div className="card-body">
            <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#0f172a', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              Contact Information
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#475569', fontSize: '14px' }}>
                <Phone size={18} style={{ color: '#94a3b8' }} />
                <span>{patient.mobileNumber || 'N/A'}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#475569', fontSize: '14px' }}>
                <Mail size={18} style={{ color: '#94a3b8' }} />
                <span>{patient.email || 'No email provided'}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', color: '#475569', fontSize: '14px' }}>
                <MapPin size={18} style={{ color: '#94a3b8', flexShrink: 0, marginTop: '2px' }} />
                <span>{patient.address}, {patient.city}, {patient.state} - {patient.pinCode}</span>
              </div>
              {patient.dateOfBirth && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#475569', fontSize: '14px' }}>
                  <Calendar size={18} style={{ color: '#94a3b8' }} />
                  <span>DOB: {format(new Date(patient.dateOfBirth), 'MMM dd, yyyy')}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="card">
          <div className="card-body">
            <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#0f172a', marginBottom: '16px' }}>
              Emergency Contact
            </h3>
            <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fee2e2', borderRadius: '8px', padding: '16px' }}>
              <div style={{ fontSize: '14px', fontWeight: '600', color: '#991b1b', marginBottom: '8px' }}>
                {patient.emergencyContactName}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#b91c1c', fontSize: '14px' }}>
                <PhoneCall size={16} />
                <span>{patient.emergencyContactNumber}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Medical Profile */}
        <div className="card">
          <div className="card-body">
            <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#0f172a', marginBottom: '16px' }}>
              Medical Profile
            </h3>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: '#f8fafc', padding: '8px 16px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                <Activity size={18} style={{ color: '#3b82f6' }} />
                <div>
                  <div style={{ fontSize: '11px', fontWeight: '600', color: '#64748b', textTransform: 'uppercase' }}>Blood Group</div>
                  <div style={{ fontSize: '16px', fontWeight: '700', color: '#0f172a' }}>{patient.bloodGroup || 'N/A'}</div>
                </div>
              </div>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '8px' }}>
                <AlertCircle size={16} style={{ color: '#f59e0b' }} />
                Known Allergies
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {patient.allergies?.length > 0 ? (
                  patient.allergies.map((allergy, idx) => (
                    <span key={idx} style={{ backgroundColor: '#fffbeb', color: '#d97706', padding: '4px 12px', borderRadius: '99px', fontSize: '12px', fontWeight: '600' }}>
                      {allergy}
                    </span>
                  ))
                ) : (
                  <span style={{ fontSize: '13px', color: '#94a3b8' }}>No known allergies recorded.</span>
                )}
              </div>
            </div>

            <div>
              <div style={{ fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '8px' }}>Medical History</div>
              <p style={{ fontSize: '14px', color: '#334155', lineHeight: '1.5', backgroundColor: '#f8fafc', padding: '12px', borderRadius: '8px', margin: 0, minHeight: '60px' }}>
                {patient.medicalHistory || 'No medical history recorded.'}
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
