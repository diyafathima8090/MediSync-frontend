import React from 'react';
import { useForm } from 'react-hook-form';
import { Input } from '../common/Input';
import { Button } from '../common/Button';
import { User, Droplet, MapPin, Activity } from 'lucide-react';

export const PatientForm = ({ initialData, onSubmit, isLoading }) => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      firstName: initialData?.firstName || '',
      lastName: initialData?.lastName || '',
      email: initialData?.email || '',
      mobileNumber: initialData?.mobileNumber || '',
      gender: initialData?.gender || 'MALE',
      dateOfBirth: initialData?.dateOfBirth ? new Date(initialData.dateOfBirth).toISOString().split('T')[0] : '',
      bloodGroup: initialData?.bloodGroup || 'A+',
      address: initialData?.address || '',
      city: initialData?.city || '',
      state: initialData?.state || '',
      pinCode: initialData?.pinCode || '',
      emergencyContactName: initialData?.emergencyContactName || '',
      emergencyContactNumber: initialData?.emergencyContactNumber || '',
      allergies: initialData?.allergies?.join(', ') || '',
      medicalHistory: initialData?.medicalHistory || '',
      status: initialData?.status || 'ACTIVE'
    }
  });

  const handleFormSubmit = (data) => {
    const formattedData = {
      ...data,
      allergies: data.allergies ? data.allergies.split(',').map(a => a.trim()).filter(Boolean) : []
    };
    onSubmit(formattedData);
  };

  const sectionStyle = {
    backgroundColor: '#f8fafc',
    padding: '20px',
    borderRadius: '12px',
    border: '1px solid #f1f5f9',
    marginBottom: '24px'
  };

  const headerStyle = {
    fontSize: '15px',
    fontWeight: '600',
    color: '#0f172a',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '16px'
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} style={{ display: 'flex', flexDirection: 'column' }}>
      
      {/* Personal Information */}
      <div style={sectionStyle}>
        <div style={headerStyle}>
          <User size={18} style={{ color: '#2563eb' }} /> Personal Information
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <Input 
            label="First Name" 
            placeholder="John"
            {...register('firstName', { required: 'First Name is required' })}
            error={errors.firstName?.message}
          />
          <Input 
            label="Last Name" 
            placeholder="Doe"
            {...register('lastName', { required: 'Last Name is required' })}
            error={errors.lastName?.message}
          />
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', color: '#475569', marginBottom: '8px' }}>Gender</label>
            <select 
              {...register('gender')}
              style={{ width: '100%', padding: '10px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '14px', backgroundColor: 'white', color: '#0f172a' }}
            >
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHER">Other</option>
            </select>
          </div>
          <Input 
            label="Date of Birth" 
            type="date"
            {...register('dateOfBirth', { required: 'Date of Birth is required' })}
            error={errors.dateOfBirth?.message}
          />
        </div>
      </div>

      {/* Contact & Emergency */}
      <div style={sectionStyle}>
        <div style={headerStyle}>
          <Activity size={18} style={{ color: '#2563eb' }} /> Contact Details
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <Input 
            label="Mobile Number" 
            placeholder="+1 234 567 8900"
            {...register('mobileNumber', { required: 'Mobile Number is required' })}
            error={errors.mobileNumber?.message}
          />
          <Input 
            label="Email Address" 
            type="email"
            placeholder="john@example.com"
            {...register('email')}
          />
          <Input 
            label="Emergency Contact Name" 
            placeholder="Jane Doe"
            {...register('emergencyContactName', { required: 'Required' })}
            error={errors.emergencyContactName?.message}
          />
          <Input 
            label="Emergency Phone" 
            placeholder="+1 987 654 3210"
            {...register('emergencyContactNumber', { required: 'Required' })}
            error={errors.emergencyContactNumber?.message}
          />
        </div>
      </div>

      {/* Address */}
      <div style={sectionStyle}>
        <div style={headerStyle}>
          <MapPin size={18} style={{ color: '#2563eb' }} /> Address
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div style={{ gridColumn: '1 / -1' }}>
            <Input 
              label="Street Address" 
              placeholder="123 Medical Drive"
              {...register('address', { required: 'Address is required' })}
              error={errors.address?.message}
            />
          </div>
          <Input 
            label="City" 
            placeholder="New York"
            {...register('city', { required: 'City is required' })}
            error={errors.city?.message}
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <Input 
              label="State" 
              placeholder="NY"
              {...register('state', { required: 'State is required' })}
              error={errors.state?.message}
            />
            <Input 
              label="ZIP / PIN Code" 
              placeholder="10001"
              {...register('pinCode', { required: 'Required' })}
              error={errors.pinCode?.message}
            />
          </div>
        </div>
      </div>

      {/* Medical Profile */}
      <div style={sectionStyle}>
        <div style={headerStyle}>
          <Droplet size={18} style={{ color: '#2563eb' }} /> Medical Profile
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px' }}>
          <Input 
            label="Blood Group" 
            placeholder="e.g. A+, O-, B+"
            {...register('bloodGroup', { required: 'Blood Group is required' })}
            error={errors.bloodGroup?.message}
          />
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', color: '#475569', marginBottom: '8px' }}>Allergies (Comma separated)</label>
            <textarea 
              placeholder="e.g. Peanuts, Penicillin"
              {...register('allergies')}
              style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '14px', resize: 'vertical', minHeight: '80px', fontFamily: 'inherit' }}
            ></textarea>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', color: '#475569', marginBottom: '8px' }}>Medical History</label>
            <textarea 
              placeholder="Brief medical history, chronic conditions, past surgeries..."
              {...register('medicalHistory')}
              style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '14px', resize: 'vertical', minHeight: '100px', fontFamily: 'inherit' }}
            ></textarea>
          </div>
        </div>
      </div>

      {initialData && (
        <div style={{ marginBottom: '24px' }}>
          <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', color: '#475569', marginBottom: '8px' }}>Patient Status</label>
          <select 
            {...register('status')}
            style={{ width: '200px', padding: '10px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '14px', backgroundColor: 'white', color: '#0f172a' }}
          >
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', paddingTop: '16px', borderTop: '1px solid #f1f5f9' }}>
        <Button type="button" variant="outline" onClick={() => document.querySelector('.modal-close-btn')?.click()}>
          Cancel
        </Button>
        <Button type="submit" isLoading={isLoading} size="lg">
          {initialData ? 'Update Patient' : 'Register Patient'}
        </Button>
      </div>
    </form>
  );
};
