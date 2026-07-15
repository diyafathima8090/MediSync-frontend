import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import api from '../../api/axios';
import { toast } from 'react-hot-toast';
import { X, UserPlus, Eye, EyeOff } from 'lucide-react';

export const ReceptionistFormModal = ({ isOpen, onClose, onSuccess, receptionist = null }) => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (isOpen) {
      if (receptionist) {
        reset({
          fullName: receptionist.fullName,
          email: receptionist.email,
          phoneNumber: receptionist.phoneNumber,
        });
      } else {
        reset({});
      }
    }
  }, [isOpen, receptionist, reset]);

  const onSubmit = async (data) => {
    try {
      setIsLoading(true);
      if (receptionist) {
        await api.put(`/receptionists/${receptionist._id}`, data);
        toast.success('Receptionist updated successfully');
      } else {
        const response = await api.post('/receptionists', data);
        toast.success(`Receptionist created! Password: ${response.data.data.generatedPassword}`, {
          duration: 10000, // Show longer so admin can copy the password
        });
      }
      onSuccess();
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save receptionist');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {/* Backdrop */}
      <div 
        style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)' }} 
        onClick={onClose}
      />
      
      {/* Modal */}
      <div style={{ position: 'relative', backgroundColor: 'white', borderRadius: '16px', width: '100%', maxWidth: '500px', padding: '32px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}>
        <button 
          onClick={onClose}
          style={{ position: 'absolute', top: '24px', right: '24px', background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af' }}
        >
          <X size={20} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
          <div style={{ backgroundColor: '#eff6ff', padding: '12px', borderRadius: '12px' }}>
            <UserPlus size={24} color="#3b82f6" />
          </div>
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: '#111827' }}>
              {receptionist ? 'Edit Receptionist' : 'Add Receptionist'}
            </h2>
            <p style={{ fontSize: '13px', color: '#6b7280' }}>
              {receptionist ? 'Update details below.' : 'Create a new front-desk account.'}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>Full Name</label>
            <input
              type="text"
              style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', outline: 'none' }}
              {...register('fullName', { required: 'Full name is required' })}
            />
            {errors.fullName && <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px' }}>{errors.fullName.message}</p>}
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>Email</label>
            <input
              type="email"
              style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', outline: 'none' }}
              {...register('email', { required: 'Email is required' })}
            />
            {errors.email && <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px' }}>{errors.email.message}</p>}
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>Phone Number</label>
            <input
              type="text"
              style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', outline: 'none' }}
              {...register('phoneNumber', { required: 'Phone number is required' })}
            />
            {errors.phoneNumber && <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px' }}>{errors.phoneNumber.message}</p>}
          </div>

          {!receptionist && (
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
                Password (Optional - Auto-generated if left blank)
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', outline: 'none', paddingRight: '40px' }}
                  {...register('password')}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ position: 'absolute', right: '12px', top: '10px', background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af' }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px' }}>
            <button
              type="button"
              onClick={onClose}
              style={{ padding: '10px 16px', borderRadius: '8px', border: '1px solid #d1d5db', backgroundColor: 'white', color: '#374151', fontWeight: '500', cursor: 'pointer' }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              style={{ padding: '10px 16px', borderRadius: '8px', border: 'none', backgroundColor: '#3b82f6', color: 'white', fontWeight: '600', cursor: isLoading ? 'not-allowed' : 'pointer', opacity: isLoading ? 0.7 : 1 }}
            >
              {isLoading ? 'Saving...' : 'Save Receptionist'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
