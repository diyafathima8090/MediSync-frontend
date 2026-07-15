import { io } from 'socket.io-client';

let socket = null;

export const initiateSocketConnection = (token) => {
  if (socket) return socket;

  socket = io('http://localhost:5000', {
    auth: {
      token,
    },
  });

  socket.on('connect', () => {
    console.log('Successfully connected to Socket.IO Server');
  });

  socket.on('disconnect', () => {
    console.log('Disconnected from Socket.IO Server');
  });

  return socket;
};

export const getSocket = () => {
  return socket;
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};
