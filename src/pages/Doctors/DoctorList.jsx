import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import doctorService from '../../services/doctor.service';
import { useAuth } from '../../hooks/useAuth';
import { DoctorTable } from '../../components/doctors/DoctorTable';
import { ToggleDoctorStatusModal } from '../../components/doctors/ToggleDoctorStatusModal';
import { DoctorDetailsPanel } from '../../components/doctors/DoctorDetailsPanel';
import { Pagination } from '../../components/common/Pagination';
import { Loader } from '../../components/common/Loader';
import { toast } from 'react-hot-toast';
import { Plus, Users, CheckCircle, CalendarCheck, Building2, Search, SlidersHorizontal, RotateCw } from 'lucide-react';

export const DoctorList = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [meta, setMeta] = useState(null);
  
  // Filters & Pagination state
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  // Status Modal State
  const [statusModalOpen, setStatusModalOpen] = useState(false);
  const [doctorToToggle, setDoctorToToggle] = useState(null);
  const [isToggling, setIsToggling] = useState(false);

  // Details Panel State
  const [detailsPanelOpen, setDetailsPanelOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearch(search), 500);
    return () => clearTimeout(handler);
  }, [search]);

  // Reset page to 1 when search changes
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  const fetchDoctors = useCallback(async () => {
    try {
      setLoading(true);
      const res = await doctorService.getDoctors({
        page,
        limit: 10,
        search: debouncedSearch
      });
      setDoctors(res.data.doctors);
      setMeta(res.meta);
    } catch (error) {
      toast.error('Failed to load doctors');
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch]);

  useEffect(() => {
    fetchDoctors();
  }, [fetchDoctors]);

  const handleToggleClick = (doc) => {
    setDoctorToToggle(doc);
    setStatusModalOpen(true);
  };

  const confirmToggleStatus = async () => {
    if (!doctorToToggle) return;
    try {
      setIsToggling(true);
      const newStatus = doctorToToggle.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
      await doctorService.toggleDoctorStatus(doctorToToggle._id, newStatus);
      toast.success(`Doctor successfully ${newStatus === 'ACTIVE' ? 'activated' : 'deactivated'}`);
      setStatusModalOpen(false);
      fetchDoctors(); // Refresh list
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update status');
    } finally {
      setIsToggling(false);
      setDoctorToToggle(null);
    }
  };

  const handleViewDoctor = (doc) => {
    setSelectedDoctor(doc);
    setDetailsPanelOpen(true);
  };

  const isAdmin = user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN';

  return (
    <div className="page-container" style={{ position: 'relative', overflowX: 'hidden' }}>
      
      {/* Header section matching Figma */}
      <div className="page-header flex justify-between items-center mb-6">
        <h1 className="page-title" style={{ fontSize: '24px', color: '#2563eb' }}>Doctor Management</h1>
        {isAdmin && (
          <button 
            onClick={() => navigate('/doctors/create')}
            style={{ padding: '10px 20px', backgroundColor: '#0284c7', color: 'white', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}
          >
            <Plus size={18} /> Add Doctor
          </button>
        )}
      </div>



      <div className="card mb-6">
        <div className="card-body">
          {/* New Filter Bar */}
          <div className="filter-bar">
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', marginBottom: '8px' }}>Search Doctors</div>
              <div className="search-bar-wrapper">
                <Search size={16} className="search-icon" />
                <input 
                  type="text" 
                  className="search-input" 
                  placeholder="Dr. Name or ID..." 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
            
            <div style={{ minWidth: '180px' }}>
              <div style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', marginBottom: '8px' }}>Department</div>
              <select className="filter-bar-select" style={{ width: '100%' }}>
                <option>All Departments</option>
                <option>Cardiology</option>
                <option>Pediatrics</option>
                <option>Neurology</option>
              </select>
            </div>
            
            <div style={{ minWidth: '150px' }}>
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
                  <SlidersHorizontal size={16} /> Filters
                </button>
              </div>
              <div style={{ height: '100%', display: 'flex', alignItems: 'flex-end', paddingBottom: '2px' }}>
                <button className="filter-bar-btn" style={{ padding: '10px' }} onClick={fetchDoctors}>
                  <RotateCw size={16} />
                </button>
              </div>
            </div>
          </div>

          {loading ? (
            <Loader />
          ) : (
            <>
              <DoctorTable 
                doctors={doctors} 
                onEdit={(doc) => navigate(`/doctors/edit/${doc._id}`)}
                onView={handleViewDoctor}
                onToggleStatus={handleToggleClick}
                currentUserRole={user?.role}
              />
              {meta && meta.totalPages >= 1 && (
                <div className="mt-6 border-t border-gray-100 pt-4 flex items-center justify-between">
                  <span className="text-sm text-muted">Showing page {meta.page} of {meta.totalPages} (Total: {meta.total})</span>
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

      <ToggleDoctorStatusModal 
        isOpen={statusModalOpen}
        onClose={() => setStatusModalOpen(false)}
        onConfirm={confirmToggleStatus}
        doctorName={doctorToToggle?.user?.fullName}
        currentStatus={doctorToToggle?.status}
        isToggling={isToggling}
      />
      
      {/* Slide-out Doctor Details Panel */}
      <DoctorDetailsPanel 
        isOpen={detailsPanelOpen}
        onClose={() => setDetailsPanelOpen(false)}
        doctor={selectedDoctor}
      />
    </div>
  );
};
