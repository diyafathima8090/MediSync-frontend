import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import { DashboardLayout } from '../layouts/DashboardLayout';

// Pages
import { Login } from '../pages/Login';
import { Setup } from '../pages/Setup';
import { Dashboard } from '../pages/Dashboard';
import { DepartmentList } from '../pages/departments/DepartmentList';
import { ProfilePage } from '../pages/Profile/ProfilePage';
import { DoctorList } from '../pages/doctors/DoctorList';
import { CreateDoctor } from '../pages/doctors/CreateDoctor';
import { EditDoctor } from '../pages/doctors/EditDoctor';
import { DoctorDetails } from '../pages/doctors/DoctorDetails';
import { ReceptionistList } from '../pages/Receptionists/ReceptionistList';
import { PatientList } from '../pages/patients/PatientList';
import { CreatePatient } from '../pages/patients/CreatePatient';
import { EditPatient } from '../pages/patients/EditPatient';
import { PatientDetails } from '../pages/patients/PatientDetails';

import { ScheduleList } from '../pages/schedules/ScheduleList';
import { CreateSchedule } from '../pages/schedules/CreateSchedule';
import { EditSchedule } from '../pages/schedules/EditSchedule';
import { ScheduleDetails } from '../pages/schedules/ScheduleDetails';

import { AppointmentBooking } from '../pages/appointments/AppointmentBooking';
import { AppointmentList } from '../pages/appointments/AppointmentList';
import { AppointmentDetails } from '../pages/appointments/AppointmentDetails';


import { 
  NotFound 
} from '../pages/placeholders';

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/setup" element={<Setup />} />

      {/* Protected Routes inside Dashboard Layout */}
      <Route element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
        
        {/* Available to All Logged-in Users */}
        <Route path="/" element={<Dashboard />} />
        
        {/* Appointments: All roles can view list & details */}
        <Route path="/appointments" element={<AppointmentList />} />
        <Route path="/appointments/:id" element={<AppointmentDetails />} />
        
        {/* Appointments: Super Admin & Receptionist Only can book */}
        <Route 
          path="/appointments/book" 
          element={
            <ProtectedRoute allowedRoles={['ADMIN', 'RECEPTIONIST']}>
              <AppointmentBooking />
            </ProtectedRoute>
          } 
        />
        
        {/* Patients: All roles can view list & details */}
        <Route path="/patients" element={<PatientList />} />
        <Route path="/patients/:id" element={<PatientDetails />} />

        {/* Patients: Super Admin & Receptionist Only can create/edit */}
        <Route 
          path="/patients/create" 
          element={
            <ProtectedRoute allowedRoles={['ADMIN', 'RECEPTIONIST']}>
              <CreatePatient />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/patients/edit/:id" 
          element={
            <ProtectedRoute allowedRoles={['ADMIN', 'RECEPTIONIST']}>
              <EditPatient />
            </ProtectedRoute>
          } 
        />

        {/* Doctors: Super Admin & Receptionist Only */}
        <Route 
          path="/doctors" 
          element={
            <ProtectedRoute allowedRoles={['ADMIN', 'RECEPTIONIST']}>
              <DoctorList />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/doctors/:id" 
          element={
            <ProtectedRoute allowedRoles={['ADMIN', 'RECEPTIONIST', 'DOCTOR']}>
              <DoctorDetails />
            </ProtectedRoute>
          } 
        />

        {/* Schedules: Super Admin, Receptionist, Doctor */}
        <Route 
          path="/schedules" 
          element={
            <ProtectedRoute allowedRoles={['ADMIN', 'RECEPTIONIST']}>
              <ScheduleList />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/schedules/my-schedule" 
          element={
            <ProtectedRoute allowedRoles={['DOCTOR']}>
              <ScheduleDetails />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/schedules/:id" 
          element={
            <ProtectedRoute allowedRoles={['ADMIN', 'RECEPTIONIST']}>
              <ScheduleDetails />
            </ProtectedRoute>
          } 
        />
        
        {/* Schedules: Super Admin Only can create/edit */}
        <Route 
          path="/schedules/create" 
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <CreateSchedule />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/schedules/edit/:id" 
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <EditSchedule />
            </ProtectedRoute>
          } 
        />

        {/* Super Admin Only */}
        <Route 
          path="/departments" 
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <DepartmentList />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/receptionists" 
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <ReceptionistList />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/doctors/create" 
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <CreateDoctor />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/doctors/edit/:id" 
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <EditDoctor />
            </ProtectedRoute>
          } 
        />
        
        {/* Profile */}
        <Route path="/profile" element={
          <ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN', 'RECEPTIONIST', 'DOCTOR']}>
            <ProfilePage />
          </ProtectedRoute>
        } />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};
