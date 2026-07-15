import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import scheduleService from '../../services/schedule.service';
import { useAuth } from '../../hooks/useAuth';
import { ScheduleTable } from '../../components/schedules/ScheduleTable';
import { ToggleScheduleStatusModal } from '../../components/schedules/ToggleScheduleStatusModal';
import { ScheduleFormModal } from '../../components/schedules/ScheduleFormModal';
import { Pagination } from '../../components/common/Pagination';
import { Loader } from '../../components/common/Loader';
import { toast } from 'react-hot-toast';
import { Plus, Users, CalendarCheck, Clock, CalendarX, Search, SlidersHorizontal, RotateCw } from 'lucide-react';

export const ScheduleList = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [meta, setMeta] = useState(null);
  
  // Filters & Pagination state
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  // Status Modal State
  const [statusModalOpen, setStatusModalOpen] = useState(false);
  const [scheduleToToggle, setScheduleToToggle] = useState(null);
  const [isToggling, setIsToggling] = useState(false);

  // Form Modal State
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [scheduleToEdit, setScheduleToEdit] = useState(null);

  // Only Super Admin can create new schedules
  const canCreate = user?.role === 'SUPER_ADMIN';

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearch(search), 500);
    return () => clearTimeout(handler);
  }, [search]);

  // Reset page to 1 when search changes
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  const fetchSchedules = useCallback(async () => {
    try {
      setLoading(true);
      const res = await scheduleService.getSchedules({
        page,
        limit: 10,
        search: debouncedSearch
      });
      setSchedules(res.data.schedules);
      setMeta(res.meta);
    } catch (error) {
      toast.error('Failed to load schedules');
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch]);

  useEffect(() => {
    fetchSchedules();
  }, [fetchSchedules]);

  const handleToggleClick = (sched) => {
    setScheduleToToggle(sched);
    setStatusModalOpen(true);
  };

  const confirmToggleStatus = async () => {
    if (!scheduleToToggle) return;
    try {
      setIsToggling(true);
      const newStatus = scheduleToToggle.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
      await scheduleService.toggleScheduleStatus(scheduleToToggle._id, newStatus);
      toast.success(`Schedule successfully ${newStatus === 'ACTIVE' ? 'activated' : 'deactivated'}`);
      setStatusModalOpen(false);
      fetchSchedules(); // Refresh list
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update status');
    } finally {
      setIsToggling(false);
      setScheduleToToggle(null);
    }
  };

  const handleAddScheduleClick = () => {
    setScheduleToEdit(null);
    setFormModalOpen(true);
  };

  const handleEditScheduleClick = (sched) => {
    setScheduleToEdit(sched);
    setFormModalOpen(true);
  };

  return (
    <div className="page-container" style={{ position: 'relative', overflowX: 'hidden' }}>
      
      {/* Header section matching Figma */}
      <div className="page-header flex justify-between items-center mb-6">
        <div>
          <h1 className="page-title" style={{ fontSize: '24px', color: '#2563eb' }}>Doctor Schedules</h1>
          <div style={{ fontSize: '13px', color: '#64748b', fontWeight: '500' }}>Dashboard / Doctor Schedule</div>
        </div>
        {canCreate && (
          <button 
            onClick={handleAddScheduleClick}
            style={{ padding: '10px 20px', backgroundColor: '#0284c7', color: 'white', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}
          >
            <Plus size={18} /> Add Schedule
          </button>
        )}
      </div>

      {/* Top Statistic Cards */}
      <div className="top-stats-row">
        <div className="top-stat-card">
          <div className="top-stat-icon" style={{ backgroundColor: '#eff6ff', color: '#3b82f6' }}>
            <Users size={24} />
          </div>
          <div className="top-stat-info">
            <span className="top-stat-title">Total Doctors</span>
            <span className="top-stat-value">124</span>
          </div>
        </div>
        
        <div className="top-stat-card">
          <div className="top-stat-icon" style={{ backgroundColor: '#f0fdf4', color: '#22c55e' }}>
            <CalendarCheck size={24} />
          </div>
          <div className="top-stat-info">
            <span className="top-stat-title">Doctors Available Today</span>
            <span className="top-stat-value">86</span>
          </div>
        </div>
        
        <div className="top-stat-card">
          <div className="top-stat-icon" style={{ backgroundColor: '#eff6ff', color: '#3b82f6' }}>
            <Clock size={24} />
          </div>
          <div className="top-stat-info">
            <span className="top-stat-title">Active Schedules</span>
            <span className="top-stat-value">118</span>
          </div>
        </div>
        
        <div className="top-stat-card">
          <div className="top-stat-icon" style={{ backgroundColor: '#fef2f2', color: '#ef4444' }}>
            <CalendarX size={24} />
          </div>
          <div className="top-stat-info">
            <span className="top-stat-title">Inactive Schedules</span>
            <span className="top-stat-value">6</span>
          </div>
        </div>
      </div>

      <div className="card mb-6">
        <div className="card-body">
          {/* Advanced Filter Bar */}
          <div className="filter-bar" style={{ flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 300px' }}>
              <div style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', marginBottom: '8px' }}>Search Doctor</div>
              <div className="search-bar-wrapper">
                <Search size={16} className="search-icon" />
                <input 
                  type="text" 
                  className="search-input" 
                  placeholder="ID, Name..." 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
            
            <div style={{ minWidth: '150px' }}>
              <div style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', marginBottom: '8px' }}>Department</div>
              <select className="filter-bar-select" style={{ width: '100%' }}>
                <option>All Departments</option>
                <option>Cardiology</option>
                <option>Neurology</option>
                <option>Orthopedics</option>
                <option>Pediatrics</option>
                <option>General Practice</option>
              </select>
            </div>
            
            <div style={{ minWidth: '140px' }}>
              <div style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', marginBottom: '8px' }}>Working Day</div>
              <select className="filter-bar-select" style={{ width: '100%' }}>
                <option>Any Day</option>
                <option>Monday</option>
                <option>Tuesday</option>
                <option>Wednesday</option>
                <option>Thursday</option>
                <option>Friday</option>
                <option>Saturday</option>
                <option>Sunday</option>
              </select>
            </div>

            <div style={{ minWidth: '130px' }}>
              <div style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', marginBottom: '8px' }}>Status</div>
              <select className="filter-bar-select" style={{ width: '100%' }}>
                <option>All Status</option>
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px' }}>
              <div style={{ height: '100%', display: 'flex', alignItems: 'flex-end', paddingBottom: '2px' }}>
                <button className="filter-bar-btn">
                  <SlidersHorizontal size={16} /> More
                </button>
              </div>
              <div style={{ height: '100%', display: 'flex', alignItems: 'flex-end', paddingBottom: '2px' }}>
                <button className="filter-bar-btn" style={{ padding: '10px' }} onClick={fetchSchedules}>
                  <RotateCw size={16} />
                </button>
              </div>
            </div>
          </div>

          {loading ? (
            <div style={{ padding: '64px 0' }}>
              <Loader />
            </div>
          ) : (
            <>
              <ScheduleTable 
                schedules={schedules} 
                onEdit={handleEditScheduleClick}
                onView={(schedId) => navigate(`/schedules/${schedId}`)}
                onToggleStatus={handleToggleClick}
                currentUserRole={user?.role}
              />
              {meta && meta.totalPages >= 1 && (
                <div className="mt-6 border-t border-gray-100 pt-4 flex items-center justify-between">
                  <span className="text-sm text-muted">Showing page {meta.page} of {meta.totalPages}</span>
                  <Pagination 
                    currentPage={meta.page} 
                    totalPages={meta.totalPages} 
                    onPageChange={setPage} 
                  />
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <ToggleScheduleStatusModal 
        isOpen={statusModalOpen}
        onClose={() => setStatusModalOpen(false)}
        onConfirm={confirmToggleStatus}
        doctorName={scheduleToToggle?.doctor?.user?.fullName}
        currentStatus={scheduleToToggle?.status}
        isToggling={isToggling}
      />

      {/* Assuming ScheduleFormModal will be imported/added */}
      <ScheduleFormModal 
        isOpen={formModalOpen}
        onClose={() => setFormModalOpen(false)}
        schedule={scheduleToEdit}
        onSuccess={fetchSchedules}
      />
    </div>
  );
};
