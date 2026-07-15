import React, { useState } from 'react';
import { Button } from '../common/Button';
import { AlertCircle, X } from 'lucide-react';

export const CancelAppointmentModal = ({ isOpen, onClose, onConfirm, isCancelling }) => {
  const [reason, setReason] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onConfirm(reason);
  };

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      
      {/* Backdrop */}
      <div 
        style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(4px)' }} 
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div 
        className="animate-slide-up"
        style={{ position: 'relative', width: '100%', maxWidth: '440px', backgroundColor: 'white', borderRadius: '16px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)', overflow: 'hidden' }}
      >
        <div style={{ padding: '24px', display: 'flex', gap: '16px' }}>
          
          <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#fef2f2', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ef4444', flexShrink: 0 }}>
            <AlertCircle size={24} />
          </div>
          
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', margin: '0 0 8px 0' }}>Cancel Appointment</h3>
              <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>
            
            <p style={{ fontSize: '14px', color: '#64748b', margin: '0 0 20px 0', lineHeight: '1.5' }}>
              Are you sure you want to cancel this appointment? This action cannot be undone and the patient may be notified.
            </p>

            <form onSubmit={handleSubmit} id="cancel-form">
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>
                Reason for Cancellation (Optional)
              </label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="e.g. Doctor is unavailable, Patient requested..."
                style={{ width: '100%', minHeight: '100px', padding: '12px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px', outline: 'none', resize: 'vertical' }}
              />
            </form>
          </div>
        </div>

        <div style={{ padding: '16px 24px', backgroundColor: '#f8fafc', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
          <Button variant="outline" onClick={onClose} disabled={isCancelling}>
            Keep Appointment
          </Button>
          <Button 
            type="submit" 
            form="cancel-form"
            disabled={isCancelling}
            style={{ backgroundColor: '#ef4444', color: 'white', border: 'none' }}
          >
            {isCancelling ? 'Cancelling...' : 'Yes, Cancel it'}
          </Button>
        </div>
      </div>
    </div>
  );
};
