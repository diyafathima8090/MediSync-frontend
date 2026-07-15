import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { DoctorForm } from '../../components/doctors/DoctorForm';
import doctorService from '../../services/doctor.service';
import { Loader } from '../../components/common/Loader';
import { toast } from 'react-hot-toast';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';

export const EditDoctor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [isFetching, setIsFetching] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const data = await doctorService.getDoctorById(id);
        setDoctor(data);
      } catch (error) {
        toast.error('Failed to load doctor profile');
        navigate('/doctors');
      } finally {
        setIsFetching(false);
      }
    };
    fetchDoctor();
  }, [id, navigate]);

  const handleSubmit = async (data) => {
    try {
      setIsUpdating(true);
      await doctorService.updateDoctor(id, data);
      toast.success('Doctor profile updated successfully');
      navigate('/doctors');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update doctor');
    } finally {
      setIsUpdating(false);
    }
  };

  if (isFetching) return <Loader fullScreen />;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6 flex items-center">
        <Button variant="outline" size="sm" onClick={() => navigate('/doctors')} className="mr-4">
          <ArrowLeft size={16} />
        </Button>
        <div>
          <h1 className="page-title">Edit Doctor Profile</h1>
          <p className="text-muted">Update professional and system information</p>
        </div>
      </div>

      <Card>
        <div className="p-6">
          <DoctorForm 
            initialData={doctor} 
            onSubmit={handleSubmit} 
            isLoading={isUpdating} 
          />
        </div>
      </Card>
    </div>
  );
};
