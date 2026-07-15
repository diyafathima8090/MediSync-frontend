import { useEffect } from 'react';
import { getSocket } from '../sockets/socket';
import { toast } from 'react-hot-toast';
import { useAuth } from './useAuth';

export const useSocket = (events = {}) => {
  const { user } = useAuth();
  
  useEffect(() => {
    const socket = getSocket();
    
    if (!socket || !user) return;

    // Helper to check if event belongs to this user (for doctors)
    const isRelevantToUser = (data) => {
      if (user.role === 'SUPER_ADMIN' || user.role === 'RECEPTIONIST') return true;
      if (user.role === 'DOCTOR' && data?.doctor === user._id) return true;
      return false;
    };

    const handleCreated = (data) => {
      if (!isRelevantToUser(data)) return;
      toast.success(`New appointment booked for ${data.patientName}`);
      if (events.onCreated) events.onCreated(data);
    };

    const handleUpdated = (data) => {
      if (!isRelevantToUser(data)) return;
      if (events.onUpdated) events.onUpdated(data);
    };

    const handleCancelled = (data) => {
      if (!isRelevantToUser(data)) return;
      toast.error(`Appointment cancelled for ${data.patientName}`);
      if (events.onCancelled) events.onCancelled(data);
    };

    const handleArrived = (data) => {
      if (!isRelevantToUser(data)) return;
      toast.success(`Patient ${data.patientName} has arrived`);
      if (events.onArrived) events.onArrived(data);
    };

    const handleCompleted = (data) => {
      if (!isRelevantToUser(data)) return;
      toast.success(`Appointment completed for ${data.patientName}`);
      if (events.onCompleted) events.onCompleted(data);
    };

    // Attach listeners
    socket.on('appointment:created', handleCreated);
    socket.on('appointment:updated', handleUpdated);
    socket.on('appointment:cancelled', handleCancelled);
    socket.on('appointment:arrived', handleArrived);
    socket.on('appointment:completed', handleCompleted);

    // Cleanup listeners on unmount to prevent duplicate triggers
    return () => {
      socket.off('appointment:created', handleCreated);
      socket.off('appointment:updated', handleUpdated);
      socket.off('appointment:cancelled', handleCancelled);
      socket.off('appointment:arrived', handleArrived);
      socket.off('appointment:completed', handleCompleted);
    };
  }, [user, events]);
};
