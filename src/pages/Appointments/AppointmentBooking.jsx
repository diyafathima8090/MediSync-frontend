import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import patientService from '../../services/patient.service';
import slotService from '../../services/slot.service';
import appointmentService from '../../services/appointment.service';
import doctorService from '../../services/doctor.service';
import { useSocket } from '../../hooks/useSocket';
import { PatientFormModal } from '../../components/patients/PatientFormModal';
import { SlotGrid } from '../../components/appointments/SlotGrid';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { toast } from 'react-hot-toast';
import { Search, Plus, Calendar, Clock, User, HeartPulse, ShieldCheck, FileText } from 'lucide-react';
import { format } from 'date-fns';

export const AppointmentBooking = () => {
  const navigate = useNavigate();
  
  // Step 1: Patient Selection
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [patient, setPatient] = useState(null); // Selected Patient object
  const [showPatientModal, setShowPatientModal] = useState(false);
  
  // Step 2 & 3: Department & Doctor
  const [department, setDepartment] = useState('');
  const [doctors, setDoctors] = useState([]);
  const [doctor, setDoctor] = useState(null); // Selected Doctor object
  
  // Step 4 & 5: Date & Slots
  const [date, setDate] = useState('');
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [loadingSlots, setLoadingSlots] = useState(false);
  
  // Step 6: Final Details
  const [purpose, setPurpose] = useState('');
  const [isBooking, setIsBooking] = useState(false);

  // Search Patient
  useEffect(() => {
    const searchPatient = async () => {
      if (searchQuery.length < 3) {
        setPatient(null);
        return;
      }
      try {
        setIsSearching(true);
        // Assuming search endpoint returns matching patients
        const res = await patientService.getPatients({ search: searchQuery, limit: 1 });
        if (res.data.patients && res.data.patients.length > 0) {
          setPatient(res.data.patients[0]);
        } else {
          setPatient(null);
        }
      } catch (error) {
        // ignore errors for auto-search
      } finally {
        setIsSearching(false);
      }
    };
    
    const timeoutId = setTimeout(searchPatient, 500);
    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  // Fetch Doctors when department changes (or all doctors if none selected)
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        // Assume getDoctors supports department filtering
        const res = await doctorService.getDoctors({ department, limit: 20 });
        setDoctors(res.data.doctors || []);
      } catch (error) {
        toast.error('Failed to load doctors');
      }
    };
    fetchDoctors();
    setDoctor(null); // reset selected doctor when changing dept
    setSelectedSlot(null);
    setSlots([]);
  }, [department]);

  // Fetch slots when doctor and date are selected
  useEffect(() => {
    if (doctor && date) {
      fetchSlots();
    } else {
      setSlots([]);
      setSelectedSlot(null);
    }
  }, [doctor, date]);

  const fetchSlots = async () => {
    try {
      setLoadingSlots(true);
      const res = await slotService.getAvailableSlots(doctor._id, date);
      setSlots(res.data?.slots || []);
    } catch (error) {
      toast.error('Failed to load slots');
      setSlots([]);
    } finally {
      setLoadingSlots(false);
    }
  };

  // Real-time updates for slot availability
  useSocket({
    onCreated: () => {
      if (doctor && date) fetchSlots();
    },
    onCancelled: () => {
      if (doctor && date) fetchSlots();
    }
  });

  const handleBookAppointment = async () => {
    if (!patient || !doctor || !date || !selectedSlot || !purpose) {
      toast.error('Please complete all required fields');
      return;
    }

    try {
      setIsBooking(true);
      await appointmentService.bookAppointment({
        patient: patient._id,
        doctor: doctor._id,
        department: doctor.department?._id || department,
        appointmentDate: date,
        appointmentTime: selectedSlot.startTime,
        slot: selectedSlot.slotIndex,
        purpose
      });
      toast.success('Appointment booked successfully!');
      navigate('/appointments');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to book appointment');
    } finally {
      setIsBooking(false);
    }
  };

  return (
    <div className="page-container pb-12" style={{ backgroundColor: '#f8fafc', minHeight: '100vh', padding: '24px' }}>
      
      {/* Header */}
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h1 className="page-title" style={{ fontSize: '28px', color: '#0f172a', fontWeight: '700' }}>Appointment Booking</h1>
          <div style={{ fontSize: '13px', color: '#64748b', fontWeight: '500' }}>Dashboard / Appointment Booking</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '32px', alignItems: 'start' }}>
        
        {/* Left Column: Steps */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Step 1: Patient Selection */}
          <div className="card" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <div style={{ backgroundColor: '#eff6ff', color: '#2563eb', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700' }}>1</div>
              <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#0f172a', margin: 0 }}>Patient Selection</h2>
            </div>
            
            <div style={{ position: 'relative', marginBottom: '20px' }}>
              <Search size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
              <input 
                type="text" 
                placeholder="Search by Patient Name, ID or Mobile..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ width: '100%', padding: '12px 16px 12px 48px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '15px', color: '#334155', backgroundColor: '#f8fafc' }}
              />
            </div>

            {patient ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', border: '1px solid #bfdbfe', backgroundColor: '#eff6ff', padding: '16px', borderRadius: '12px' }}>
                <img 
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(patient.firstName + ' ' + patient.lastName)}&background=ffffff&color=2563eb&size=64`} 
                  alt="Patient" 
                  style={{ width: '56px', height: '56px', borderRadius: '12px', border: '2px solid white' }} 
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '16px', fontWeight: '700', color: '#1e3a8a' }}>{patient.firstName} {patient.lastName}</div>
                  <div style={{ fontSize: '13px', color: '#3b82f6', fontWeight: '500' }}>ID: #{patient.patientId} • {patient.age} yrs • {patient.gender}</div>
                  <div style={{ fontSize: '13px', color: '#60a5fa', marginTop: '4px' }}>{patient.mobileNumber}</div>
                </div>
                <button 
                  onClick={() => { setPatient(null); setSearchQuery(''); }}
                  style={{ padding: '6px 12px', backgroundColor: 'white', color: '#ef4444', border: '1px solid #fecaca', borderRadius: '6px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}
                >
                  Change
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '32px 0', border: '1px dashed #cbd5e1', borderRadius: '12px', backgroundColor: '#f8fafc' }}>
                <User size={32} style={{ color: '#cbd5e1', marginBottom: '12px' }} />
                <div style={{ color: '#64748b', fontSize: '14px', marginBottom: '16px' }}>
                  {isSearching ? 'Searching...' : 'No patient selected'}
                </div>
                <button 
                  onClick={() => setShowPatientModal(true)}
                  style={{ padding: '8px 16px', backgroundColor: 'white', border: '1px solid #cbd5e1', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', color: '#475569', fontWeight: '600', cursor: 'pointer', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}
                >
                  <Plus size={16} /> Register New Patient
                </button>
              </div>
            )}
          </div>

          {/* Step 2: Doctor Selection */}
          <div className="card" style={{ padding: '24px', opacity: patient ? 1 : 0.5, pointerEvents: patient ? 'auto' : 'none' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ backgroundColor: '#eff6ff', color: '#2563eb', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700' }}>2</div>
                <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#0f172a', margin: 0 }}>Select Doctor</h2>
              </div>
              <select 
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                style={{ padding: '8px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '14px', backgroundColor: 'white' }}
              >
                <option value="">All Departments</option>
                <option value="Cardiology">Cardiology</option>
                <option value="Neurology">Neurology</option>
                <option value="Pediatrics">Pediatrics</option>
                <option value="Orthopedics">Orthopedics</option>
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
              {doctors.map(d => {
                const isSelected = doctor?._id === d._id;
                return (
                  <div 
                    key={d._id} 
                    onClick={() => { setDoctor(d); setSelectedSlot(null); setSlots([]); }}
                    style={{ 
                      padding: '16px', 
                      border: isSelected ? '2px solid #2563eb' : '1px solid #e2e8f0', 
                      borderRadius: '12px', 
                      backgroundColor: isSelected ? '#eff6ff' : 'white',
                      cursor: 'pointer',
                      display: 'flex',
                      gap: '16px',
                      alignItems: 'center',
                      transition: 'all 0.2s'
                    }}
                  >
                    <img 
                      src={`https://ui-avatars.com/api/?name=${encodeURIComponent(d.user?.fullName || 'Dr')}&background=f1f5f9&color=475569&size=56`} 
                      alt="Doctor" 
                      style={{ width: '56px', height: '56px', borderRadius: '50%' }} 
                    />
                    <div>
                      <div style={{ fontSize: '15px', fontWeight: '700', color: '#0f172a' }}>Dr. {d.user?.fullName}</div>
                      <div style={{ fontSize: '13px', color: '#64748b' }}>{d.specialization}</div>
                      <div style={{ fontSize: '12px', color: '#2563eb', fontWeight: '600', marginTop: '4px' }}>${d.consultationFee || 150} Fee</div>
                    </div>
                  </div>
                );
              })}
              {doctors.length === 0 && (
                <div style={{ gridColumn: '1 / -1', padding: '32px', textAlign: 'center', color: '#64748b' }}>
                  No doctors found in this department.
                </div>
              )}
            </div>
          </div>

          {/* Step 3: Date & Slots */}
          <div className="card" style={{ padding: '24px', opacity: doctor ? 1 : 0.5, pointerEvents: doctor ? 'auto' : 'none' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <div style={{ backgroundColor: '#eff6ff', color: '#2563eb', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700' }}>3</div>
              <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#0f172a', margin: 0 }}>Date & Time Slot</h2>
            </div>
            
            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '8px' }}>Select Date</label>
              <input 
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                style={{ padding: '12px 16px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '15px', width: '100%', maxWidth: '300px' }}
              />
            </div>

            {date && (
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '12px' }}>Available Slots</label>
                {loadingSlots ? (
                  <div style={{ padding: '32px 0', textAlign: 'center', color: '#64748b' }}>Loading slots...</div>
                ) : (
                  <SlotGrid 
                    slots={slots} 
                    selectedSlot={selectedSlot} 
                    onSelectSlot={setSelectedSlot} 
                    selectedDate={date}
                  />
                )}
              </div>
            )}
          </div>

        </div>

        {/* Right Column: Sticky Summary */}
        <div style={{ position: 'sticky', top: '24px' }}>
          
          <div className="card" style={{ padding: '0', overflow: 'hidden', border: '1px solid #bfdbfe' }}>
            <div style={{ backgroundColor: '#2563eb', padding: '20px', color: 'white' }}>
              <h3 style={{ margin: 0, fontSize: '18px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FileText size={20} /> Booking Summary
              </h3>
            </div>
            
            <div style={{ padding: '24px' }}>
              {/* Summary Items */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
                
                <div>
                  <div style={{ fontSize: '12px', color: '#64748b', fontWeight: '600', textTransform: 'uppercase', marginBottom: '4px' }}>Patient</div>
                  {patient ? (
                    <div style={{ fontSize: '15px', fontWeight: '600', color: '#0f172a' }}>{patient.firstName} {patient.lastName}</div>
                  ) : (
                    <div style={{ fontSize: '14px', color: '#94a3b8', fontStyle: 'italic' }}>Pending Selection</div>
                  )}
                </div>

                <div style={{ height: '1px', backgroundColor: '#f1f5f9' }}></div>

                <div>
                  <div style={{ fontSize: '12px', color: '#64748b', fontWeight: '600', textTransform: 'uppercase', marginBottom: '4px' }}>Doctor</div>
                  {doctor ? (
                    <div style={{ fontSize: '15px', fontWeight: '600', color: '#0f172a' }}>Dr. {doctor.user?.fullName} <span style={{ color: '#64748b', fontWeight: '400', fontSize: '13px' }}>({doctor.specialization})</span></div>
                  ) : (
                    <div style={{ fontSize: '14px', color: '#94a3b8', fontStyle: 'italic' }}>Pending Selection</div>
                  )}
                </div>

                <div style={{ height: '1px', backgroundColor: '#f1f5f9' }}></div>

                <div>
                  <div style={{ fontSize: '12px', color: '#64748b', fontWeight: '600', textTransform: 'uppercase', marginBottom: '4px' }}>Date & Time</div>
                  {(date && selectedSlot) ? (
                    <div style={{ fontSize: '15px', fontWeight: '600', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Calendar size={16} style={{ color: '#3b82f6' }} /> {format(new Date(date), 'MMM dd, yyyy')}
                      <span style={{ color: '#cbd5e1' }}>•</span>
                      <Clock size={16} style={{ color: '#3b82f6' }} /> {selectedSlot.startTime}
                    </div>
                  ) : (
                    <div style={{ fontSize: '14px', color: '#94a3b8', fontStyle: 'italic' }}>Pending Selection</div>
                  )}
                </div>
                
                <div style={{ height: '1px', backgroundColor: '#f1f5f9' }}></div>
                
                <div>
                  <div style={{ fontSize: '12px', color: '#64748b', fontWeight: '600', textTransform: 'uppercase', marginBottom: '8px' }}>Purpose of Visit</div>
                  <textarea 
                    placeholder="Enter reason for visit..."
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '14px', resize: 'none', minHeight: '80px', backgroundColor: '#f8fafc' }}
                    disabled={!selectedSlot}
                  ></textarea>
                </div>

              </div>

              <div style={{ backgroundColor: '#f8fafc', padding: '16px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', border: '1px solid #f1f5f9' }}>
                <span style={{ fontSize: '14px', fontWeight: '600', color: '#475569' }}>Total Fee</span>
                <span style={{ fontSize: '20px', fontWeight: '700', color: '#0f172a' }}>${doctor?.consultationFee || '0.00'}</span>
              </div>

              <Button 
                size="lg" 
                onClick={handleBookAppointment}
                isLoading={isBooking}
                disabled={!patient || !doctor || !date || !selectedSlot || !purpose}
                style={{ width: '100%', padding: '14px', fontSize: '16px' }}
              >
                Confirm Booking
              </Button>
            </div>
          </div>

        </div>
      </div>

      <PatientFormModal 
        isOpen={showPatientModal} 
        onClose={() => setShowPatientModal(false)}
        onSuccess={(newPatient) => {
          if (newPatient) {
            setPatient(newPatient);
            setSearchQuery(newPatient.firstName + ' ' + newPatient.lastName);
            toast.success("Patient registered and auto-selected for booking!");
          }
        }}
      />
    </div>
  );
};
