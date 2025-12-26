import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import supabase from '../../supabaseClient';

const RoomManagement = () => {
  const [rooms, setRooms] = useState([]);
  const [filteredRooms, setFilteredRooms] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchRooms();
  }, []);

  useEffect(() => {
    filterRooms();
  }, [rooms, activeFilter, searchTerm]);

  const fetchRooms = async () => {
    try {
      const { data, error } = await supabase
        .from('rooms')
        .select('*')
        .order('room_number');

      if (error) throw error;
      setRooms(data || []);
    } catch (error) {
      console.error('Error fetching rooms:', error);
    }
  };

  const filterRooms = () => {
    let result = [...rooms];

    // Apply search filter
    if (searchTerm) {
      result = result.filter(room => 
        room.room_number?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        room.room_type?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (activeFilter !== 'all') {
      if (activeFilter === 'available') {
        result = result.filter(room => room.status === 'available');
      } else if (activeFilter === 'occupied') {
        result = result.filter(room => room.status === 'occupied');
      } else if (activeFilter === 'maintenance') {
        result = result.filter(room => room.status === 'maintenance');
      }
    }

    setFilteredRooms(result);
  };

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleAddRoom = () => {
    navigate('/new-room');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'available':
        return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300';
      case 'occupied':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300';
      case 'maintenance':
        return 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300';
      default:
        return 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300';
    }
  };

  const getBedIcon = (roomType) => {
    if (roomType?.toLowerCase().includes('dorm') || roomType?.toLowerCase().includes('bunk')) {
      return 'bed';
    }
    return 'single_bed';
  };

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col max-w-md mx-auto bg-background-light dark:bg-background-dark shadow-xl overflow-hidden">
      {/* Top App Bar */}
      <header className="sticky top-0 z-50 flex items-center justify-between px-4 py-3 bg-surface-light dark:bg-surface-dark border-b border-slate-200 dark:border-slate-800 shadow-sm">
        <button 
          onClick={() => navigate('/dashboard')}
          className="flex items-center justify-center size-10 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold text-slate-900 dark:text-white text-center flex-1">Rooms</h1>
        <button 
          onClick={handleAddRoom}
          className="flex items-center justify-center size-10 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
        >
          <span className="material-symbols-outlined font-bold">add</span>
        </button>
      </header>
      
      <main className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-4">
        {/* Search & Filter Section */}
        <div className="mb-6">
          <div className="relative group mb-4">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className="material-symbols-outlined text-slate-400 group-focus-within:text-primary transition-colors">search</span>
            </div>
            <input 
              value={searchTerm}
              onChange={handleSearchChange}
              className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 dark:border-slate-700 rounded-lg leading-5 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary sm:text-sm transition-shadow" 
              placeholder="Search by room number or type" 
              type="text"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
            <button
              onClick={() => handleFilterChange('all')}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeFilter === 'all' 
                  ? 'bg-primary text-white shadow-sm' 
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              All Rooms
            </button>
            <button
              onClick={() => handleFilterChange('available')}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeFilter === 'available' 
                  ? 'bg-primary text-white shadow-sm' 
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              Available
            </button>
            <button
              onClick={() => handleFilterChange('occupied')}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeFilter === 'occupied' 
                  ? 'bg-primary text-white shadow-sm' 
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              Occupied
            </button>
            <button
              onClick={() => handleFilterChange('maintenance')}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeFilter === 'maintenance' 
                  ? 'bg-primary text-white shadow-sm' 
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              Maintenance
            </button>
          </div>
        </div>
        
        {/* Room List */}
        <div className="grid grid-cols-2 gap-3">
          {filteredRooms.length > 0 ? (
            filteredRooms.map((room) => (
              <div 
                key={room.id} 
                className="bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 p-4 flex flex-col items-center justify-center text-center cursor-pointer active:scale-[0.98] transition-transform"
                onClick={() => navigate(`/room/${room.id}`)}
              >
                <div className="text-2xl mb-2">
                  <span className="material-symbols-outlined">{getBedIcon(room.room_type)}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{room.room_number}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">{room.room_type}</p>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(room.status)}`}>
                  {room.status}
                </span>
              </div>
            ))
          ) : (
            <div className="col-span-2 text-center py-8">
              <p className="text-slate-500 dark:text-slate-400">No rooms found</p>
            </div>
          )}
        </div>
      </main>
      
      {/* Bottom Navigation */}
      <nav className="absolute bottom-0 w-full z-30 border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg">
        <div className="flex justify-around items-center h-[88px] pb-5">
          <button 
            onClick={() => navigate('/dashboard')}
            className="flex flex-col items-center justify-center w-full h-full text-slate-400 hover:text-primary transition-colors gap-1 pt-2"
          >
            <span className="material-symbols-outlined text-[26px]">grid_view</span>
            <span className="text-[10px] font-medium">Home</span>
          </button>
          <button 
            onClick={() => navigate('/rooms')}
            className="flex flex-col items-center justify-center w-full h-full text-primary gap-1 pt-2"
          >
            {/* Filled icon for active state */}
            <span className="material-symbols-outlined text-[26px]" style={{fontVariationSettings: "'FILL' 1"}}>bed</span>
            <span className="text-[10px] font-medium">Rooms</span>
          </button>
          <button 
            onClick={() => navigate('/bookings')}
            className="flex flex-col items-center justify-center w-full h-full text-slate-400 hover:text-primary transition-colors gap-1 pt-2"
          >
            <span className="material-symbols-outlined text-[26px]">calendar_month</span>
            <span className="text-[10px] font-medium">Bookings</span>
          </button>
          <button 
            onClick={() => navigate('/settings')}
            className="flex flex-col items-center justify-center w-full h-full text-slate-400 hover:text-primary transition-colors gap-1 pt-2"
          >
            <span className="material-symbols-outlined text-[26px]">settings</span>
            <span className="text-[10px] font-medium">Settings</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default RoomManagement;