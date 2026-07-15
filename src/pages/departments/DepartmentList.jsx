import React, { useState, useEffect, useCallback } from 'react';
import departmentService from '../../services/department.service';
import { DepartmentTable } from '../../components/departments/DepartmentTable';
import { DepartmentFilter } from '../../components/departments/DepartmentFilter';
import { SearchBar } from '../../components/departments/SearchBar';
import { Pagination } from '../../components/common/Pagination';
import { DeleteDepartmentModal } from '../../components/departments/DeleteDepartmentModal';
import { DepartmentFormModal } from '../../components/departments/DepartmentFormModal';
import { Loader } from '../../components/common/Loader';
import { Button } from '../../components/common/Button';
import { StatisticCard } from '../../components/dashboard/StatisticCard';
import { toast } from 'react-hot-toast';
import { Plus, Building2, CheckCircle2, XCircle } from 'lucide-react';

export const DepartmentList = () => {
  const [departments, setDepartments] = useState([]);
  const [stats, setStats] = useState({ total: 0, active: 0, inactive: 0 });
  const [loading, setLoading] = useState(true);
  const [meta, setMeta] = useState(null);
  
  // Filters & Pagination state
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  // Modals State
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [departmentToDelete, setDepartmentToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const [formModalOpen, setFormModalOpen] = useState(false);
  const [departmentToEdit, setDepartmentToEdit] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  // Debounce search input to prevent rapid API calls
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearch(search), 500);
    return () => clearTimeout(handler);
  }, [search]);

  // Reset page to 1 when filters change
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, status]);

  const fetchStats = async () => {
    try {
      const statsData = await departmentService.getDepartmentStats();
      setStats(statsData);
    } catch (error) {
      console.error('Failed to fetch stats', error);
    }
  };

  const fetchDepartments = useCallback(async () => {
    try {
      setLoading(true);
      const res = await departmentService.getDepartments({
        page,
        limit: 10,
        search: debouncedSearch,
        status
      });
      setDepartments(res.data.departments);
      setMeta(res.meta);
    } catch (error) {
      toast.error('Failed to load departments');
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch, status]);

  useEffect(() => {
    fetchDepartments();
    fetchStats();
  }, [fetchDepartments]);

  const handleAddClick = () => {
    setDepartmentToEdit(null);
    setFormModalOpen(true);
  };

  const handleEditClick = (dept) => {
    setDepartmentToEdit(dept);
    setFormModalOpen(true);
  };

  const handleDeleteClick = (dept) => {
    setDepartmentToDelete(dept);
    setDeleteModalOpen(true);
  };

  const handleFormSubmit = async (data) => {
    try {
      setIsSaving(true);
      if (departmentToEdit) {
        await departmentService.updateDepartment(departmentToEdit._id, data);
        toast.success('Department updated successfully');
      } else {
        await departmentService.createDepartment(data);
        toast.success('Department created successfully');
      }
      setFormModalOpen(false);
      fetchDepartments();
      fetchStats();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save department');
    } finally {
      setIsSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!departmentToDelete) return;
    try {
      setIsDeleting(true);
      await departmentService.deleteDepartment(departmentToDelete._id);
      toast.success('Department deleted successfully');
      setDeleteModalOpen(false);
      fetchDepartments();
      fetchStats();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete department');
    } finally {
      setIsDeleting(false);
      setDepartmentToDelete(null);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header flex justify-between items-center mb-6">
        <div>
          <h1 className="page-title">Departments</h1>
          <p className="page-subtitle mb-0">Dashboard / Departments</p>
        </div>
        <Button onClick={handleAddClick}>
          <Plus size={18} className="mr-2" /> Add Department
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <StatisticCard 
          title="Total Departments" 
          value={stats.total} 
          icon={Building2} 
          colorClass="text-primary-blue" 
          bgClass="bg-blue-50" 
        />
        <StatisticCard 
          title="Active Departments" 
          value={stats.active} 
          icon={CheckCircle2} 
          colorClass="text-success-green" 
          bgClass="bg-green-50" 
        />
        <StatisticCard 
          title="Inactive Departments" 
          value={stats.inactive} 
          icon={XCircle} 
          colorClass="text-gray-500" 
          bgClass="bg-gray-100" 
        />
      </div>

      <div className="card mb-6">
        <div className="card-body">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-4">
            <div className="w-full md:w-1/3">
              <SearchBar 
                value={search} 
                onChange={setSearch} 
                placeholder="Search by name or code..." 
              />
            </div>
            <div className="w-full md:w-auto">
              <DepartmentFilter status={status} onChange={setStatus} />
            </div>
          </div>

          {loading ? (
            <Loader />
          ) : departments.length === 0 ? (
            <div className="text-center py-12">
              <Building2 size={48} className="mx-auto text-gray-300 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-1">No departments found</h3>
              <p className="text-gray-500 mb-4">Get started by creating a new department.</p>
              <Button onClick={handleAddClick}>Create Department</Button>
            </div>
          ) : (
            <>
              <DepartmentTable 
                departments={departments} 
                onEdit={handleEditClick}
                onDelete={handleDeleteClick}
              />
              {meta && meta.totalPages > 1 && (
                <div className="mt-6 border-t border-gray-100 pt-4">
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

      {formModalOpen && (
        <DepartmentFormModal 
          isOpen={formModalOpen}
          onClose={() => setFormModalOpen(false)}
          onSubmit={handleFormSubmit}
          initialData={departmentToEdit}
          isLoading={isSaving}
        />
      )}

      <DeleteDepartmentModal 
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        departmentName={departmentToDelete?.name}
        isDeleting={isDeleting}
      />
    </div>
  );
};
