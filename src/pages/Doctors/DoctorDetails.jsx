import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import doctorService from '../../services/doctor.service';
import { DoctorProfileCard } from '../../components/doctors/DoctorProfileCard';
import { Loader } from '../../components/common/Loader';
import { toast } from 'react-hot-toast';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../../components/common/Button';

export const DoctorDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [isFetching, setIsFetching] = useState(true);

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

  if (isFetching) return <Loader fullScreen />;

  return (
    <div className="page-container pb-12">
      <div className="mb-6">
        <Button variant="outline" size="sm" onClick={() => navigate('/doctors')}>
          <ArrowLeft size={16} className="mr-2" /> Back to Directory
        </Button>
      </div>

      <DoctorProfileCard doctor={doctor} />
    </div>
  );
};
