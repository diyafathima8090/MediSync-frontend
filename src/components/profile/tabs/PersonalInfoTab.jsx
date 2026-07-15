import React from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '../../common/Button';
import { toast } from 'react-hot-toast';

export const PersonalInfoTab = ({ user }) => {
  const { register, handleSubmit } = useForm({
    defaultValues: {
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      phoneNumber: user?.phoneNumber || '',
      department: user?.department?.name || user?.department || 'Not Assigned',
      jobTitle: user?.role || '',
      employeeId: user?._id || '',
      address: '',
      city: '',
      state: '',
      country: ''
    }
  });

  const onSubmit = (data) => {
    // Simulated Save
    toast.success('Personal information updated successfully');
  };

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', margin: '0 0 4px 0' }}>Personal Information</h2>
        <p style={{ fontSize: '13px', color: '#64748b', margin: 0 }}>Update your personal details and contact information.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px', marginBottom: '24px' }}>
          
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>First Name</label>
            <input type="text" {...register('firstName')} style={{ width: '100%', padding: '10px 14px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px', outline: 'none' }} />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>Last Name</label>
            <input type="text" {...register('lastName')} style={{ width: '100%', padding: '10px 14px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px', outline: 'none' }} />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>Email Address</label>
            <input type="email" {...register('email')} style={{ width: '100%', padding: '10px 14px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px', outline: 'none', backgroundColor: '#f8fafc', color: '#64748b' }} disabled />
            <p style={{ fontSize: '11px', color: '#94a3b8', marginTop: '4px' }}>Email address cannot be changed.</p>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>Phone Number</label>
            <input type="text" {...register('phoneNumber')} style={{ width: '100%', padding: '10px 14px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px', outline: 'none' }} />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>Department</label>
            <input type="text" {...register('department')} style={{ width: '100%', padding: '10px 14px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px', outline: 'none', backgroundColor: '#f8fafc', color: '#64748b' }} disabled />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>Job Title</label>
            <input type="text" {...register('jobTitle')} style={{ width: '100%', padding: '10px 14px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px', outline: 'none', backgroundColor: '#f8fafc', color: '#64748b' }} disabled />
          </div>

          <div style={{ gridColumn: '1 / -1' }}>
            <div style={{ height: '1px', backgroundColor: '#e2e8f0', margin: '8px 0' }} />
          </div>

          <div style={{ gridColumn: '1 / -1' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>Street Address</label>
            <input type="text" {...register('address')} style={{ width: '100%', padding: '10px 14px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px', outline: 'none' }} placeholder="e.g. 123 Healthcare Blvd" />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>City</label>
            <input type="text" {...register('city')} style={{ width: '100%', padding: '10px 14px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px', outline: 'none' }} placeholder="City" />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>State / Province</label>
            <input type="text" {...register('state')} style={{ width: '100%', padding: '10px 14px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px', outline: 'none' }} placeholder="State" />
          </div>

        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '32px', paddingTop: '24px', borderTop: '1px solid #e2e8f0' }}>
          <Button type="button" variant="outline" style={{ padding: '10px 24px' }}>Cancel</Button>
          <Button type="submit" style={{ padding: '10px 24px' }}>Save Changes</Button>
        </div>
      </form>
    </div>
  );
};
