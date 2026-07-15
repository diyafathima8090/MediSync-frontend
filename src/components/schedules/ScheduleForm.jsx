import React from 'react';
import { useForm } from 'react-hook-form';
import { Input } from '../common/Input';
import { Button } from '../common/Button';
import { DoctorDropdown } from './DoctorDropdown';

const DAYS_OF_WEEK = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];

export const ScheduleForm = ({ initialData, onSubmit, isLoading }) => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      doctor: initialData?.doctor?._id || '',
      workingDays: initialData?.workingDays || [],
      slotDuration: initialData?.slotDuration || 15,
      maxPatientsPerDay: initialData?.maxPatientsPerDay || 40,
      
      // Morning Session
      morningStartTime: initialData?.morningSession?.startTime || '09:00',
      morningEndTime: initialData?.morningSession?.endTime || '12:00',
      
      // Break Timing
      breakStartTime: initialData?.breakTiming?.startTime || '12:00',
      breakEndTime: initialData?.breakTiming?.endTime || '13:00',
      
      // Evening Session
      eveningStartTime: initialData?.eveningSession?.startTime || '13:00',
      eveningEndTime: initialData?.eveningSession?.endTime || '17:00',
      
      status: initialData?.status || 'ACTIVE'
    }
  });

  const handleFormSubmit = (data) => {
    // Format into nested structure required by backend
    const formattedData = {
      doctor: data.doctor,
      workingDays: data.workingDays,
      slotDuration: parseInt(data.slotDuration),
      maxPatientsPerDay: parseInt(data.maxPatientsPerDay),
      status: data.status,
      morningSession: {
        startTime: data.morningStartTime,
        endTime: data.morningEndTime,
      },
      eveningSession: {
        startTime: data.eveningStartTime,
        endTime: data.eveningEndTime,
      },
      breakTiming: {
        startTime: data.breakStartTime,
        endTime: data.breakEndTime,
      }
    };
    onSubmit(formattedData);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="form-container" style={{ padding: '8px' }}>
      <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#0f172a', marginBottom: '16px', paddingBottom: '8px', borderBottom: '1px solid #e2e8f0' }}>Doctor Assignment</h3>
      <div className="mb-6">
        <DoctorDropdown 
          {...register('doctor', { required: 'Doctor is required' })}
          error={errors.doctor?.message}
          disabled={!!initialData} // Cannot change doctor once schedule is created
        />
      </div>

      <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#0f172a', marginBottom: '16px', paddingBottom: '8px', borderBottom: '1px solid #e2e8f0' }}>Working Days</h3>
      <div className="mb-6" style={{ backgroundColor: '#f8fafc', padding: '16px', borderRadius: '8px', border: '1px solid #f1f5f9' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
          {DAYS_OF_WEEK.map((day) => (
            <label key={day} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <input 
                type="checkbox" 
                value={day}
                style={{ width: '16px', height: '16px', borderRadius: '4px', border: '1px solid #cbd5e1', accentColor: '#2563eb' }}
                {...register('workingDays', { required: 'Select at least one working day' })}
              />
              <span style={{ fontSize: '14px', fontWeight: '500', color: '#334155' }}>{day}</span>
            </label>
          ))}
        </div>
        {errors.workingDays && <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '8px' }}>{errors.workingDays.message}</p>}
      </div>

      <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#0f172a', marginBottom: '16px', paddingBottom: '8px', borderBottom: '1px solid #e2e8f0' }}>Sessions & Timings</h3>
      
      <div className="grid grid-cols-2 gap-4 mb-4">
        {/* Morning Session */}
        <div style={{ backgroundColor: '#eff6ff', padding: '16px', borderRadius: '8px', border: '1px solid #dbeafe' }}>
          <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1e3a8a', marginBottom: '12px' }}>Morning Session</h4>
          <div className="grid grid-cols-2 gap-3">
            <Input 
              label="Start Time" 
              type="time"
              {...register('morningStartTime')}
            />
            <Input 
              label="End Time" 
              type="time"
              {...register('morningEndTime')}
            />
          </div>
        </div>

        {/* Evening Session */}
        <div style={{ backgroundColor: '#eff6ff', padding: '16px', borderRadius: '8px', border: '1px solid #dbeafe' }}>
          <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1e3a8a', marginBottom: '12px' }}>Evening Session</h4>
          <div className="grid grid-cols-2 gap-3">
            <Input 
              label="Start Time" 
              type="time"
              {...register('eveningStartTime')}
            />
            <Input 
              label="End Time" 
              type="time"
              {...register('eveningEndTime')}
            />
          </div>
        </div>
      </div>

      <div style={{ backgroundColor: '#fef2f2', padding: '16px', borderRadius: '8px', border: '1px solid #fee2e2', marginBottom: '24px' }}>
        <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#991b1b', marginBottom: '12px' }}>Break Timing</h4>
        <div className="grid grid-cols-2 gap-4" style={{ maxWidth: '400px' }}>
          <Input 
            label="Break Start" 
            type="time"
            {...register('breakStartTime')}
          />
          <Input 
            label="Break End" 
            type="time"
            {...register('breakEndTime')}
          />
        </div>
      </div>

      <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#0f172a', marginBottom: '16px', paddingBottom: '8px', borderBottom: '1px solid #e2e8f0' }}>Configuration</h3>
      <div className="form-grid-2">
        <div className="input-wrapper">
          <label className="input-label">Slot Duration</label>
          <select className="input-field" {...register('slotDuration')}>
            <option value="10">10 Minutes</option>
            <option value="15">15 Minutes</option>
            <option value="20">20 Minutes</option>
            <option value="30">30 Minutes</option>
            <option value="45">45 Minutes</option>
            <option value="60">60 Minutes</option>
          </select>
        </div>
        <Input 
          label="Max Patients Per Day" 
          type="number"
          min="1"
          {...register('maxPatientsPerDay', { required: 'Required', valueAsNumber: true })}
        />
      </div>

      {initialData && (
        <div className="input-wrapper mb-8 mt-4">
          <label className="input-label">Status</label>
          <select className="input-field" {...register('status')}>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>
        </div>
      )}

      <div className="form-actions border-t border-gray-100 pt-6 flex justify-end mt-4">
        <Button type="button" variant="outline" onClick={() => document.querySelector('.modal-close-btn')?.click()} className="mr-3">
          Cancel
        </Button>
        <Button type="submit" isLoading={isLoading} size="lg">
          Save Schedule
        </Button>
      </div>
    </form>
  );
};
