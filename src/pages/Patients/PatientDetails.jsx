import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import patientService from '../../services/patient.service';
import { PatientProfileCard } from '../../components/patients/PatientProfileCard';
import { Loader } from '../../components/common/Loader';
import { toast } from 'react-hot-toast';
import { ArrowLeft, CalendarDays } from 'lucide-react';
import { Button } from '../../components/common/Button';

export const PatientDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [patient, setPatient] = useState(null);
  const [isFetching, setIsFetching] = useState(true);

  useEffect(() => {
    const fetchPatient = async () => {
      try {
        const data = await patientService.getPatientById(id);
        setPatient(data);
      } catch (error) {
        toast.error('Failed to load patient profile');
        navigate('/patients');
      } finally {
        setIsFetching(false);
      }
    };
    fetchPatient();
  }, [id, navigate]);

  if (isFetching) return <Loader fullScreen />;

  // Mocked Appointment History Data for UI Presentation
  const mockAppointments = [];

  return (
    <div className="page-container pb-12">
      <div className="mb-6 flex justify-between items-center">
        <div>
          <button 
            onClick={() => navigate('/patients')}
            style={{ padding: '8px 16px', backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', color: '#475569', fontWeight: '600', cursor: 'pointer', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}
          >
            <ArrowLeft size={16} /> Back to Patients
          </button>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
           {/* Future actions like Edit Profile could go here if needed */}
        </div>
      </div>

      <PatientProfileCard patient={patient} />

      {/* Appointment History Section */}
      <div className="card mt-8">
        <div className="card-header" style={{ padding: '24px', borderBottom: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ backgroundColor: '#eff6ff', padding: '8px', borderRadius: '8px', color: '#3b82f6' }}>
            <CalendarDays size={20} />
          </div>
          <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', margin: 0 }}>Appointment History</h2>
        </div>
        
        <div className="card-body" style={{ padding: '0' }}>
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Appointment ID</th>
                  <th>Date & Time</th>
                  <th>Doctor</th>
                  <th>Department</th>
                  <th>Purpose</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {mockAppointments.length === 0 ? (
                  <tr>
                    <td colSpan="6" style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
                      No appointment history found
                    </td>
                  </tr>
                ) : (
                  mockAppointments.map((apt) => (
                    <tr key={apt.id}>
                      <td style={{ color: '#64748b', fontSize: '13px', fontWeight: '500' }}>#{apt.id}</td>
                      <td>
                        <div style={{ fontWeight: '600', color: '#0f172a' }}>{apt.date}</div>
                        <div style={{ fontSize: '12px', color: '#64748b' }}>{apt.time}</div>
                      </td>
                      <td style={{ fontWeight: '500', color: '#334155' }}>{apt.doctor}</td>
                      <td style={{ color: '#475569' }}>{apt.dept}</td>
                      <td style={{ color: '#475569' }}>{apt.purpose}</td>
                      <td>
                        <span className={`appt-badge appt-badge-${apt.status}`}>
                          {apt.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

    </div>
  );
};
