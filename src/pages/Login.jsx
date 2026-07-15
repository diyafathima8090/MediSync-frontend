import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import api from '../api/axios';
import { toast } from 'react-hot-toast';
import { ShieldCheck, Activity } from 'lucide-react';
import hospitalIllustration from '../assets/hospital_illustration.png';

export const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      email: 'admin@emr.com',
      password: 'password123'
    }
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  useEffect(() => {
    const checkSetup = async () => {
      try {
        const res = await api.get('/auth/setup-status');
        if (res.data.data.setupRequired) {
          navigate('/setup');
        }
      } catch (error) {
        // Ignore errors, assume setup is complete if backend is unreachable or throws
      }
    };
    checkSetup();
  }, [navigate]);

  const onSubmit = async (data) => {
    try {
      setIsLoading(true);
      const response = await api.post('/auth/login', data);
      
      const { user, accessToken } = response.data.data;
      
      login(user, accessToken);
      toast.success('Successfully logged in!');
      
      navigate(from, { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Invalid email or password');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-split">
      {/* Left Column */}
      <div className="login-left animate-slide-right">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', color: '#2563EB', fontWeight: 'bold', fontSize: '18px', marginBottom: '16px' }}>
            <Activity style={{ marginRight: '8px' }} size={24} />
            MediSync EMR
          </div>
          
          <h1 style={{ fontSize: '26px', fontWeight: '800', color: '#111827', lineHeight: '1.2', marginBottom: '12px' }}>
            Better Care Through Better Scheduling
          </h1>
          <p style={{ fontSize: '14px', color: '#4B5563', marginBottom: '16px', maxWidth: '400px' }}>
            Empowering healthcare professionals with precision appointment management and integrated clinical records.
          </p>
        </div>
          
        <div style={{ width: '100%', marginTop: 'auto' }}>
          <img 
            src={hospitalIllustration} 
            alt="Healthcare Professionals" 
            style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', border: '1px solid #e5e7eb' }}
          />
        </div>

        <div style={{ fontSize: '13px', color: '#6B7280', fontWeight: '500' }}>
          <span style={{ fontWeight: 'bold', color: '#374151' }}>MediSync Systems</span> &copy; 2024 Secure Health Information Exchange.
        </div>
      </div>

      {/* Right Column */}
      <div className="login-right">
        <div className="login-right-content">
          
          <div className="login-form-container animate-slide-up">
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#111827', marginBottom: '4px' }}>Welcome Back</h2>
              <p style={{ color: '#6B7280', fontSize: '13px' }}>
                Sign in to access the Enterprise EMR Appointment Management System.
              </p>
            </div>

            <div style={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '12px', padding: '24px 32px', position: 'relative' }}>
              <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', color: '#374151', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Institutional Email
                  </label>
                  <input
                    type="email"
                    placeholder="name@institutional.com"
                    style={{ width: '100%', padding: '12px 16px', border: '1px solid #d1d5db', borderRadius: '8px', outline: 'none', backgroundColor: '#f9fafb', fontSize: '15px' }}
                    {...register('email', { 
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address"
                      }
                    })}
                  />
                  {errors.email && <p style={{ marginTop: '6px', fontSize: '12px', color: '#ef4444' }}>{errors.email.message}</p>}
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', color: '#374151', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Password
                  </label>
                  <div style={{ position: 'relative' }}>
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      style={{ width: '100%', padding: '12px 16px', border: '1px solid #d1d5db', borderRadius: '8px', outline: 'none', backgroundColor: '#f9fafb', fontSize: '15px', paddingRight: '40px' }}
                      {...register('password', { required: 'Password is required' })}
                    />
                    <button 
                      type="button"
                      style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer' }}
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width="20" height="20">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </button>
                  </div>
                  {errors.password && <p style={{ marginTop: '6px', fontSize: '12px', color: '#ef4444' }}>{errors.password.message}</p>}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <input
                      id="remember-me"
                      type="checkbox"
                      style={{ width: '16px', height: '16px', cursor: 'pointer' }}
                    />
                    <label htmlFor="remember-me" style={{ marginLeft: '8px', fontSize: '14px', fontWeight: '500', color: '#374151', cursor: 'pointer' }}>
                      Remember Me
                    </label>
                  </div>

                  <div style={{ fontSize: '14px', fontWeight: 'bold' }}>
                    <a href="#" style={{ color: '#2563EB', textDecoration: 'none' }}>
                      Forgot Password?
                    </a>
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={isLoading}
                  style={{ width: '100%', backgroundColor: '#2563EB', color: 'white', fontWeight: 'bold', padding: '12px', fontSize: '14px', borderRadius: '8px', border: 'none', cursor: isLoading ? 'not-allowed' : 'pointer', transition: 'background-color 0.2s' }}
                >
                  {isLoading ? 'Signing In...' : 'Sign In'}
                </button>
              </form>

              <div style={{ marginTop: '16px', position: 'relative' }}>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center' }}>
                  <div style={{ width: '100%', borderTop: '1px solid #e5e7eb' }} />
                </div>
                <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', fontSize: '9px', textTransform: 'uppercase', fontWeight: 'bold', letterSpacing: '0.1em' }}>
                  <span style={{ backgroundColor: 'white', padding: '0 8px', color: '#9ca3af' }}>Enterprise Security</span>
                </div>
              </div>

              <div style={{ marginTop: '12px', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', color: '#6b7280', fontWeight: '500' }}>
                <ShieldCheck size={12} style={{ marginRight: '4px' }} />
                Secure authentication using JWT. Clinical Data Privacy compliant.
              </div>
            </div>

            <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'center', gap: '24px', fontSize: '11px', fontWeight: 'bold', color: '#6b7280' }}>
              <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Support</a>
              <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Security Disclosure</a>
              <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy Policy</a>
            </div>

          </div>
        </div>

        {/* Right Column Footer with inline demo accounts to save vertical space */}
        <div style={{ padding: '12px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f3f4f6' }}>
          <div style={{ fontSize: '10px', color: '#94a3b8', fontWeight: '500' }}>
            <span style={{ fontWeight: 'bold', color: '#64748b' }}>Demo Accounts:</span> admin@emr.com | desk@emr.com | doctor@emr.com (pwd: password123)
          </div>
          <div style={{ display: 'flex', gap: '16px', fontSize: '10px', color: '#9ca3af', fontWeight: '500' }}>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy Policy</a>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Terms of Service</a>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Security</a>
          </div>
        </div>
      </div>
    </div>
  );
};
