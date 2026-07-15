import React from 'react';
import { Clock } from 'lucide-react';

export const SlotGrid = ({ slots, selectedSlot, onSelectSlot, selectedDate }) => {
  if (!slots || slots.length === 0) {
    return (
      <div style={{ backgroundColor: '#f8fafc', border: '1px dashed #cbd5e1', borderRadius: '12px', padding: '32px', textAlign: 'center', color: '#64748b' }}>
        <img src="https://cdni.iconscout.com/illustration/premium/thumb/empty-state-2130362-1800926.png" alt="Empty" style={{ width: '120px', margin: '0 auto 16px auto', opacity: 0.5 }} />
        <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#0f172a', marginBottom: '8px' }}>No Slots Available</h3>
        <p style={{ fontSize: '14px' }}>No available slots for the selected date.</p>
      </div>
    );
  }

  // Determine if a slot is in the past
  const isPastSlot = (timeStr) => {
    if (!selectedDate) return false;
    const slotDate = new Date(selectedDate);
    const [h, m] = timeStr.split(':');
    slotDate.setHours(parseInt(h, 10), parseInt(m, 10), 0, 0);
    return slotDate < new Date();
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))', gap: '12px' }}>
      {slots.map((slot) => {
        const isBooked = slot.isBooked;
        const isBreak = slot.isBreak;
        const isPast = isPastSlot(slot.startTime);
        const isSelected = selectedSlot?.startTime === slot.startTime;
        
        let bgColor = 'white';
        let borderColor = '#93c5fd'; // Blue border for available
        let textColor = '#2563eb';
        let cursor = 'pointer';
        let opacity = 1;

        if (isPast) {
          bgColor = '#f1f5f9';
          borderColor = '#e2e8f0';
          textColor = '#94a3b8';
          cursor = 'not-allowed';
          opacity = 0.6;
        } else if (isBreak) {
          bgColor = '#fff7ed';
          borderColor = '#fdba74';
          textColor = '#ea580c';
          cursor = 'not-allowed';
        } else if (isBooked) {
          bgColor = '#f8fafc';
          borderColor = '#e2e8f0'; // Gray for booked
          textColor = '#64748b';
          cursor = 'not-allowed';
        } else if (isSelected) {
          bgColor = '#2563eb'; // Solid Blue
          borderColor = '#2563eb';
          textColor = 'white';
        }

        return (
          <button
            key={`${slot.startTime}-${slot.endTime}`}
            disabled={isBooked || isBreak || isPast}
            type="button"
            onClick={() => onSelectSlot(slot)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '12px 8px',
              borderRadius: '8px',
              backgroundColor: bgColor,
              border: `1px solid ${borderColor}`,
              color: textColor,
              cursor: cursor,
              opacity: opacity,
              transition: 'all 0.2s',
              outline: 'none'
            }}
          >
            <Clock size={16} style={{ marginBottom: '6px' }} />
            <span style={{ fontSize: '13px', fontWeight: '600' }}>{slot.startTime}</span>
          </button>
        );
      })}
    </div>
  );
};
