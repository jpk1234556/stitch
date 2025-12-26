import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import supabase from '../../supabaseClient';

const GuestDetails = () => {
  const [guests, setGuests] = useState([]);
  const [filteredGuests, setFilteredGuests] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchGuests();
  }, []);

  useEffect(() => {
    filterGuests();
  }, [guests, activeFilter, searchTerm]);

  const fetchGuests = async () => {
    try {
      const { data, error } = await supabase
        .from('guests')
        .select('*')
        .order('last_name');

      if (error) throw error;
      setGuests(data || []);
    } catch (error) {
      console.error('Error fetching guests:', error);
    }
  };

  const filterGuests = () => {
    let result = [...guests];

    // Apply search filter
    if (searchTerm) {
      result = result.filter(guest => 
        (guest.first_name + ' ' + guest.last_name).toLowerCase().includes(searchTerm.toLowerCase()) ||
        guest.email?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (activeFilter !== 'all') {
      if (activeFilter === 'checked_in') {
        // This would require joining with bookings table to check current status
        // For now, we'll just show all guests
      } else if (activeFilter === 'checked_out') {
        // This would require joining with bookings table to check current status
        // For now, we'll just show all guests
      }
    }

    setFilteredGuests(result);
  };

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleAddGuest = () => {
    navigate('/new-guest');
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
        <h1 className="text-lg font-bold text-slate-900 dark:text-white text-center flex-1">Guests</h1>
        <button 
          onClick={handleAddGuest}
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
              placeholder="Search by name or email" 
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
              All Guests
            </button>
            <button
              onClick={() => handleFilterChange('checked_in')}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeFilter === 'checked_in' 
                  ? 'bg-primary text-white shadow-sm' 
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              Checked In
            </button>
            <button
              onClick={() => handleFilterChange('checked_out')}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeFilter === 'checked_out' 
                  ? 'bg-primary text-white shadow-sm' 
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              Checked Out
            </button>
          </div>
        </div>
        
        {/* Guest List */}
        <div className="space-y-3">
          {filteredGuests.length > 0 ? (
            filteredGuests.map((guest) => (
              <div 
                key={guest.id} 
                className="bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 flex items-center p-3 active:scale-[0.99] transition-transform cursor-pointer"
                onClick={() => navigate(`/guest/${guest.id}`)}
              >
                <div className="bg-center bg-cover rounded-full size-12 mr-3" style={{backgroundImage: `url("https://ui-avatars.com/api/?name=${guest.first_name}+${guest.last_name}&background=0D8ABC&color=fff")`}}></div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                      {guest.first_name} {guest.last_name}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {guest.email}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {guest.phone || 'No phone'}
                  </p>
                </div>
                <span className="material-symbols-outlined text-slate-400">chevron_right</span>
              </div>
            ))
          ) : (
            <div className="text-center py-8">
              <p className="text-slate-500 dark:text-slate-400">No guests found</p>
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
            className="flex flex-col items-center justify-center w-full h-full text-slate-400 hover:text-primary transition-colors gap-1 pt-2"
          >
            <span className="material-symbols-outlined text-[26px]">bed</span>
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
            onClick={() => navigate('/guests')}
            className="flex flex-col items-center justify-center w-full h-full text-primary gap-1 pt-2"
          >
            {/* Filled icon for active state */}
            <span className="material-symbols-outlined text-[26px]" style={{fontVariationSettings: "'FILL' 1"}}>person</span>
            <span className="text-[10px] font-medium">Guests</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default GuestDetails;