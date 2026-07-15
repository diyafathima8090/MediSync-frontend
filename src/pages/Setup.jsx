import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import api from '../api/axios';
import { toast } from 'react-hot-toast';
import { ShieldCheck, Activity, Settings } from 'lucide-react';

export const Setup = () => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const [isLoading, setIsLoading] = useState(false);
  const [checkingSetup, setCheckingSetup] = useState(true);
  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const checkSetupStatus = async () => {
      try {
        const response = await api.get('/auth/setup-status');
        if (!response.data.data.setupRequired) {
          toast.error('Setup has already been completed.');
          navigate('/login');
        }
      } catch (error) {
        // If there's an error checking status, we assume setup is required or backend is down
      } finally {
        setCheckingSetup(false);
      }
    };
    checkSetupStatus();
  }, [navigate]);

  const onSubmit = async (data) => {
    try {
      setIsLoading(true);
      const response = await api.post('/auth/setup', {
        fullName: data.fullName,
        email: data.email,
        password: data.password,
        phoneNumber: data.phoneNumber
      });
      
      const { user, accessToken } = response.data.data;
      
      login(user, accessToken);
      toast.success('Super Admin created successfully!');
      
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to complete setup');
    } finally {
      setIsLoading(false);
    }
  };

  const password = watch('password');

  if (checkingSetup) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8fafc' }}>
        <div style={{ color: '#64748b' }}>Checking system status...</div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', backgroundColor: '#f8fafc' }}>
      <div style={{ margin: 'auto', width: '100%', maxWidth: '1000px', display: 'flex', backgroundColor: 'white', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1)' }}>
        
        {/* Left Side - Info */}
        <div style={{ width: '45%', backgroundColor: '#1e3a8a', padding: '48px', color: 'white', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '120%', height: '120%', background: 'radial-gradient(circle at top left, rgba(59, 130, 246, 0.4), transparent 50%)' }} />
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: 'auto', zIndex: 1 }}>
            <Activity size={32} color="#60a5fa" />
            <span style={{ fontSize: '24px', fontWeight: 'bold', letterSpacing: '-0.5px' }}>MediSync</span>
          </div>

          <div style={{ zIndex: 1, marginTop: '48px' }}>
            <h1 style={{ fontSize: '36px', fontWeight: '800', lineHeight: '1.2', marginBottom: '24px' }}>
              First Time<br/>System Setup
            </h1>
            <p style={{ fontSize: '16px', color: '#bfdbfe', lineHeight: '1.6', marginBottom: '32px' }}>
              Welcome to MediSync Enterprise EMR. You are configuring the master administration account. This account will have unrestricted access to all modules and configurations.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', backgroundColor: 'rgba(255, 255, 255, 0.1)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.2)' }}>
              <ShieldCheck size={24} color="#60a5fa" />
              <span style={{ fontSize: '14px', fontWeight: '500' }}>AES-256 Encrypted Profile</span>
            </div>
          </div>
          
          <div style={{ marginTop: 'auto', zIndex: 1, paddingTop: '48px' }}>
            <div style={{ fontSize: '12px', color: '#93c5fd' }}>&copy; {new Date().getFullYear()} MediSync Systems</div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div style={{ width: '55%', padding: '48px 64px' }}>
          <div style={{ marginBottom: '32px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#0f172a', marginBottom: '8px' }}>Create Super Admin</h2>
            <p style={{ color: '#64748b', fontSize: '14px' }}>Please provide the credentials for the master administrator.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>Full Name</label>
              <input
                type="text"
                placeholder="e.g. John Doe"
                style={{ width: '100%', padding: '12px 16px', border: '1px solid #cbd5e1', borderRadius: '10px', fontSize: '15px', outline: 'none', transition: 'border-color 0.2s', backgroundColor: '#f8fafc' }}
                {...register('fullName', { required: 'Full Name is required' })}
              />
              {errors.fullName && <p style={{ marginTop: '6px', fontSize: '12px', color: '#ef4444' }}>{errors.fullName.message}</p>}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>Email Address</label>
                <input
                  type="email"
                  placeholder="admin@emr.com"
                  style={{ width: '100%', padding: '12px 16px', border: '1px solid #cbd5e1', borderRadius: '10px', fontSize: '15px', outline: 'none', transition: 'border-color 0.2s', backgroundColor: '#f8fafc' }}
                  {...register('email', { 
                    required: 'Email is required',
                    pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "Invalid email" }
                  })}
                />
                {errors.email && <p style={{ marginTop: '6px', fontSize: '12px', color: '#ef4444' }}>{errors.email.message}</p>}
              </div>
              
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>Phone Number</label>
                <input
                  type="text"
                  placeholder="+1 (555) 000-0000"
                  style={{ width: '100%', padding: '12px 16px', border: '1px solid #cbd5e1', borderRadius: '10px', fontSize: '15px', outline: 'none', transition: 'border-color 0.2s', backgroundColor: '#f8fafc' }}
                  {...register('phoneNumber', { required: 'Phone Number is required' })}
                />
                {errors.phoneNumber && <p style={{ marginTop: '6px', fontSize: '12px', color: '#ef4444' }}>{errors.phoneNumber.message}</p>}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  style={{ width: '100%', padding: '12px 16px', border: '1px solid #cbd5e1', borderRadius: '10px', fontSize: '15px', outline: 'none', transition: 'border-color 0.2s', backgroundColor: '#f8fafc' }}
                  {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Minimum 6 characters' } })}
                />
                {errors.password && <p style={{ marginTop: '6px', fontSize: '12px', color: '#ef4444' }}>{errors.password.message}</p>}
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#334155', marginBottom: '8px' }}>Confirm Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  style={{ width: '100%', padding: '12px 16px', border: '1px solid #cbd5e1', borderRadius: '10px', fontSize: '15px', outline: 'none', transition: 'border-color 0.2s', backgroundColor: '#f8fafc' }}
                  {...register('confirmPassword', { 
                    required: 'Confirm Password is required',
                    validate: value => value === password || 'Passwords do not match'
                  })}
                />
                {errors.confirmPassword && <p style={{ marginTop: '6px', fontSize: '12px', color: '#ef4444' }}>{errors.confirmPassword.message}</p>}
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              style={{ width: '100%', backgroundColor: '#2563eb', color: 'white', fontWeight: '600', padding: '14px', fontSize: '15px', borderRadius: '10px', border: 'none', cursor: isLoading ? 'not-allowed' : 'pointer', transition: 'all 0.2s', marginTop: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', boxShadow: '0 4px 6px -1px rgba(37, 99, 235, 0.2)' }}
            >
              {isLoading ? 'Configuring System...' : <><Settings size={18} /> Initialize Enterprise System</>}
            </button>
          </form>

        </div>
      </div>
    </div>
  );
};
