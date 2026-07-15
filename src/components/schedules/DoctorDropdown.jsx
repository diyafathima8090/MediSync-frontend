import React, { useState, useEffect } from 'react';
import doctorService from '../../services/doctor.service';

export const DoctorDropdown = React.forwardRef(({ error, className = '', ...props }, ref) => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await doctorService.getDoctors({ limit: 100, status: 'ACTIVE' });
        setDoctors(res.data.doctors || []);
      } catch (err) {
        console.error('Failed to load doctors');
      } finally {
        setLoading(false);
      }
    };
    fetchDoctors();
  }, []);

  return (
    <div className="w-full mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Doctor
      </label>
      <select
        ref={ref}
        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-colors
          ${error ? 'border-danger-red focus:ring-danger-red/20' : 'border-gray-300 focus:border-primary-blue focus:ring-primary-blue/20'}
          disabled:bg-gray-100 disabled:cursor-not-allowed ${className}`}
        disabled={loading}
        {...props}
      >
        <option value="">Select a doctor...</option>
        {doctors.map((doc) => (
          <option key={doc._id} value={doc._id}>
            Dr. {doc.user?.fullName} ({doc.specialization})
          </option>
        ))}
      </select>
      {error && (
        <p className="mt-1 text-sm text-danger-red">{error}</p>
      )}
    </div>
  );
});

DoctorDropdown.displayName = 'DoctorDropdown';
