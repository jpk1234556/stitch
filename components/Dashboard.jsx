import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import supabase from '../../supabaseClient';

const Dashboard = () => {
  const [metrics, setMetrics] = useState({
    occupancyRate: 68,
    newBookings: 3,
    revenue: 420,
    pendingRequests: 5,
    occupiedRooms: 21,
    totalRooms: 31
  });
  
  const [todayMovements, setTodayMovements] = useState({
    checkIns: [
      { id: 1, guest: { firstName: 'Alex', lastName: 'Johnson', avatar: 'https://ui-avatars.com/api/?name=Alex+Johnson&background=0D8ABC&color=fff' }, room: { number: '104', type: 'Dorm' }, time: 'Today' },
      { id: 2, guest: { firstName: 'Sarah', lastName: 'Williams', avatar: 'https://ui-avatars.com/api/?name=Sarah+Williams&background=0D8ABC&color=fff' }, room: { number: '201', type: 'Private' }, time: 'Today' }
    ],
    checkOuts: [
      { id: 1, guest: { firstName: 'Michael', lastName: 'Chen', avatar: 'https://ui-avatars.com/api/?name=Michael+Chen&background=0D8ABC&color=fff' }, room: { number: '105', type: 'Dorm' }, time: 'Today' }
    ]
  });
  
  const navigate = useNavigate();
  
  const handleLogout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (!error) {
        navigate('/login');
      }
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const handleRefresh = async () => {
    // Refresh dashboard data
    try {
      // Get updated metrics from Supabase
      const { data: roomsData, error: roomsError } = await supabase
        .from('rooms')
        .select('*');
        
      if (!roomsError && roomsData) {
        const totalRooms = roomsData.length;
        const occupiedRooms = roomsData.filter(room => room.status === 'occupied').length;
        const occupancyRate = totalRooms > 0 ? Math.round((occupiedRooms / totalRooms) * 100) : 0;
        
        setMetrics(prev => ({
          ...prev,
          totalRooms,
          occupiedRooms,
          occupancyRate
        }));
      }
      
      // Get today's bookings
      const today = new Date().toISOString().split('T')[0];
      const { data: bookingsData, error: bookingsError } = await supabase
        .from('bookings')
        .select(`
          *,
          guests(first_name, last_name, email),
          rooms(room_number, room_type)
        `)
        .eq('check_in_date', today);
        
      if (!bookingsError && bookingsData) {
        setMetrics(prev => ({
          ...prev,
          newBookings: bookingsData.length
        }));
      }
    } catch (error) {
      console.error('Error refreshing dashboard:', error);
    }
  };

  useEffect(() => {
    // Initial load
    handleRefresh();
    
    // Set up auto-refresh every 30 seconds
    const interval = setInterval(handleRefresh, 30000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col max-w-md mx-auto bg-background-light dark:bg-background-dark shadow-xl overflow-hidden">
      {/* Top App Bar */}
      <header className="sticky top-0 z-50 flex items-center justify-between px-4 py-3 bg-surface-light dark:bg-surface-dark border-b border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center">
          <div className="flex size-10 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800">
            <span className="material-symbols-outlined text-slate-600 dark:text-slate-300">notifications</span>
          </div>
        </div>
        <h1 className="text-lg font-bold text-slate-900 dark:text-white text-center flex-1">Dashboard</h1>
        <div className="flex items-center">
          <button 
            onClick={handleLogout}
            className="flex items-center justify-center size-10 rounded-full bg-white dark:bg-slate-800 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors relative"
          >
            <span className="material-symbols-outlined text-slate-600 dark:text-slate-300" style={{ fontSize: '24px' }}>logout</span>
          </button>
        </div>
      </header>
      
      <main className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-4">
        {/* Stats Section */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {/* Occupancy Card */}
          <div className="col-span-2 flex flex-col p-4 bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Occupancy</h2>
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Today</span>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-4xl font-bold text-slate-900 dark:text-white">{metrics.occupancyRate}%</p>
                <span className="text-sm font-medium text-blue-100 flex items-center gap-1 bg-white/20 px-2 py-0.5 rounded-full">
                  <span className="material-symbols-outlined text-sm">trending_up</span>
                  +12%
                </span>
              </div>
              <button className="flex size-8 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                <span className="material-symbols-outlined text-sm">bar_chart</span>
              </button>
            </div>
            <div className="mt-4">
              <div className="flex justify-between text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                <span>{metrics.occupiedRooms} Beds Filled</span>
                <span>{metrics.totalRooms} Total Beds</span>
              </div>
              <div className="h-2 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-white rounded-full" style={{ width: `${metrics.occupancyRate}%` }}></div>
              </div>
            </div>
          </div>
          
          {/* New Bookings Card */}
          <div className="flex flex-col p-4 bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">New Bookings</h2>
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Today</span>
            </div>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{metrics.newBookings}</p>
            <span className="text-xs font-medium text-green-600 dark:text-green-400 flex items-center gap-1">
              <span className="material-symbols-outlined text-xs">trending_up</span>
              +2
            </span>
          </div>
          
          {/* Revenue Card */}
          <div className="flex flex-col p-4 bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Revenue</h2>
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Today</span>
            </div>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">${metrics.revenue}</p>
            <span className="text-xs font-medium text-green-600 dark:text-green-400 flex items-center gap-1">
              <span className="material-symbols-outlined text-xs">trending_up</span>
              +15%
            </span>
          </div>
          
          {/* Pending Requests Card */}
          <div className="col-span-2 flex flex-row items-center justify-between p-4 bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <span className="material-symbols-outlined text-2xl">notifications</span>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Pending Requests</p>
                <p className="text-xl font-bold text-slate-900 dark:text-white">{metrics.pendingRequests}</p>
              </div>
            </div>
            <button className="flex size-10 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>
        
        {/* Today's Movements */}
        <div className="mb-6">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 px-1">Today's Movements</h3>
          <div className="space-y-4">
            {/* Check-ins */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 pl-1">Upcoming Check-ins ({todayMovements.checkIns.length})</h4>
              <div className="space-y-2">
                {todayMovements.checkIns.map((checkIn) => (
                  <div key={checkIn.id} className="flex items-center p-3 bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
                    <div 
                      className="bg-center bg-cover rounded-full size-10 mr-3" 
                      style={{ backgroundImage: `url("${checkIn.guest.avatar}")` }}
                    ></div>
                    <div className="flex-1 min-w-0">
                      <h5 className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                        {checkIn.guest.firstName} {checkIn.guest.lastName}
                      </h5>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {checkIn.room.number ? checkIn.room.number : 'Room TBD'} • {checkIn.room.type ? checkIn.room.type : 'Type TBD'}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-slate-900 dark:text-white">{checkIn.time}</div>
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">
                        Paid
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Check-outs */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 pl-1">Upcoming Check-outs ({todayMovements.checkOuts.length})</h4>
              <div className="space-y-2">
                {todayMovements.checkOuts.map((checkOut) => (
                  <div key={checkOut.id} className="flex items-center p-3 bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
                    <div 
                      className="bg-center bg-cover rounded-full size-10 mr-3" 
                      style={{ backgroundImage: `url("${checkOut.guest.avatar}")` }}
                    ></div>
                    <div className="flex-1 min-w-0">
                      <h5 className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                        {checkOut.guest.firstName} {checkOut.guest.lastName}
                      </h5>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {checkOut.room.number ? checkOut.room.number : 'Room TBD'} • {checkOut.room.type ? checkOut.room.type : 'Type TBD'}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-slate-900 dark:text-white">{checkOut.time}</div>
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300">
                        Checking out
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Quick Actions */}
        <div className="mb-6">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 px-1">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => navigate('/bookings')}
              className="flex flex-col items-center justify-center p-4 bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
            >
              <div className="flex size-12 items-center justify-center rounded-xl bg-blue-500/10 text-primary mb-2">
                <span className="material-symbols-outlined">calendar_add_on</span>
              </div>
              <span className="text-sm font-medium text-slate-900 dark:text-white">New Booking</span>
            </button>
            <button 
              onClick={() => navigate('/rooms')}
              className="flex flex-col items-center justify-center p-4 bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
            >
              <div className="flex size-12 items-center justify-center rounded-xl bg-green-500/10 text-green-600 dark:text-green-400 mb-2">
                <span className="material-symbols-outlined">bed</span>
              </div>
              <span className="text-sm font-medium text-slate-900 dark:text-white">Manage Rooms</span>
            </button>
            <button 
              onClick={() => navigate('/guests')}
              className="flex flex-col items-center justify-center p-4 bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
            >
              <div className="flex size-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 mb-2">
                <span className="material-symbols-outlined">person_add</span>
              </div>
              <span className="text-sm font-medium text-slate-900 dark:text-white">Add Guest</span>
            </button>
            <button 
              onClick={() => navigate('/staff')}
              className="flex flex-col items-center justify-center p-4 bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
            >
              <div className="flex size-12 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 mb-2">
                <span className="material-symbols-outlined">people</span>
              </div>
              <span className="text-sm font-medium text-slate-900 dark:text-white">Staff</span>
            </button>
          </div>
        </div>
      </main>
      
      {/* Refresh Button */}
      <button 
        onClick={handleRefresh}
        className="fixed bottom-24 right-5 flex size-14 items-center justify-center rounded-full bg-primary text-white shadow-lg hover:bg-blue-700 transition-colors"
      >
        <span className="material-symbols-outlined">refresh</span>
      </button>
      
      {/* Bottom Navigation */}
      <nav className="absolute bottom-0 w-full z-30 border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg">
        <div className="flex justify-around items-center h-[88px] pb-5">
          <button 
            onClick={() => navigate('/dashboard')}
            className="flex flex-col items-center justify-center w-full h-full text-primary gap-1 pt-2"
          >
            {/* Filled icon for active state */}
            <span className="material-symbols-outlined text-[26px]" style={{fontVariationSettings: "'FILL' 1"}}>grid_view</span>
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

export default Dashboard;