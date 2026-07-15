import React from 'react';

export const Login = () => {
  return (
    <div className="login-container">
      <div className="card login-box">
        <h2 style={{ textAlign: 'center', marginBottom: '32px' }}>Sign in to your account</h2>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>Placeholder for Login Form (React Hook Form)</p>
      </div>
    </div>
  );
};

export const Dashboard = () => <h2>Dashboard Placeholder</h2>;
export const Departments = () => <h2>Departments Placeholder</h2>;
export const Doctors = () => <h2>Doctors Placeholder</h2>;
export const Patients = () => <h2>Patients Placeholder</h2>;
export const Appointments = () => <h2>Appointments Placeholder</h2>;
export const Schedule = () => <h2>Doctor Schedule Placeholder</h2>;
export const Settings = () => <h2>Settings Placeholder</h2>;
export const NotFound = () => (
  <div style={{ textAlign: 'center', marginTop: '100px' }}>
    <h1 style={{ fontSize: '48px' }}>404</h1>
    <p>Page not found</p>
  </div>
);
