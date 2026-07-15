import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import appointmentService from '../../services/appointment.service';
import { Loader } from '../../components/common/Loader';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { toast } from 'react-hot-toast';
import { ArrowLeft, FileText } from 'lucide-react';
import { AppointmentStatusBadge } from '../../components/appointments/AppointmentTable';
import { useAuth } from '../../hooks/useAuth';

export const AppointmentDetails = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const isCompleting = searchParams.get('action') === 'complete';
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [appointment, setAppointment] = useState(null);
  const [isFetching, setIsFetching] = useState(true);
  const [consultationNotes, setConsultationNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchApt = async () => {
      try {
        const data = await appointmentService.getAppointmentById(id);
        setAppointment(data);
        if (data.consultationNotes) {
          setConsultationNotes(data.consultationNotes);
        }
      } catch (error) {
        toast.error('Failed to load appointment details');
        navigate('/appointments');
      } finally {
        setIsFetching(false);
      }
    };
    fetchApt();
  }, [id, navigate]);

  const handleComplete = async () => {
    if (!consultationNotes.trim()) {
      toast.error('Consultation notes are required to complete the appointment');
      return;
    }
    
    try {
      setIsSubmitting(true);
      await appointmentService.completeAppointment(id, consultationNotes);
      toast.success('Appointment marked as completed');
      navigate('/appointments');
    } catch (error) {
      toast.error('Failed to complete appointment');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isFetching) return <Loader fullScreen />;
  if (!appointment) return null;

  const isDoctor = user?.role === 'DOCTOR';

  return (
    <div className="max-w-5xl mx-auto pb-12">
      <div className="mb-6 flex items-center">
        <Button variant="outline" size="sm" onClick={() => navigate('/appointments')} className="mr-4">
          <ArrowLeft size={16} />
        </Button>
        <div>
          <h1 className="page-title mb-0">Appointment Details</h1>
          <p className="text-muted">Apt. No: {appointment.appointmentNumber}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column: Info */}
        <div className="md:col-span-2 space-y-6">
          <Card>
            <div className="p-6">
              <div className="flex justify-between items-center border-b pb-4 mb-4">
                <h2 className="text-lg font-bold">General Information</h2>
                <AppointmentStatusBadge status={appointment.status} />
              </div>
              
              <div className="grid grid-cols-2 gap-y-4">
                <div>
                  <p className="text-sm text-gray-500">Date & Time</p>
                  <p className="font-semibold text-gray-900">
                    {new Date(appointment.appointmentDate).toLocaleDateString()} at {appointment.startTime}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Department</p>
                  <p className="font-semibold text-gray-900">{appointment.department?.name}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm text-gray-500">Purpose of Visit</p>
                  <p className="font-semibold text-gray-900 bg-gray-50 p-3 rounded mt-1 border">
                    {appointment.purpose}
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <div className="p-6">
              <h2 className="text-lg font-bold border-b pb-4 mb-4 flex items-center">
                <FileText className="w-5 h-5 mr-2 text-primary-blue" />
                Consultation Notes
              </h2>
              
              {/* If doctor is completing it, or modifying notes, show textarea */}
              {(isCompleting && appointment.status === 'ARRIVED') || (isDoctor && appointment.status === 'COMPLETED') ? (
                <div>
                  <textarea
                    className="w-full min-h-[200px] p-4 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-blue bg-blue-50/30"
                    placeholder="Enter detailed consultation notes, diagnosis, and prescriptions here..."
                    value={consultationNotes}
                    onChange={(e) => setConsultationNotes(e.target.value)}
                  ></textarea>
                  
                  {appointment.status === 'ARRIVED' && (
                    <div className="flex justify-end mt-4">
                      <Button size="lg" onClick={handleComplete} isLoading={isSubmitting}>
                        Sign & Complete Appointment
                      </Button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="bg-gray-50 p-4 rounded-lg border min-h-[100px] whitespace-pre-wrap text-gray-700">
                  {appointment.consultationNotes || 'No consultation notes available yet.'}
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Right Column: Profiles */}
        <div className="space-y-6">
          <Card>
            <div className="p-6">
              <h3 className="font-bold text-gray-900 border-b pb-3 mb-3">Patient Profile</h3>
              <p className="text-lg font-semibold text-primary-blue">
                {appointment.patient?.firstName} {appointment.patient?.lastName}
              </p>
              <p className="text-sm text-gray-600 mb-4">{appointment.patient?.mobileNumber}</p>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Gender</span>
                  <span className="font-medium">{appointment.patient?.gender}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Blood Group</span>
                  <span className="font-medium">{appointment.patient?.bloodGroup}</span>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <div className="p-6">
              <h3 className="font-bold text-gray-900 border-b pb-3 mb-3">Assigned Doctor</h3>
              <p className="text-lg font-semibold text-gray-900">
                Dr. {appointment.doctor?.user?.fullName}
              </p>
              <p className="text-sm text-gray-600">
                {appointment.doctor?.specialization}
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
