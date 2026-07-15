import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import appointmentService from '../../services/appointment.service';
import { useAuth } from '../../hooks/useAuth';
import { useSocket } from '../../hooks/useSocket';
import { AppointmentTable } from '../../components/appointments/AppointmentTable';
import { CancelAppointmentModal } from '../../components/appointments/CancelAppointmentModal';
import { Pagination } from '../../components/common/Pagination';
import { Loader } from '../../components/common/Loader';
import { Button } from '../../components/common/Button';
import { toast } from 'react-hot-toast';
import { CalendarPlus, Calendar, Clock, CheckCircle2, XCircle, Search, Filter, Download, Activity, CalendarDays, UserCheck } from 'lucide-react';

export const AppointmentList = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [meta, setMeta] = useState(null);
  
  // Filters & Pagination state
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  // Modals & Drawers
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [appointmentToCancel, setAppointmentToCancel] = useState(null);
  const [isCancelling, setIsCancelling] = useState(false);

  const canBook = ['ADMIN', 'SUPER_ADMIN', 'RECEPTIONIST'].includes(user?.role);

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearch(searchQuery), 500);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, statusFilter]);

  const fetchAppointments = useCallback(async () => {
    try {
      if (appointments.length === 0) setLoading(true);
      const params = {
        page,
        limit: 10,
        patientName: debouncedSearch,
      };
      if (statusFilter !== 'ALL') params.status = statusFilter;
      
      const res = await appointmentService.getAppointments(params);
      setAppointments(res.data.appointments);
      setMeta(res.meta);
    } catch (error) {
      toast.error('Failed to load appointments');
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch, statusFilter]);

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  // Real-time updates
  useSocket({
    onCreated: fetchAppointments,
    onUpdated: fetchAppointments,
    onCancelled: fetchAppointments,
    onArrived: fetchAppointments,
    onCompleted: fetchAppointments,
  });

  const handleMarkArrived = async (id) => {
    try {
      await appointmentService.markAsArrived(id);
      toast.success('Patient marked as arrived');
      fetchAppointments();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleCancelClick = (apt) => {
    setAppointmentToCancel(apt);
    setCancelModalOpen(true);
  };

  const confirmCancel = async (reason) => {
    if (!appointmentToCancel) return;
    try {
      setIsCancelling(true);
      await appointmentService.cancelAppointment(appointmentToCancel._id, reason);
      toast.success('Appointment cancelled successfully');
      setCancelModalOpen(false);
      fetchAppointments();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to cancel appointment');
    } finally {
      setIsCancelling(false);
      setAppointmentToCancel(null);
    }
  };

  // Compute stats on frontend since backend doesn't have a /stats route yet
  const stats = useMemo(() => {
    let scheduled = 0, arrived = 0, completed = 0, cancelled = 0;
    appointments.forEach(apt => {
      if(apt.status === 'SCHEDULED') scheduled++;
      if(apt.status === 'ARRIVED') arrived++;
      if(apt.status === 'COMPLETED') completed++;
      if(apt.status === 'CANCELLED') cancelled++;
    });
    return {
      total: meta?.total || 0,
      today: appointments.filter(a => new Date(a.appointmentDate).toDateString() === new Date().toDateString()).length,
      scheduled, arrived, completed, cancelled
    };
  }, [appointments, meta]);

  return (
    <div className="page-container pb-12" style={{ backgroundColor: '#f8fafc', minHeight: '100vh' }}>
      
      {/* Header */}
      <div style={{ padding: '24px 32px', backgroundColor: 'white', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="page-title" style={{ fontSize: '24px', color: '#0f172a', fontWeight: '700', margin: 0 }}>Appointment Management</h1>
          <div style={{ fontSize: '13px', color: '#64748b', fontWeight: '500', marginTop: '4px' }}>Dashboard &gt; Appointments</div>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <Button variant="outline" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Download size={16} /> Export
          </Button>
          {canBook && (
            <Button onClick={() => navigate('/appointments/book')} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CalendarPlus size={16} /> Book Appointment
            </Button>
          )}
        </div>
      </div>

      <div style={{ padding: '32px' }}>
        
        {/* Statistics Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '20px', marginBottom: '32px' }}>
          <StatCard title="Total Appointments" value={stats.total} icon={Activity} color="#3b82f6" bg="#eff6ff" />
          <StatCard title="Today's Bookings" value={stats.today} icon={CalendarDays} color="#8b5cf6" bg="#f5f3ff" />
          <StatCard title="Scheduled" value={stats.scheduled} icon={Clock} color="#0284c7" bg="#e0f2fe" />
          <StatCard title="Arrived" value={stats.arrived} icon={UserCheck} color="#ea580c" bg="#fff7ed" />
          <StatCard title="Completed" value={stats.completed} icon={CheckCircle2} color="#16a34a" bg="#f0fdf4" />
          <StatCard title="Cancelled" value={stats.cancelled} icon={XCircle} color="#dc2626" bg="#fef2f2" />
        </div>

        {/* Filter Panel & Table Card */}
        <div className="card" style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
          
          {/* Filters */}
          <div style={{ padding: '24px', borderBottom: '1px solid #e2e8f0', display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#f8fafc' }}>
            
            <div style={{ position: 'relative', width: '300px' }}>
              <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
              <input 
                type="text" 
                placeholder="Search by patient name..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ width: '100%', padding: '10px 10px 10px 40px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px', outline: 'none' }}
              />
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <select 
                value={statusFilter} 
                onChange={(e) => setStatusFilter(e.target.value)}
                style={{ padding: '10px 14px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px', outline: 'none', backgroundColor: 'white', minWidth: '150px' }}
              >
                <option value="ALL">All Statuses</option>
                <option value="SCHEDULED">Scheduled</option>
                <option value="ARRIVED">Arrived</option>
                <option value="COMPLETED">Completed</option>
                <option value="CANCELLED">Cancelled</option>
              </select>

              <Button variant="outline" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Filter size={16} /> More Filters
              </Button>
            </div>
          </div>

          {/* Table Content */}
          <div style={{ padding: '0' }}>
            {loading ? (
              <div style={{ padding: '48px', display: 'flex', justifyContent: 'center' }}><Loader /></div>
            ) : appointments.length === 0 ? (
              <div style={{ padding: '64px 24px', textAlign: 'center' }}>
                <div style={{ width: '80px', height: '80px', backgroundColor: '#f1f5f9', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', color: '#94a3b8' }}>
                  <Calendar size={40} />
                </div>
                <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', marginBottom: '8px' }}>No Appointments Found</h3>
                <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '24px' }}>There are currently no appointments matching your filters.</p>
                {canBook && (
                  <Button onClick={() => navigate('/appointments/book')}>Book New Appointment</Button>
                )}
              </div>
            ) : (
              <>
                <AppointmentTable 
                  appointments={appointments} 
                  onView={(apt) => navigate(`/appointments/${apt._id}`)} // Will wire to Drawer later
                  onEdit={(apt) => console.log('Edit', apt)} // Will wire to Modal later
                  onCancel={handleCancelClick}
                  onMarkArrived={handleMarkArrived}
                  onComplete={(apt) => navigate(`/appointments/${apt._id}?action=complete`)}
                  currentUserRole={user?.role}
                />
                
                {meta && meta.totalPages > 1 && (
                  <div style={{ padding: '20px 24px', borderTop: '1px solid #e2e8f0', backgroundColor: '#f8fafc' }}>
                    <Pagination currentPage={meta.page} totalPages={meta.totalPages} onPageChange={setPage} />
                  </div>
                )}
              </>
            )}
          </div>
        </div>

      </div>

      <CancelAppointmentModal 
        isOpen={cancelModalOpen}
        onClose={() => setCancelModalOpen(false)}
        onConfirm={confirmCancel}
        isCancelling={isCancelling}
      />
    </div>
  );
};

const StatCard = ({ title, value, icon: Icon, color, bg }) => (
  <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '16px' }}>
    <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: bg, color: color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Icon size={24} />
    </div>
    <div>
      <div style={{ fontSize: '13px', color: '#64748b', fontWeight: '500', marginBottom: '4px' }}>{title}</div>
      <div style={{ fontSize: '24px', color: '#0f172a', fontWeight: '700', lineHeight: '1' }}>{value}</div>
    </div>
  </div>
);
