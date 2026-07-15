import React, { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import dashboardService from '../services/dashboard.service';
import { useSocket } from '../hooks/useSocket';
import { StatisticCard } from '../components/dashboard/StatisticCard';
import { DashboardChart } from '../components/dashboard/DashboardChart';
import { UpcomingAppointments } from '../components/dashboard/UpcomingAppointments';
import { RecentPatients } from '../components/dashboard/RecentPatients';
import { Loader } from '../components/common/Loader';
import { toast } from 'react-hot-toast';
import { Users, Stethoscope, CalendarCheck, CalendarX, Building2, UserPlus, Clock, Headphones } from 'lucide-react';

import { useNavigate } from 'react-router-dom';

const AdminDashboard = ({ data, navigate }) => (
  <div className="dashboard-content" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
      <StatisticCard title="Total Doctors" value={data.totalDoctors || 0} icon={Stethoscope} trend="Active staff" colorClass="text-primary-blue" bgClass="bg-blue-50" />
      <StatisticCard title="Total Patients" value={data.totalPatients || 0} icon={Users} trend="Registered" colorClass="text-primary-blue" bgClass="bg-blue-50" />
      <StatisticCard title="Today's Appointments" value={data.todayAppointments || 0} icon={CalendarCheck} trend="Active Session" colorClass="text-warning-orange" bgClass="bg-orange-50" />
      <StatisticCard title="Total Departments" value={data.totalDepartments || 0} icon={Building2} trend="Active facilities" colorClass="text-success-green" bgClass="bg-green-50" />
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
      <DashboardChart 
        title="Weekly Appointment Trends" 
        data={data.weeklyTrends || []} 
      />
      
      {/* Dynamic Department Distribution Chart */}
      <div className="card dashboard-stat-card" style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: '15px', fontWeight: 'bold', marginBottom: '16px' }}>Department Distribution</div>
        
        {(!data.departmentDistribution || data.departmentDistribution.length === 0) ? (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>No departments found</div>
        ) : (
          <>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
              <div style={{ width: '140px', height: '140px', borderRadius: '50%', border: '16px solid #e0f2fe', borderTopColor: '#2563eb', borderRightColor: '#2563eb' }}></div>
              <div style={{ position: 'absolute', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span style={{ fontSize: '24px', fontWeight: 'bold' }}>{data.totalDepartments}</span>
                <span style={{ fontSize: '12px', color: '#64748b' }}>Depts</span>
              </div>
            </div>
            <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px' }}>
              {data.departmentDistribution.map((dept, index) => {
                const colors = ['#2563eb', '#64748b', '#f97316', '#10b981'];
                return (
                  <div key={index} style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ display: 'flex', alignItems: 'center' }}><span style={{ width: '8px', height: '8px', backgroundColor: colors[index % colors.length], borderRadius: '50%', marginRight: '8px' }}></span>{dept.name}</span>
                    <span style={{ fontWeight: 'bold' }}>{dept.percentage}%</span>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
      <UpcomingAppointments appointments={data.upcomingAppointments} />
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div className="card dashboard-stat-card">
          <div style={{ fontSize: '15px', fontWeight: 'bold', marginBottom: '16px' }}>Quick Actions</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button onClick={() => navigate('/appointments/book')} style={{ width: '100%', padding: '12px', backgroundColor: '#2563eb', color: 'white', borderRadius: '8px', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontWeight: 'bold', cursor: 'pointer' }}>
              <CalendarCheck size={18} /> Book Appointment
            </button>
            <button onClick={() => navigate('/patients/create')} style={{ width: '100%', padding: '12px', backgroundColor: 'white', color: '#1e293b', border: '1px solid #e2e8f0', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontWeight: 'bold', cursor: 'pointer' }}>
              <UserPlus size={18} /> Register Patient
            </button>
            <button onClick={() => navigate('/doctors/create')} style={{ width: '100%', padding: '12px', backgroundColor: 'white', color: '#1e293b', border: '1px solid #e2e8f0', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontWeight: 'bold', cursor: 'pointer' }}>
              <Stethoscope size={18} /> Add Doctor
            </button>
            <button onClick={() => navigate('/receptionists')} style={{ width: '100%', padding: '12px', backgroundColor: 'white', color: '#1e293b', border: '1px solid #e2e8f0', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontWeight: 'bold', cursor: 'pointer' }}>
              <Headphones size={18} /> Add Receptionist
            </button>
          </div>
        </div>

        <div className="card dashboard-stat-card">
          <div style={{ fontSize: '15px', fontWeight: 'bold', marginBottom: '16px' }}>Clinical Logs</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', position: 'relative' }}>
            <div style={{ position: 'absolute', left: '7px', top: '24px', bottom: '0', width: '2px', backgroundColor: '#f1f5f9' }}></div>
            
            {(!data.recentLogs || data.recentLogs.length === 0) ? (
              <div style={{ paddingLeft: '24px', fontSize: '13px', color: '#64748b' }}>No recent activities found</div>
            ) : (
              data.recentLogs.map((log, index) => {
                const colors = ['#2563eb', '#64748b', '#f97316'];
                const timeStr = new Date(log.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                return (
                  <div key={log._id} style={{ display: 'flex', gap: '12px', position: 'relative' }}>
                    <div style={{ width: '16px', height: '16px', backgroundColor: colors[index % colors.length], borderRadius: '50%', zIndex: 1, marginTop: '2px' }}></div>
                    <div>
                      <div style={{ fontSize: '12px', color: '#64748b', fontWeight: 'bold' }}>{timeStr}</div>
                      <div style={{ fontSize: '13px', color: '#1e293b', fontWeight: '600' }}>{log.action} {log.entity}</div>
                      <div style={{ fontSize: '12px', color: '#64748b' }}>{log.userName} ({log.userRole})</div>
                    </div>
                  </div>
                )
              })
            )}

            <div style={{ marginTop: '8px' }}>
              <a href="#" style={{ color: '#2563eb', fontSize: '13px', fontWeight: 'bold', textDecoration: 'none' }}>View Audit History</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const ReceptionistDashboard = ({ data }) => (
  <div className="dashboard-content">
    <div className="dashboard-grid">
      <StatisticCard title="Today's Appts" value={data.todayAppointments} icon={CalendarCheck} />
      <StatisticCard title="Arrived Patients" value={data.arrivedPatients} icon={Users} colorClass="text-success-green" bgClass="bg-green-50" />
      <StatisticCard title="Scheduled" value={data.scheduledPatients} icon={Clock} colorClass="text-warning-orange" bgClass="bg-orange-50" />
      <StatisticCard title="Cancelled" value={data.cancelledAppointments} icon={CalendarX} colorClass="text-danger-red" bgClass="bg-red-50" />
      <StatisticCard title="Available Doctors" value={data.availableDoctorsToday} icon={Stethoscope} />
    </div>

    <div className="dashboard-grid-2">
      <UpcomingAppointments appointments={data.upcomingAppointments} />
      <RecentPatients patients={data.recentPatients} />
    </div>
  </div>
);

const DoctorDashboard = ({ data }) => (
  <div className="dashboard-content" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
      <StatisticCard title="Today's Appointments" value={data.todayAppointments} icon={CalendarCheck} trend="Active Schedule" colorClass="text-primary-blue" bgClass="bg-blue-50" />
      <StatisticCard title="Pending Consultations" value={data.pendingAppointments} icon={Clock} trend="Waiting in queue" colorClass="text-warning-orange" bgClass="bg-orange-50" />
      <StatisticCard title="Completed Consultations" value={data.completedAppointments} icon={CalendarCheck} trend="Finished today" colorClass="text-success-green" bgClass="bg-green-50" />
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
      <div className="card dashboard-table-card" style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#f8fafc', borderRadius: '12px 12px 0 0' }}>
          <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 'bold', color: '#0f172a' }}>My Patients Today</h3>
        </div>
        <div className="table-responsive">
          <table className="data-table" style={{ width: '100%' }}>
            <thead>
              <tr>
                <th>Patient Name</th>
                <th>Age / Gender</th>
                <th>Current Status</th>
              </tr>
            </thead>
            <tbody>
              {(!data.todayPatientList || data.todayPatientList.length === 0) ? (
                <tr>
                  <td colSpan="3" style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                      <CalendarCheck size={32} style={{ opacity: 0.5 }} />
                      <span>No appointments scheduled for today</span>
                    </div>
                  </td>
                </tr>
              ) : (
                data.todayPatientList.map(apt => (
                  <tr key={apt._id}>
                    <td className="font-medium" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#e0f2fe', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0284c7', fontWeight: 'bold', fontSize: '13px' }}>
                        {apt.patient?.firstName?.charAt(0)}{apt.patient?.lastName?.charAt(0)}
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ color: '#0f172a', fontWeight: '600' }}>{apt.patient?.firstName} {apt.patient?.lastName}</span>
                        <span style={{ fontSize: '12px', color: '#64748b' }}>ID: {apt.patient?.patientId}</span>
                      </div>
                    </td>
                    <td>
                      <div style={{ color: '#334155' }}>{apt.patient?.age} yrs</div>
                      <div style={{ fontSize: '12px', color: '#64748b' }}>{apt.patient?.gender}</div>
                    </td>
                    <td>
                      <span className={`status-badge status-${apt.status?.toLowerCase()}`}>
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
      <UpcomingAppointments appointments={data.upcomingAppointments} />
    </div>
  </div>
);

export const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchDashboard = async () => {
    try {
      if (!data) setLoading(true);
      if (user.role === 'ADMIN') {
        const res = await dashboardService.getAdminDashboard();
        setData(res);
      } else if (user.role === 'RECEPTIONIST') {
        const res = await dashboardService.getReceptionistDashboard();
        setData(res);
      } else if (user.role === 'DOCTOR') {
        const res = await dashboardService.getDoctorDashboard();
        setData(res);
      }
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchDashboard();
    }
  }, [user]);

  // Listen to socket events and refresh dashboard data silently
  useSocket({
    onCreated: fetchDashboard,
    onUpdated: fetchDashboard,
    onCancelled: fetchDashboard,
    onArrived: fetchDashboard,
    onCompleted: fetchDashboard,
  });

  if (loading || !data) return <Loader fullScreen />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ flex: 1 }}>
        {user.role === 'ADMIN' && <AdminDashboard data={data} navigate={navigate} />}
        {user.role === 'RECEPTIONIST' && <ReceptionistDashboard data={data} />}
        {user.role === 'DOCTOR' && <DoctorDashboard data={data} />}
      </div>
      
      {/* Footer matching screenshot */}
      <div style={{ marginTop: '32px', paddingTop: '16px', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', color: '#94a3b8', fontWeight: '500' }}>
        <div>&copy; 2024 MediSync Systems. All rights reserved.</div>
        <div style={{ display: 'flex', gap: '16px' }}>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy Policy</a>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Terms of Service</a>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Security Disclosure</a>
        </div>
      </div>
    </div>
  );
};
