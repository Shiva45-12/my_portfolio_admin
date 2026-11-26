import React, { useState, useEffect, useRef } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function Login() {
  const { login } = useAdmin();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const emailInputRef = useRef(null);

  // Aggressively prevent and clear browser autofill / password manager pre-fills
  useEffect(() => {
    setEmail('');
    setPassword('');
    const t1 = setTimeout(() => {
      setEmail('');
      setPassword('');
      if (emailInputRef.current) {
        emailInputRef.current.value = '';
      }
    }, 50);
    const t2 = setTimeout(() => {
      setEmail('');
      setPassword('');
      if (emailInputRef.current) {
        emailInputRef.current.value = '';
      }
    }, 200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Please enter both email and password.');
      return;
    }
    setError('');
    setIsLoading(true);

    try {
      await login(email.trim(), password.trim(), rememberMe);
    } catch (err) {
      setError(err.message || 'Login failed. Please check credentials or ensure backend is running.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#f1f3f7] flex items-center justify-center p-4 sm:p-6 lg:p-8 font-sans selection:bg-slate-200">
      {/* Centered Floating Card */}
      <div className="w-full max-w-[880px] min-h-[500px] bg-white rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.07)] border border-slate-200/80 overflow-hidden grid grid-cols-1 md:grid-cols-2">
        
        {/* Left Side: 3D Wave Branding Panel */}
        <div className="relative min-h-[260px] md:min-h-[500px] flex flex-col items-center justify-center text-center p-8 sm:p-10 overflow-hidden bg-slate-50">
          {/* Smooth Claymorphic 3D Background */}
          <div
            className="absolute inset-0 bg-cover bg-center opacity-95 transition-transform duration-700 hover:scale-105"
            style={{ backgroundImage: `url('/hero-light-bg.jpg')` }}
          />
          {/* Soft ambient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-white/40" />

          {/* Centered Content */}
          <div className="relative z-10 flex flex-col items-center justify-center max-w-[280px]">
            {/* Logo */}
            <div className="mb-4 sm:mb-5 transition-transform duration-300 hover:scale-105">
              <img
                src="/logo.png"
                alt="SV Logo"
                className="w-32 sm:w-40 h-auto object-contain drop-shadow-sm"
              />
            </div>
            {/* Tagline */}
            <p className="text-xs sm:text-[13px] text-slate-500 font-medium mt-3 tracking-wide">
              Manage. Update. Grow.
            </p>
          </div>
        </div>

        {/* Right Side: Login Form Panel */}
        <div className="bg-white p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
          <div className="my-auto max-w-[340px] w-full mx-auto">
            {/* Header */}
            <div className="text-center mb-7">
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Admin Login
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1.5 font-normal">
                Sign in to access your admin panel
              </p>
            </div>

            {error && (
              <div className="mb-4 p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs text-center font-medium">
                {error}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} autoComplete="off" className="space-y-4">
              {/* Invisible decoy inputs to capture and defeat aggressive browser password managers */}
              <input
                type="text"
                name="prevent_autofill_username"
                tabIndex={-1}
                aria-hidden="true"
                autoComplete="off"
                style={{ position: 'absolute', opacity: 0, height: 0, width: 0, pointerEvents: 'none', zIndex: -1 }}
              />
              <input
                type="password"
                name="prevent_autofill_password"
                tabIndex={-1}
                aria-hidden="true"
                autoComplete="new-password"
                style={{ position: 'absolute', opacity: 0, height: 0, width: 0, pointerEvents: 'none', zIndex: -1 }}
              />

              {/* Email Input */}
              <div className="relative">
                <div className="w-full px-4 py-3 rounded-xl border border-slate-200/90 bg-white flex items-center gap-3 transition-all focus-within:border-black focus-within:ring-1 focus-within:ring-black">
                  {/* Sleek Mail/Inbox Icon */}
                  <svg
                    className="w-4 h-4 text-slate-700 shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="22 12 16 12 14 15 10 15 8 12 2 12"></polyline>
                    <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"></path>
                  </svg>
                  <input
                    ref={emailInputRef}
                    type="email"
                    name="admin_login_email_field"
                    id="admin_login_email_field"
                    autoComplete="off"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full bg-transparent text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                    required
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="relative">
                <div className="w-full px-4 py-3 rounded-xl border border-slate-200/90 bg-white flex items-center gap-3 transition-all focus-within:border-black focus-within:ring-1 focus-within:ring-black">
                  <Lock className="w-4 h-4 text-slate-700 shrink-0" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="admin_login_password_field"
                    id="admin_login_password_field"
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full bg-transparent text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-slate-400 hover:text-slate-600 cursor-pointer transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember me & Forgot Password */}
              <div className="flex items-center justify-between text-xs sm:text-xs pt-1">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded text-black accent-black cursor-pointer"
                  />
                  <span className="text-slate-700 font-medium">Remember me</span>
                </label>

                    
              </div>

              {/* Sign In Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 px-4 rounded-xl bg-black hover:bg-neutral-800 text-white font-semibold text-xs sm:text-sm transition-all shadow-md active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2 disabled:opacity-75 mt-3"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Signing in...</span>
                  </>
                ) : (
                  <span>Sign In</span>
                )}
              </button>
            </form>
          </div>

          {/* Footer Copyright */}
          <div className="mt-8 pt-2 text-center">
            <p className="text-[11px] text-slate-400 font-normal">
              © 2026 Shiva Vishwakarma. All Rights Reserved.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
