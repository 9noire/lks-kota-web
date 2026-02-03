import React from 'react';
import ItemsTable from '../components/ItemsTable';
import api from '../api';
import { useNavigate } from 'react-router-dom';

export default function Home({ user }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await api.logout();
    navigate('/login');
  };

  return (
    <div className='flex flex-col justify-center items-center gap-3'>
      <h1 className='text-2xl mt-8'>Welcome, {user.name} ({user.role})</h1>
      <button onClick={handleLogout} className='bg-red-500 p-2 rounded-md text-white'>Logout</button>
      <ItemsTable user={user} />
    </div>
  );
}