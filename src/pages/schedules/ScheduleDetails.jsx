import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import scheduleService from '../../services/schedule.service';
import { Loader } from '../../components/common/Loader';
import { toast } from 'react-hot-toast';
import { ArrowLeft, Clock, CalendarDays, Users, Activity, Phone, Mail } from 'lucide-react';

const DAYS_OF_WEEK = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];

export const ScheduleDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isMySchedule = id === 'my-schedule' || window.location.pathname.includes('/my-schedule');
  const [schedule, setSchedule] = useState(null);
  const [isFetching, setIsFetching] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    const fetchSchedule = async () => {
      try {
        const data = isMySchedule 
          ? await scheduleService.getMySchedule() 
          : await scheduleService.getScheduleById(id);
        setSchedule(data);
      } catch (error) {
        if (isMySchedule && error.response?.status === 404) {
          setErrorMsg("You do not have an active schedule yet. Please contact an administrator to set up your schedule.");
        } else {
          toast.error('Failed to load schedule');
          if (!isMySchedule) {
            navigate('/schedules');
          }
        }
      } finally {
        setIsFetching(false);
      }
    };
    fetchSchedule();
  }, [id, navigate]);

  if (isFetching) return <Loader fullScreen />;
  if (errorMsg) {
    return (
      <div className="page-container flex justify-center items-center h-full pt-20">
        <div className="card text-center p-8 max-w-md w-full">
          <Clock size={48} className="mx-auto text-slate-300 mb-4" />
          <h2 className="text-xl font-bold text-slate-800 mb-2">No Schedule Found</h2>
          <p className="text-slate-500">{errorMsg}</p>
        </div>
      </div>
    );
  }
  if (!schedule) return null;

  const doc = schedule.doctor?.user || {};
  const docName = doc.fullName || 'Unknown';
  const dept = schedule.doctor?.department?.name || 'N/A';
  const spec = schedule.doctor?.specialization || 'N/A';
  
  const formatTime = (timeStr) => {
    if (!timeStr) return 'N/A';
    const [h, m] = timeStr.split(':');
    if (!h || !m) return timeStr;
    const date = new Date();
    date.setHours(parseInt(h, 10));
    date.setMinutes(parseInt(m, 10));
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  };

  return (
    <div className="page-container pb-12">
      <div className="mb-6 flex justify-between items-center">
        <button 
          onClick={() => navigate('/schedules')}
          style={{ padding: '8px 16px', backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', color: '#475569', fontWeight: '600', cursor: 'pointer', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}
        >
          <ArrowLeft size={16} /> Back to Schedules
        </button>
      </div>

      {/* Doctor Information Card */}
      <div className="card mb-6" style={{ overflow: 'hidden' }}>
        <div style={{ height: '100px', backgroundColor: '#eff6ff' }}></div>
        <div className="card-body" style={{ padding: '0 32px 32px 32px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginTop: '-40px' }}>
            <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-end' }}>
              <img 
                src={`https://ui-avatars.com/api/?name=${encodeURIComponent(docName)}&background=ffffff&color=2563eb&size=100`} 
                alt="Doctor Profile" 
                style={{ 
                  width: '100px', 
                  height: '100px', 
                  borderRadius: '12px', 
                  border: '4px solid white', 
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                  backgroundColor: 'white'
                }} 
              />
              <div style={{ paddingBottom: '4px' }}>
                <h1 style={{ fontSize: '24px', fontWeight: '700', color: '#0f172a', margin: '0 0 4px 0' }}>
                  Dr. {docName}
                </h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#64748b', fontSize: '14px', fontWeight: '500' }}>
                  <span style={{ color: '#2563eb', fontWeight: '600' }}>{dept}</span>
                  <span style={{ color: '#cbd5e1' }}>•</span>
                  <span>{spec}</span>
                  <span style={{ color: '#cbd5e1' }}>•</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: schedule.status === 'ACTIVE' ? '#22c55e' : '#ef4444' }}></div>
                    <span style={{ color: schedule.status === 'ACTIVE' ? '#22c55e' : '#ef4444' }}>
                      {schedule.status === 'ACTIVE' ? 'Active Schedule' : 'Inactive Schedule'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Schedule Configuration Overview */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '24px' }}>
        <div className="card">
          <div className="card-body" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ backgroundColor: '#eff6ff', padding: '12px', borderRadius: '8px', color: '#3b82f6' }}>
              <CalendarDays size={24} />
            </div>
            <div>
              <div style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', textTransform: 'uppercase' }}>Working Days</div>
              <div style={{ fontSize: '20px', fontWeight: '700', color: '#0f172a' }}>{schedule.workingDays?.length || 0} Days/Week</div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-body" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ backgroundColor: '#f0fdf4', padding: '12px', borderRadius: '8px', color: '#22c55e' }}>
              <Clock size={24} />
            </div>
            <div>
              <div style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', textTransform: 'uppercase' }}>Slot Duration</div>
              <div style={{ fontSize: '20px', fontWeight: '700', color: '#0f172a' }}>{schedule.slotDuration} Minutes</div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-body" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ backgroundColor: '#fffbeb', padding: '12px', borderRadius: '8px', color: '#f59e0b' }}>
              <Users size={24} />
            </div>
            <div>
              <div style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', textTransform: 'uppercase' }}>Max Patients</div>
              <div style={{ fontSize: '20px', fontWeight: '700', color: '#0f172a' }}>{schedule.maxPatientsPerDay} / Day</div>
            </div>
          </div>
        </div>
      </div>

      {/* Weekly Calendar */}
      <div className="card">
        <div className="card-header" style={{ padding: '24px', borderBottom: '1px solid #f1f5f9' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', margin: 0 }}>Weekly Calendar</h2>
        </div>
        <div className="card-body" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {DAYS_OF_WEEK.map((day) => {
              const isWorkingDay = schedule.workingDays?.includes(day);
              
              return (
                <div key={day} style={{ display: 'flex', border: '1px solid', borderColor: isWorkingDay ? '#e2e8f0' : '#f1f5f9', borderRadius: '8px', overflow: 'hidden', backgroundColor: isWorkingDay ? 'white' : '#f8fafc', opacity: isWorkingDay ? 1 : 0.6 }}>
                  {/* Day Column */}
                  <div style={{ width: '120px', backgroundColor: isWorkingDay ? '#f8fafc' : '#f1f5f9', padding: '20px 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRight: '1px solid', borderColor: isWorkingDay ? '#e2e8f0' : '#f1f5f9' }}>
                    <span style={{ fontSize: '14px', fontWeight: '700', color: isWorkingDay ? '#0f172a' : '#94a3b8' }}>{day}</span>
                  </div>
                  
                  {/* Schedule Column */}
                  <div style={{ flex: 1, padding: '16px 24px', display: 'flex', alignItems: 'center' }}>
                    {isWorkingDay ? (
                      <div style={{ display: 'flex', width: '100%', gap: '12px' }}>
                        {/* Morning */}
                        {schedule.morningSession?.startTime && (
                          <div style={{ flex: 1, backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '6px', padding: '12px' }}>
                            <div style={{ fontSize: '12px', fontWeight: '600', color: '#1d4ed8', marginBottom: '4px' }}>Morning Session</div>
                            <div style={{ fontSize: '14px', fontWeight: '500', color: '#1e40af' }}>
                              {formatTime(schedule.morningSession.startTime)} - {formatTime(schedule.morningSession.endTime)}
                            </div>
                          </div>
                        )}
                        
                        {/* Break */}
                        {schedule.breakTiming?.startTime && (
                          <div style={{ flex: '0 0 auto', backgroundColor: '#fef2f2', border: '1px dashed #fecaca', borderRadius: '6px', padding: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                            <div style={{ fontSize: '11px', fontWeight: '600', color: '#b91c1c', marginBottom: '4px', textTransform: 'uppercase' }}>Break</div>
                            <div style={{ fontSize: '13px', fontWeight: '500', color: '#991b1b' }}>
                              {formatTime(schedule.breakTiming.startTime)} - {formatTime(schedule.breakTiming.endTime)}
                            </div>
                          </div>
                        )}

                        {/* Evening */}
                        {schedule.eveningSession?.startTime && (
                          <div style={{ flex: 1, backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '6px', padding: '12px' }}>
                            <div style={{ fontSize: '12px', fontWeight: '600', color: '#1d4ed8', marginBottom: '4px' }}>Evening Session</div>
                            <div style={{ fontSize: '14px', fontWeight: '500', color: '#1e40af' }}>
                              {formatTime(schedule.eveningSession.startTime)} - {formatTime(schedule.eveningSession.endTime)}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div style={{ color: '#94a3b8', fontSize: '14px', fontWeight: '500', width: '100%', textAlign: 'center' }}>
                        Not Scheduled / Off Day
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
