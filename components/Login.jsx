import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import supabase from '../../supabaseClient';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'signup'
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      navigate('/dashboard');
    } catch (error) {
      alert(error.error_description || error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) throw error;

      alert('Check your email for the confirmation link!');
      setAuthMode('login');
    } catch (error) {
      alert(error.error_description || error.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleAuthMode = () => {
    setAuthMode(authMode === 'login' ? 'signup' : 'login');
  };

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto bg-white dark:bg-slate-900/50 shadow-sm sm:my-8 sm:rounded-xl sm:h-auto sm:min-h-0 sm:border sm:border-slate-200 dark:sm:border-slate-800">
      {/* Header Image */}
      <div 
        className="w-full h-48 bg-center bg-no-repeat bg-cover flex flex-col justify-end relative" 
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80")'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-background-light dark:from-background-dark/90 to-transparent"></div>
      </div>
      
      {/* Content Container */}
      <div className="px-6 pb-8 -mt-6 relative z-10">
        {/* Headline */}
        <h1 className="text-slate-900 dark:text-white tracking-tight text-[32px] font-bold leading-tight text-center pt-2">
          Staff Portal
        </h1>
        
        {/* Body Text */}
        <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal pb-6 pt-2 text-center">
          Manage your residents and facilities efficiently.
        </p>
        
        {/* Segmented Buttons (Toggle) */}
        <div className="flex pb-6">
          <div className="flex h-12 flex-1 items-center justify-center rounded-lg bg-slate-200 dark:bg-slate-800 p-1">
            {/* Login Tab */}
            <label 
              className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-md px-2 ${
                authMode === 'login' 
                  ? 'bg-white dark:bg-slate-700 shadow-sm text-primary dark:text-blue-400' 
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              } text-sm font-semibold leading-normal transition-all`}
              onClick={() => setAuthMode('login')}
            >
              <span className="truncate">Login</span>
              <input 
                type="radio" 
                name="auth-mode" 
                value="Login" 
                className="invisible w-0" 
                checked={authMode === 'login'}
              />
            </label>
            
            {/* Sign Up Tab */}
            <label 
              className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-md px-2 ${
                authMode === 'signup' 
                  ? 'bg-white dark:bg-slate-700 shadow-sm text-primary dark:text-blue-400' 
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              } text-sm font-semibold leading-normal transition-all`}
              onClick={() => setAuthMode('signup')}
            >
              <span className="truncate">Sign Up</span>
              <input 
                type="radio" 
                name="auth-mode" 
                value="Sign Up" 
                className="invisible w-0" 
                checked={authMode === 'signup'}
              />
            </label>
          </div>
        </div>
        
        {/* Auth Form */}
        <form onSubmit={authMode === 'login' ? handleLogin : handleSignup} className="flex flex-col gap-5">
          {/* Email Field */}
          <label className="flex flex-col w-full">
            <p className="text-slate-900 dark:text-slate-200 text-sm font-medium leading-normal pb-2">Email Address</p>
            <div className="flex w-full items-stretch rounded-lg group focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-1 dark:focus-within:ring-offset-slate-900">
              <div className="text-slate-400 dark:text-slate-500 flex bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 border-r-0 rounded-l-lg items-center justify-center pl-4 transition-colors group-focus-within:border-primary group-focus-within:text-primary">
                <span className="material-symbols-outlined">mail</span>
              </div>
              <input 
                type="email" 
                placeholder="Enter your email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white focus:outline-0 focus:ring-0 focus:border-primary h-12 placeholder:text-slate-400 dark:placeholder:text-slate-600 px-3 text-base font-normal leading-normal transition-colors border-l-0"
                required
              />
            </div>
          </label>
          
          {/* Password Field */}
          <label className="flex flex-col w-full">
            <div className="flex justify-between items-baseline pb-2">
              <p className="text-slate-900 dark:text-slate-200 text-sm font-medium leading-normal">Password</p>
            </div>
            <div className="flex w-full items-stretch rounded-lg group focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-1 dark:focus-within:ring-offset-slate-900">
              <div className="text-slate-400 dark:text-slate-500 flex bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 border-r-0 rounded-l-lg items-center justify-center pl-4 transition-colors group-focus-within:border-primary group-focus-within:text-primary">
                <span className="material-symbols-outlined">lock</span>
              </div>
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="Enter your password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="flex w-full min-w-0 flex-1 resize-none overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white focus:outline-0 focus:ring-0 focus:border-primary h-12 placeholder:text-slate-400 dark:placeholder:text-slate-600 px-3 text-base font-normal leading-normal transition-colors border-x-0" 
                required
              />
              <div 
                className="text-slate-400 dark:text-slate-500 flex cursor-pointer hover:text-slate-600 dark:hover:text-slate-300 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 border-l-0 rounded-r-lg items-center justify-center pr-4 transition-colors group-focus-within:border-primary"
                onClick={() => setShowPassword(!showPassword)}
              >
                <span className="material-symbols-outlined text-[20px]">
                  {showPassword ? 'visibility_off' : 'visibility'}
                </span>
              </div>
            </div>
            <a href="#" className="text-primary hover:text-blue-700 dark:hover:text-blue-400 text-sm font-medium pt-2 self-end transition-colors">Forgot Password?</a>
          </label>
          
          {/* Action Button */}
          <button 
            type="submit" 
            disabled={loading}
            className="mt-2 w-full rounded-lg bg-primary py-3.5 px-4 text-center text-sm font-bold text-white shadow-md hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-900 transition-all flex justify-center items-center gap-2"
          >
            {loading ? (
              <>
                <span className="material-symbols-outlined animate-spin">progress_activity</span>
                {authMode === 'login' ? 'Logging In...' : 'Signing Up...'}
              </>
            ) : (
              <>
                {authMode === 'login' ? 'Log In' : 'Sign Up'}
                <span className="material-symbols-outlined text-sm">login</span>
              </>
            )}
          </button>
        </form>
        
        {/* Biometrics / Divider */}
        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-slate-200 dark:border-slate-700"></div>
          <span className="flex-shrink-0 mx-4 text-slate-400 dark:text-slate-500 text-xs font-medium uppercase">Or continue with</span>
          <div className="flex-grow border-t border-slate-200 dark:border-slate-700"></div>
        </div>
        
        {/* Biometric Button */}
        <button 
          type="button"
          className="w-full flex justify-center items-center gap-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 py-2.5 px-4 text-sm font-medium text-slate-700 dark:text-slate-200 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-200 dark:focus:ring-slate-700 transition-all"
        >
          <span className="material-symbols-outlined text-primary">face</span>
          Sign in with Face ID
        </button>
      </div>
      
      <div className="mt-8 text-center px-6 pb-8">
        <p className="text-slate-500 dark:text-slate-400 text-sm">
          {authMode === 'login' 
            ? "Don't have an account? " 
            : "Already have an account? "}
          <button 
            onClick={toggleAuthMode}
            className="text-primary font-medium hover:underline"
          >
            {authMode === 'login' ? 'Sign up' : 'Log in'}
          </button>
        </p>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-2">
          Having trouble? <a href="#" className="text-primary font-medium hover:underline">Contact Support</a>
        </p>
      </div>
    </div>
  );
};

export default Login;