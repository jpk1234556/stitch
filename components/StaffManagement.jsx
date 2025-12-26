import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import supabase from '../../supabaseClient';

const StaffManagement = () => {
  const [staff, setStaff] = useState([]);
  const [filteredStaff, setFilteredStaff] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchStaff();
  }, []);

  useEffect(() => {
    filterStaff();
  }, [staff, activeFilter, searchTerm]);

  const fetchStaff = async () => {
    try {
      const { data, error } = await supabase
        .from('staff')
        .select('*')
        .order('last_name');

      if (error) throw error;
      setStaff(data || []);
    } catch (error) {
      console.error('Error fetching staff:', error);
    }
  };

  const filterStaff = () => {
    let result = [...staff];

    // Apply search filter
    if (searchTerm) {
      result = result.filter(person => 
        (person.first_name + ' ' + person.last_name).toLowerCase().includes(searchTerm.toLowerCase()) ||
        person.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        person.role?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply role filter
    if (activeFilter !== 'all') {
      if (activeFilter === 'active') {
        result = result.filter(person => person.status === 'active');
      } else if (activeFilter === 'inactive') {
        result = result.filter(person => person.status === 'inactive');
      } else if (activeFilter === 'admin') {
        result = result.filter(person => person.role?.toLowerCase().includes('admin'));
      }
    }

    setFilteredStaff(result);
  };

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleAddStaff = () => {
    navigate('/new-staff');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300';
      case 'inactive':
        return 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300';
      default:
        return 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300';
    }
  };

  const getInitials = (firstName, lastName) => {
    return (firstName?.charAt(0) || '') + (lastName?.charAt(0) || '');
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
        <h1 className="text-lg font-bold text-slate-900 dark:text-white text-center flex-1">Staff</h1>
        <button 
          onClick={handleAddStaff}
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
              placeholder="Search by name, role or email" 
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
              All Staff
            </button>
            <button
              onClick={() => handleFilterChange('active')}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeFilter === 'active' 
                  ? 'bg-primary text-white shadow-sm' 
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              Active
            </button>
            <button
              onClick={() => handleFilterChange('inactive')}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeFilter === 'inactive' 
                  ? 'bg-primary text-white shadow-sm' 
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              Inactive
            </button>
            <button
              onClick={() => handleFilterChange('admin')}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeFilter === 'admin' 
                  ? 'bg-primary text-white shadow-sm' 
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              Admins
            </button>
          </div>
        </div>
        
        {/* Staff List */}
        <div className="space-y-3">
          {filteredStaff.length > 0 ? (
            filteredStaff.map((person) => (
              <div 
                key={person.id} 
                className="bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 flex items-center p-3 active:scale-[0.99] transition-transform cursor-pointer"
                onClick={() => navigate(`/staff/${person.id}`)}
              >
                <div className="relative">
                  {person.avatar ? (
                    <div className="h-12 w-12 rounded-full bg-cover bg-center" style={{backgroundImage: `url('${person.avatar}')`}}></div>
                  ) : (
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                      {getInitials(person.first_name, person.last_name)}
                    </div>
                  )}
                  <div className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white dark:border-slate-800 ${person.status === 'active' ? 'bg-green-500' : 'bg-slate-300'}`}></div>
                </div>
                <div className="flex-1 min-w-0 ml-3">
                  <div className="flex justify-between items-start">
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                      {person.first_name} {person.last_name}
                    </h3>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getStatusColor(person.status)}`}>
                      {person.role}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 truncate">
                    {person.position || 'Staff Member'}
                  </p>
                </div>
                <span className="material-symbols-outlined text-slate-400">chevron_right</span>
              </div>
            ))
          ) : (
            <div className="text-center py-8">
              <p className="text-slate-500 dark:text-slate-400">No staff found</p>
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
            onClick={() => navigate('/staff')}
            className="flex flex-col items-center justify-center w-full h-full text-primary gap-1 pt-2"
          >
            {/* Filled icon for active state */}
            <span className="material-symbols-outlined text-[26px]" style={{fontVariationSettings: "'FILL' 1"}}>people</span>
            <span className="text-[10px] font-medium">Staff</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default StaffManagement;