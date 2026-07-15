import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import patientService from '../../services/patient.service';
import { useAuth } from '../../hooks/useAuth';
import { PatientTable } from '../../components/patients/PatientTable';
import { TogglePatientStatusModal } from '../../components/patients/TogglePatientStatusModal';
import { PatientFormModal } from '../../components/patients/PatientFormModal';
import { Pagination } from '../../components/common/Pagination';
import { Loader } from '../../components/common/Loader';
import { toast } from 'react-hot-toast';
import { Plus, Users, UserPlus, HeartPulse, CalendarCheck, Search, SlidersHorizontal, RotateCw } from 'lucide-react';

export const PatientList = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [meta, setMeta] = useState(null);
  
  // Filters & Pagination state
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  // Status Modal State
  const [statusModalOpen, setStatusModalOpen] = useState(false);
  const [patientToToggle, setPatientToToggle] = useState(null);
  const [isToggling, setIsToggling] = useState(false);

  // Form Modal State (Add/Edit)
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [patientToEdit, setPatientToEdit] = useState(null);

  // Both Admin and Receptionist can create new patients
  const canCreate = ['ADMIN', 'SUPER_ADMIN', 'RECEPTIONIST'].includes(user?.role);

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearch(search), 500);
    return () => clearTimeout(handler);
  }, [search]);

  // Reset page to 1 when search changes
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  const fetchPatients = useCallback(async () => {
    try {
      setLoading(true);
      const res = await patientService.getPatients({
        page,
        limit: 10,
        search: debouncedSearch
      });
      setPatients(res.data.patients);
      setMeta(res.meta);
    } catch (error) {
      toast.error('Failed to load patients');
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch]);

  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);

  const handleToggleClick = (pat) => {
    setPatientToToggle(pat);
    setStatusModalOpen(true);
  };

  const confirmToggleStatus = async () => {
    if (!patientToToggle) return;
    try {
      setIsToggling(true);
      const newStatus = patientToToggle.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
      await patientService.togglePatientStatus(patientToToggle._id, newStatus);
      toast.success(`Patient file successfully ${newStatus === 'ACTIVE' ? 'activated' : 'deactivated'}`);
      setStatusModalOpen(false);
      fetchPatients(); // Refresh list
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update status');
    } finally {
      setIsToggling(false);
      setPatientToToggle(null);
    }
  };

  const handleAddPatientClick = () => {
    setPatientToEdit(null);
    setFormModalOpen(true);
  };

  const handleEditPatientClick = (pat) => {
    setPatientToEdit(pat);
    setFormModalOpen(true);
  };

  return (
    <div className="page-container" style={{ position: 'relative', overflowX: 'hidden' }}>
      
      {/* Header section matching Figma */}
      <div className="page-header flex justify-between items-center mb-6">
        <div>
          <h1 className="page-title" style={{ fontSize: '24px', color: '#2563eb' }}>Patients</h1>
          <div style={{ fontSize: '13px', color: '#64748b', fontWeight: '500' }}>Dashboard / Patients</div>
        </div>
        {canCreate && (
          <button 
            onClick={handleAddPatientClick}
            style={{ padding: '10px 20px', backgroundColor: '#0284c7', color: 'white', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}
          >
            <Plus size={18} /> Add Patient
          </button>
        )}
      </div>



      <div className="card mb-6">
        <div className="card-body">
          {/* Advanced Filter Bar */}
          <div className="filter-bar" style={{ flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 300px' }}>
              <div style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', marginBottom: '8px' }}>Search Patients</div>
              <div className="search-bar-wrapper">
                <Search size={16} className="search-icon" />
                <input 
                  type="text" 
                  className="search-input" 
                  placeholder="ID, Name, Mobile, or Email..." 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
            
            <div style={{ minWidth: '150px' }}>
              <div style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', marginBottom: '8px' }}>Status</div>
              <select className="filter-bar-select" style={{ width: '100%' }}>
                <option>All Status</option>
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>

            <div style={{ minWidth: '140px' }}>
              <div style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', marginBottom: '8px' }}>Blood Group</div>
              <select className="filter-bar-select" style={{ width: '100%' }}>
                <option>All Groups</option>
                <option>A+</option>
                <option>A-</option>
                <option>B+</option>
                <option>B-</option>
                <option>O+</option>
                <option>O-</option>
                <option>AB+</option>
                <option>AB-</option>
              </select>
            </div>
            
            <div style={{ minWidth: '130px' }}>
              <div style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', marginBottom: '8px' }}>Gender</div>
              <select className="filter-bar-select" style={{ width: '100%' }}>
                <option>All</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px' }}>
              <div style={{ height: '100%', display: 'flex', alignItems: 'flex-end', paddingBottom: '2px' }}>
                <button className="filter-bar-btn">
                  <SlidersHorizontal size={16} /> More Filters
                </button>
              </div>
              <div style={{ height: '100%', display: 'flex', alignItems: 'flex-end', paddingBottom: '2px' }}>
                <button className="filter-bar-btn" style={{ padding: '10px' }} onClick={fetchPatients}>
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
              <PatientTable 
                patients={patients} 
                onEdit={handleEditPatientClick}
                onView={(patId) => navigate(`/patients/${patId}`)}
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

      <TogglePatientStatusModal 
        isOpen={statusModalOpen}
        onClose={() => setStatusModalOpen(false)}
        onConfirm={confirmToggleStatus}
        patientName={`${patientToToggle?.firstName} ${patientToToggle?.lastName}`}
        currentStatus={patientToToggle?.status}
        isToggling={isToggling}
      />

      <PatientFormModal 
        isOpen={formModalOpen}
        onClose={() => setFormModalOpen(false)}
        patient={patientToEdit}
        onSuccess={fetchPatients}
      />
    </div>
  );
};
