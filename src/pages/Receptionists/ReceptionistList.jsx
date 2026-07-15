import React, { useState, useEffect, useCallback } from 'react';
import api from '../../api/axios';
import { ReceptionistFormModal } from '../../components/receptionists/ReceptionistFormModal';
import { toast } from 'react-hot-toast';
import { Plus, Search, MoreVertical, Edit2, ShieldAlert } from 'lucide-react';

export const ReceptionistList = () => {
  const [receptionists, setReceptionists] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedReceptionist, setSelectedReceptionist] = useState(null);

  const fetchReceptionists = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await api.get('/receptionists');
      setReceptionists(response.data.data.receptionists);
    } catch (error) {
      toast.error('Failed to load receptionists');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReceptionists();
  }, [fetchReceptionists]);

  const handleToggleStatus = async (id, currentStatus) => {
    try {
      await api.patch(`/receptionists/${id}/status`);
      toast.success(`Receptionist status updated`);
      fetchReceptionists();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const openAddModal = () => {
    setSelectedReceptionist(null);
    setIsModalOpen(true);
  };

  const openEditModal = (receptionist) => {
    setSelectedReceptionist(receptionist);
    setIsModalOpen(true);
  };

  const filteredReceptionists = receptionists.filter(r => 
    r.fullName.toLowerCase().includes(searchQuery.toLowerCase()) || 
    r.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="animate-fade-in" style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: '#111827' }}>Front Desk Staff</h1>
          <p style={{ color: '#6b7280', marginTop: '4px' }}>Manage receptionist accounts and access.</p>
        </div>
        <button
          onClick={openAddModal}
          style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: '#3b82f6', color: 'white', padding: '10px 20px', borderRadius: '10px', border: 'none', fontWeight: '600', cursor: 'pointer', boxShadow: '0 4px 6px -1px rgba(59, 130, 246, 0.3)' }}
        >
          <Plus size={18} />
          Add Receptionist
        </button>
      </div>

      <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #e5e7eb', overflow: 'hidden' }}>
        
        {/* Toolbar */}
        <div style={{ padding: '16px 24px', borderBottom: '1px solid #e5e7eb', display: 'flex', gap: '16px', alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: 1, maxWidth: '400px' }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ width: '100%', padding: '10px 10px 10px 40px', border: '1px solid #d1d5db', borderRadius: '8px', outline: 'none', fontSize: '14px' }}
            />
          </div>
        </div>

        {/* Table */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ backgroundColor: '#f9fafb', fontSize: '12px', textTransform: 'uppercase', color: '#6b7280', letterSpacing: '0.05em' }}>
              <tr>
                <th style={{ padding: '16px 24px', fontWeight: '600' }}>Name</th>
                <th style={{ padding: '16px 24px', fontWeight: '600' }}>Contact</th>
                <th style={{ padding: '16px 24px', fontWeight: '600' }}>Status</th>
                <th style={{ padding: '16px 24px', fontWeight: '600', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan="4" style={{ padding: '32px', textAlign: 'center', color: '#6b7280' }}>Loading staff...</td>
                </tr>
              ) : filteredReceptionists.length === 0 ? (
                <tr>
                  <td colSpan="4" style={{ padding: '32px', textAlign: 'center', color: '#6b7280' }}>No receptionists found.</td>
                </tr>
              ) : (
                filteredReceptionists.map(r => (
                  <tr key={r._id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                    <td style={{ padding: '16px 24px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3b82f6', fontWeight: 'bold' }}>
                          {r.fullName.charAt(0)}
                        </div>
                        <div>
                          <div style={{ fontWeight: '600', color: '#111827' }}>{r.fullName}</div>
                          <div style={{ fontSize: '12px', color: '#6b7280' }}>ID: {r._id.slice(-6).toUpperCase()}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '16px 24px' }}>
                      <div style={{ color: '#374151', fontSize: '14px' }}>{r.email}</div>
                      <div style={{ color: '#6b7280', fontSize: '13px' }}>{r.phoneNumber}</div>
                    </td>
                    <td style={{ padding: '16px 24px' }}>
                      <span style={{ 
                        padding: '4px 12px', 
                        borderRadius: '9999px', 
                        fontSize: '12px', 
                        fontWeight: '500',
                        backgroundColor: r.status === 'ACTIVE' ? '#dcfce7' : '#fee2e2',
                        color: r.status === 'ACTIVE' ? '#166534' : '#991b1b'
                      }}>
                        {r.status}
                      </span>
                    </td>
                    <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px' }}>
                        <button
                          onClick={() => openEditModal(r)}
                          style={{ padding: '6px', background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280' }}
                          title="Edit"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleToggleStatus(r._id, r.status)}
                          style={{ padding: '6px', background: 'none', border: 'none', cursor: 'pointer', color: r.status === 'ACTIVE' ? '#ef4444' : '#10b981' }}
                          title={r.status === 'ACTIVE' ? 'Suspend' : 'Activate'}
                        >
                          <ShieldAlert size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ReceptionistFormModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={fetchReceptionists}
        receptionist={selectedReceptionist}
      />
    </div>
  );
};
