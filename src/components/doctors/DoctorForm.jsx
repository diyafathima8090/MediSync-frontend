import React from 'react';
import { useForm } from 'react-hook-form';
import { Input } from '../common/Input';
import { Button } from '../common/Button';
import { DepartmentDropdown } from './DepartmentDropdown';
import { User, Stethoscope, Briefcase, Lock } from 'lucide-react';

export const DoctorForm = ({ initialData, onSubmit, isLoading }) => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      fullName: initialData?.user?.fullName || '',
      email: initialData?.user?.email || '',
      phoneNumber: initialData?.user?.phoneNumber || '',
      department: initialData?.department?._id || '',
      registrationNumber: initialData?.registrationNumber || '',
      qualification: initialData?.qualification || '',
      specialization: initialData?.specialization || '',
      experience: initialData?.experience || 0,
      consultationFee: initialData?.consultationFee || 0,
      bio: initialData?.bio || '',
      status: initialData?.status || 'ACTIVE'
    }
  });

  const sectionStyle = {
    backgroundColor: '#f8fafc',
    padding: '24px',
    borderRadius: '12px',
    border: '1px solid #e2e8f0',
    marginBottom: '24px'
  };

  const headerStyle = {
    fontSize: '16px',
    fontWeight: '600',
    color: '#0f172a',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '20px',
    borderBottom: '1px solid #e2e8f0',
    paddingBottom: '12px'
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column' }}>
      
      {/* Personal Information */}
      <div style={sectionStyle}>
        <div style={headerStyle}>
          <User size={18} style={{ color: '#2563eb' }} /> Personal & Account Information
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div style={{ gridColumn: '1 / -1' }}>
            <Input 
              label="Full Name" 
              placeholder="Dr. John Doe"
              {...register('fullName', { required: 'Full Name is required' })}
              error={errors.fullName?.message}
            />
          </div>
          <Input 
            label="Email Address" 
            type="email"
            placeholder="doctor@hospital.com"
            {...register('email', { 
              required: 'Email is required',
              pattern: { value: /\S+@\S+\.\S+/, message: 'Invalid email format' }
            })}
            error={errors.email?.message}
          />
          <Input 
            label="Phone Number" 
            placeholder="+1 234 567 8900"
            {...register('phoneNumber', { required: 'Phone Number is required' })}
            error={errors.phoneNumber?.message}
          />
          
          {/* Password only for new registrations */}
          {!initialData && (
            <div style={{ gridColumn: '1 / -1', marginTop: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px', color: '#64748b' }}>
                <Lock size={14} /> <span style={{ fontSize: '13px', fontWeight: '500' }}>Initial Account Password</span>
              </div>
              <Input 
                type="password"
                placeholder="Assign a secure password for this doctor"
                {...register('password', { 
                  required: 'Password is required for new accounts',
                  minLength: { value: 6, message: 'Password must be at least 6 characters' }
                })}
                error={errors.password?.message}
              />
            </div>
          )}
        </div>
      </div>

      {/* Professional Information */}
      <div style={sectionStyle}>
        <div style={headerStyle}>
          <Briefcase size={18} style={{ color: '#2563eb' }} /> Professional Details
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <DepartmentDropdown 
            {...register('department', { required: 'Department is required' })}
            error={errors.department?.message}
          />
          <Input 
            label="Registration Number" 
            placeholder="e.g. MED-12345"
            {...register('registrationNumber', { required: 'Registration Number is required' })}
            error={errors.registrationNumber?.message}
          />
          <Input 
            label="Qualification" 
            placeholder="e.g. MBBS, MD"
            {...register('qualification', { required: 'Qualification is required' })}
            error={errors.qualification?.message}
          />
          <Input 
            label="Specialization" 
            placeholder="e.g. Cardiology"
            {...register('specialization', { required: 'Specialization is required' })}
            error={errors.specialization?.message}
          />
          <Input 
            label="Experience (Years)" 
            type="number"
            min="0"
            {...register('experience', { 
              required: 'Experience is required',
              valueAsNumber: true 
            })}
            error={errors.experience?.message}
          />
          <Input 
            label="Consultation Fee ($)" 
            type="number"
            min="0"
            {...register('consultationFee', { 
              required: 'Consultation Fee is required',
              valueAsNumber: true 
            })}
            error={errors.consultationFee?.message}
          />
        </div>
      </div>

      {/* Bio */}
      <div style={sectionStyle}>
        <div style={headerStyle}>
          <Stethoscope size={18} style={{ color: '#2563eb' }} /> Biography
        </div>
        <div>
          <textarea 
            placeholder="Brief professional biography, achievements, and educational background..."
            {...register('bio')}
            style={{ 
              width: '100%', 
              padding: '12px', 
              border: `1px solid ${errors.bio ? '#dc2626' : '#e2e8f0'}`, 
              borderRadius: '8px', 
              fontSize: '14px', 
              minHeight: '120px',
              fontFamily: 'inherit',
              resize: 'vertical'
            }}
          ></textarea>
          {errors.bio && <p style={{ marginTop: '4px', fontSize: '13px', color: '#dc2626' }}>{errors.bio.message}</p>}
        </div>
      </div>

      {/* Status (Only on Edit) */}
      {initialData && (
        <div style={{ marginBottom: '24px' }}>
          <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', color: '#475569', marginBottom: '8px' }}>Doctor Status</label>
          <select 
            {...register('status')}
            style={{ width: '200px', padding: '10px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '14px', backgroundColor: 'white', color: '#0f172a' }}
          >
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>
        </div>
      )}

      {/* Actions */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', paddingTop: '16px', borderTop: '1px solid #e2e8f0' }}>
        <Button type="submit" isLoading={isLoading} size="lg" className="w-full sm:w-auto">
          {initialData ? 'Update Profile' : 'Register Doctor & Create Account'}
        </Button>
      </div>
    </form>
  );
};
