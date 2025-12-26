import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import supabase from '../../supabaseClient';

const Settings = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        // In a real app, you would fetch user details from your users table
        setUser({
          id: user.id,
          email: user.email,
          firstName: 'Alex',
          lastName: 'Johnson',
          role: 'Front Desk Manager',
          avatar: 'https://ui-avatars.com/api/?name=Alex+Johnson&background=0D8ABC&color=fff'
        });
      }
    } catch (error) {
      console.error('Error fetching user:', error);
    }
  };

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

  return (
    <div className="relative flex min-h-screen w-full flex-col max-w-md mx-auto bg-background-light dark:bg-background-dark overflow-hidden shadow-2xl">
      {/* Top App Bar */}
      <header className="sticky top-0 z-20 flex items-center justify-between px-4 py-3 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50">
        {/* Back Button */}
        <button 
          onClick={() => navigate('/dashboard')}
          className="flex items-center justify-center w-10 h-10 -ml-2 rounded-full text-primary hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        {/* Title */}
        <h1 className="text-[17px] font-semibold text-center flex-1 text-slate-900 dark:text-white">Settings</h1>
        {/* Placeholder for visual balance */}
        <div className="w-10"></div>
      </header>
      
      <main className="flex-1 overflow-y-auto no-scrollbar px-4 pt-4 pb-24">
        {/* Profile Section */}
        <section className="mb-6">
          <h2 className="sr-only">Profile</h2>
          <div 
            className="group relative flex items-center gap-4 rounded-xl bg-white dark:bg-slate-800 p-4 shadow-sm border border-slate-100 dark:border-slate-700 active:scale-[0.99] transition-transform cursor-pointer"
            onClick={() => navigate('/profile')}
          >
            {/* Avatar */}
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-slate-100 dark:border-slate-600">
              {user ? (
                <img 
                  alt={`Portrait of ${user.firstName} ${user.lastName}, hostel manager`} 
                  className="h-full w-full object-cover" 
                  src={user.avatar}
                />
              ) : (
                <div className="h-full w-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
                  <span className="material-symbols-outlined text-slate-500">person</span>
                </div>
              )}
            </div>
            {/* Info */}
            <div className="flex flex-1 flex-col justify-center">
              <p className="text-lg font-bold text-slate-900 dark:text-white leading-tight">
                {user ? `${user.firstName} ${user.lastName}` : 'Guest User'}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {user ? user.role : 'Not logged in'}
              </p>
              <p className="text-xs text-primary mt-1 font-medium">Edit Profile</p>
            </div>
            {/* Chevron */}
            <span className="material-symbols-outlined text-slate-400">chevron_right</span>
          </div>
        </section>
        
        {/* General Preferences Group */}
        <section className="mb-6">
          <h3 className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Preferences</h3>
          <div className="overflow-hidden rounded-xl bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700">
            {/* Language */}
            <div 
              className="flex items-center justify-between p-4 active:bg-slate-50 dark:active:bg-slate-700/50 transition-colors cursor-pointer border-b border-slate-100 dark:border-slate-700"
              onClick={() => {/* Handle language change */}}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-900/20 text-primary">
                  <span className="material-symbols-outlined text-xl">language</span>
                </div>
                <span className="text-base font-normal text-slate-900 dark:text-white">Language</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-500 dark:text-slate-400">English</span>
                <span className="material-symbols-outlined text-slate-400 text-xl">chevron_right</span>
              </div>
            </div>
            {/* Dark Mode Toggle */}
            <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-700 last:border-0">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400">
                  <span className="material-symbols-outlined text-xl">dark_mode</span>
                </div>
                <span className="text-base font-normal text-slate-900 dark:text-white">Dark Mode</span>
              </div>
              <label className="relative inline-flex cursor-pointer items-center">
                <input type="checkbox" value="" className="sr-only peer" />
                <div className="peer h-[30px] w-[50px] rounded-full bg-slate-200 dark:bg-slate-600 after:absolute after:start-[2px] after:top-[2px] after:h-[26px] after:w-[26px] after:rounded-full after:bg-white after:shadow-sm after:transition-all peer-checked:bg-primary peer-checked:after:translate-x-full peer-focus:outline-none"></div>
              </label>
            </div>
            {/* Date Format */}
            <div 
              className="flex items-center justify-between p-4 active:bg-slate-50 dark:active:bg-slate-700/50 transition-colors cursor-pointer"
              onClick={() => {/* Handle date format change */}}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                  <span className="material-symbols-outlined text-xl">calendar_today</span>
                </div>
                <span className="text-base font-normal text-slate-900 dark:text-white">Date Format</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-500 dark:text-slate-400">DD/MM/YYYY</span>
                <span className="material-symbols-outlined text-slate-400 text-xl">chevron_right</span>
              </div>
            </div>
          </div>
        </section>
        
        {/* Notifications Group */}
        <section className="mb-6">
          <h3 className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Notifications</h3>
          <div className="overflow-hidden rounded-xl bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700">
            {/* Push Notifications */}
            <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-700">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 dark:bg-red-900/20 text-red-500">
                  <span className="material-symbols-outlined text-xl">notifications</span>
                </div>
                <span className="text-base font-normal text-slate-900 dark:text-white">Push Notifications</span>
              </div>
              <label className="relative inline-flex cursor-pointer items-center">
                <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                <div className="peer h-[30px] w-[50px] rounded-full bg-slate-200 dark:bg-slate-600 after:absolute after:start-[2px] after:top-[2px] after:h-[26px] after:w-[26px] after:rounded-full after:bg-white after:shadow-sm after:transition-all peer-checked:bg-primary peer-checked:after:translate-x-full peer-focus:outline-none"></div>
              </label>
            </div>
            {/* Email Alerts */}
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 dark:bg-orange-900/20 text-orange-500">
                  <span className="material-symbols-outlined text-xl">mail</span>
                </div>
                <span className="text-base font-normal text-slate-900 dark:text-white">Email Alerts</span>
              </div>
              <label className="relative inline-flex cursor-pointer items-center">
                <input type="checkbox" value="" className="sr-only peer" />
                <div className="peer h-[30px] w-[50px] rounded-full bg-slate-200 dark:bg-slate-600 after:absolute after:start-[2px] after:top-[2px] after:h-[26px] after:w-[26px] after:rounded-full after:bg-white after:shadow-sm after:transition-all peer-checked:bg-primary peer-checked:after:translate-x-full peer-focus:outline-none"></div>
              </label>
            </div>
          </div>
        </section>
        
        {/* Security Group */}
        <section className="mb-6">
          <h3 className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Security</h3>
          <div className="overflow-hidden rounded-xl bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700">
            {/* Change Password */}
            <div 
              className="flex items-center justify-between p-4 active:bg-slate-50 dark:active:bg-slate-700/50 transition-colors cursor-pointer border-b border-slate-100 dark:border-slate-700"
              onClick={() => navigate('/change-password')}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400">
                  <span className="material-symbols-outlined text-xl">lock</span>
                </div>
                <span className="text-base font-normal text-slate-900 dark:text-white">Change Password</span>
              </div>
              <span className="material-symbols-outlined text-slate-400 text-xl">chevron_right</span>
            </div>
            {/* Biometric Login */}
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400">
                  <span className="material-symbols-outlined text-xl">face</span>
                </div>
                <span className="text-base font-normal text-slate-900 dark:text-white">Biometric Login</span>
              </div>
              <label className="relative inline-flex cursor-pointer items-center">
                <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                <div className="peer h-[30px] w-[50px] rounded-full bg-slate-200 dark:bg-slate-600 after:absolute after:start-[2px] after:top-[2px] after:h-[26px] after:w-[26px] after:rounded-full after:bg-white after:shadow-sm after:transition-all peer-checked:bg-primary peer-checked:after:translate-x-full peer-focus:outline-none"></div>
              </label>
            </div>
          </div>
        </section>
        
        {/* Support & About */}
        <section className="mb-8">
          <h3 className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">System</h3>
          <div className="overflow-hidden rounded-xl bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700">
            {/* Privacy Policy */}
            <div 
              className="flex items-center justify-between p-4 active:bg-slate-50 dark:active:bg-slate-700/50 transition-colors cursor-pointer border-b border-slate-100 dark:border-slate-700"
              onClick={() => {/* Handle privacy policy */}}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-50 dark:bg-teal-900/20 text-teal-600 dark:text-teal-400">
                  <span className="material-symbols-outlined text-xl">shield</span>
                </div>
                <span className="text-base font-normal text-slate-900 dark:text-white">Privacy Policy</span>
              </div>
              <span className="material-symbols-outlined text-slate-400 text-xl">chevron_right</span>
            </div>
            {/* App Version */}
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
                  <span className="material-symbols-outlined text-xl">info</span>
                </div>
                <span className="text-base font-normal text-slate-900 dark:text-white">App Version</span>
              </div>
              <span className="text-sm text-slate-500 dark:text-slate-400">v1.0.4</span>
            </div>
          </div>
        </section>
        
        {/* Logout Button */}
        <button 
          onClick={handleLogout}
          className="w-full rounded-xl bg-white dark:bg-slate-800 p-4 text-center font-semibold text-red-500 shadow-sm border border-slate-100 dark:border-slate-700 active:bg-red-50 dark:active:bg-red-900/10 transition-colors"
        >
          Log Out
        </button>
        <div className="mt-6 mb-4 text-center">
          <p className="text-[10px] text-slate-400 uppercase tracking-widest">Hostel Manager for iOS</p>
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
            onClick={() => navigate('/settings')}
            className="flex flex-col items-center justify-center w-full h-full text-primary gap-1 pt-2"
          >
            {/* Filled icon for active state */}
            <span className="material-symbols-outlined text-[26px]" style={{fontVariationSettings: "'FILL' 1"}}>settings</span>
            <span className="text-[10px] font-medium">Settings</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Settings;