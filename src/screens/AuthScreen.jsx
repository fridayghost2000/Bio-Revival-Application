import { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, CheckCircle2, Mail, Lock, User, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/bioRevivalData';
import { useApp } from '../context/AppContext';

export default function AuthScreen() {
  const { authMode, setAuthMode, setAppFlow, setUser, showToast } = useApp();
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('Alex Mercer');
  const [email, setEmail] = useState('alex@gourmetkitchen.com');
  const [phone, setPhone] = useState('+1 (561) 555-0192');
  const [password, setPassword] = useState('••••••••');
  const [otp, setOtp] = useState(['4', '8', '2', '9']);

  const completeAuth = () => {
    setUser({
      name: name || 'Bio Revival Member',
      email: email || 'member@bio-revival.com',
      phone,
      isLoggedIn: true,
    });
    setAuthMode('success');
  };

  if (authMode === 'success') {
    return (
      <div className="min-h-full bg-white flex flex-col items-center justify-between px-6 py-12 text-center">
        <div />
        <div className="flex flex-col items-center">
          <div className="w-20 h-20 rounded-full bg-[#E8F7EF] flex items-center justify-center mb-5">
            <CheckCircle2 className="w-11 h-11 text-[#00A859]" />
          </div>
          <h2 className="text-2xl font-extrabold text-[#111827]">Welcome to Bio Revival!</h2>
          <p className="text-sm text-[#6B7280] mt-2 max-w-[280px]">
            Your account is ready. Explore our signature Burst Active gourmet pearls and delicacies.
          </p>
        </div>
        <button
          onClick={() => setAppFlow('app')}
          className="w-full h-12 rounded-2xl bg-[#00A859] text-white font-semibold text-sm hover:bg-[#008F4B]"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-full bg-white flex flex-col px-6 pt-5 pb-8">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => {
            if (authMode === 'forgot' || authMode === 'otp' || authMode === 'reset') {
              setAuthMode('login');
            } else {
              setAppFlow('app');
            }
          }}
          className="w-10 h-10 rounded-full border border-[#E5E7EB] flex items-center justify-center text-[#111827]"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <img src={BRAND_INFO.logo} alt="Bio Revival" className="h-8 object-contain" />
        <button
          onClick={() => setAppFlow('app')}
          className="text-xs font-semibold text-[#00A859]"
        >
          Guest
        </button>
      </div>

      {authMode === 'login' && (
        <div className="flex-1 flex flex-col">
          <h1 className="text-2xl font-extrabold text-[#111827]">Sign In</h1>
          <p className="text-sm text-[#6B7280] mt-1">
            Welcome back to Bio Revival Gourmet Store
          </p>

          <div className="space-y-4 mt-7">
            <div>
              <label className="text-xs font-semibold text-[#111827] block mb-1.5">Email Address</label>
              <div className="flex items-center gap-2.5 h-12 px-3.5 rounded-2xl bg-[#F7F8FA] border border-[#E5E7EB] focus-within:border-[#00A859]">
                <Mail className="w-4 h-4 text-[#6B7280]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent text-sm outline-none"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-[#111827] block mb-1.5">Password</label>
              <div className="flex items-center gap-2.5 h-12 px-3.5 rounded-2xl bg-[#F7F8FA] border border-[#E5E7EB] focus-within:border-[#00A859]">
                <Lock className="w-4 h-4 text-[#6B7280]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-transparent text-sm outline-none"
                  placeholder="Enter your password"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="text-[#6B7280]">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setAuthMode('forgot')}
                className="text-xs font-semibold text-[#00A859]"
              >
                Forgot Password?
              </button>
            </div>
          </div>

          <div className="mt-auto pt-6 space-y-4">
            <button
              onClick={completeAuth}
              className="w-full h-12 rounded-2xl bg-[#00A859] text-white font-semibold text-sm hover:bg-[#008F4B]"
            >
              Sign In
            </button>
            <p className="text-xs text-center text-[#6B7280]">
              Don&apos;t have an account?{' '}
              <button onClick={() => setAuthMode('register')} className="font-bold text-[#00A859]">
                Register
              </button>
            </p>
          </div>
        </div>
      )}

      {authMode === 'register' && (
        <div className="flex-1 flex flex-col">
          <h1 className="text-2xl font-extrabold text-[#111827]">Create Account</h1>
          <p className="text-sm text-[#6B7280] mt-1">
            Join Bio Revival for Burst Active gourmet orders
          </p>

          <div className="space-y-3.5 mt-6">
            <div>
              <label className="text-xs font-semibold text-[#111827] block mb-1.5">Full Name</label>
              <div className="flex items-center gap-2.5 h-12 px-3.5 rounded-2xl bg-[#F7F8FA] border border-[#E5E7EB]">
                <User className="w-4 h-4 text-[#6B7280]" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-transparent text-sm outline-none"
                  placeholder="Full name"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-[#111827] block mb-1.5">Email Address</label>
              <div className="flex items-center gap-2.5 h-12 px-3.5 rounded-2xl bg-[#F7F8FA] border border-[#E5E7EB]">
                <Mail className="w-4 h-4 text-[#6B7280]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent text-sm outline-none"
                  placeholder="Email address"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-[#111827] block mb-1.5">Phone Number</label>
              <div className="flex items-center gap-2.5 h-12 px-3.5 rounded-2xl bg-[#F7F8FA] border border-[#E5E7EB]">
                <Phone className="w-4 h-4 text-[#6B7280]" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-transparent text-sm outline-none"
                  placeholder="Phone number"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-[#111827] block mb-1.5">Password</label>
              <div className="flex items-center gap-2.5 h-12 px-3.5 rounded-2xl bg-[#F7F8FA] border border-[#E5E7EB]">
                <Lock className="w-4 h-4 text-[#6B7280]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-transparent text-sm outline-none"
                  placeholder="Create password"
                />
              </div>
            </div>
          </div>

          <div className="mt-auto pt-6 space-y-4">
            <button
              onClick={() => setAuthMode('otp')}
              className="w-full h-12 rounded-2xl bg-[#00A859] text-white font-semibold text-sm hover:bg-[#008F4B]"
            >
              Continue
            </button>
            <p className="text-xs text-center text-[#6B7280]">
              Already have an account?{' '}
              <button onClick={() => setAuthMode('login')} className="font-bold text-[#00A859]">
                Sign In
              </button>
            </p>
          </div>
        </div>
      )}

      {authMode === 'forgot' && (
        <div className="flex-1 flex flex-col">
          <h1 className="text-2xl font-extrabold text-[#111827]">Forgot Password</h1>
          <p className="text-sm text-[#6B7280] mt-1">
            Enter your email to receive a 4-digit verification code.
          </p>
          <div className="mt-7">
            <label className="text-xs font-semibold text-[#111827] block mb-1.5">Email Address</label>
            <div className="flex items-center gap-2.5 h-12 px-3.5 rounded-2xl bg-[#F7F8FA] border border-[#E5E7EB]">
              <Mail className="w-4 h-4 text-[#6B7280]" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>
          </div>
          <button
            onClick={() => {
              showToast('Verification code sent');
              setAuthMode('otp');
            }}
            className="mt-auto w-full h-12 rounded-2xl bg-[#00A859] text-white font-semibold text-sm"
          >
            Send Verification Code
          </button>
        </div>
      )}

      {authMode === 'otp' && (
        <div className="flex-1 flex flex-col">
          <h1 className="text-2xl font-extrabold text-[#111827]">OTP Verification</h1>
          <p className="text-sm text-[#6B7280] mt-1">
            Enter the 4-digit code sent to <span className="font-semibold text-[#111827]">{email}</span>
          </p>
          <div className="grid grid-cols-4 gap-3 mt-8">
            {otp.map((digit, idx) => (
              <input
                key={idx}
                maxLength={1}
                value={digit}
                onChange={(e) => {
                  const next = [...otp];
                  next[idx] = e.target.value;
                  setOtp(next);
                }}
                className="h-14 rounded-2xl bg-[#F7F8FA] border border-[#E5E7EB] focus:border-[#00A859] text-center text-xl font-bold outline-none"
              />
            ))}
          </div>
          <button
            onClick={() => setAuthMode('reset')}
            className="mt-auto w-full h-12 rounded-2xl bg-[#00A859] text-white font-semibold text-sm"
          >
            Verify Code
          </button>
        </div>
      )}

      {authMode === 'reset' && (
        <div className="flex-1 flex flex-col">
          <h1 className="text-2xl font-extrabold text-[#111827]">Reset Password</h1>
          <p className="text-sm text-[#6B7280] mt-1">Create a new password for your account.</p>
          <div className="space-y-4 mt-7">
            <div>
              <label className="text-xs font-semibold text-[#111827] block mb-1.5">New Password</label>
              <div className="flex items-center gap-2.5 h-12 px-3.5 rounded-2xl bg-[#F7F8FA] border border-[#E5E7EB]">
                <Lock className="w-4 h-4 text-[#6B7280]" />
                <input type="password" defaultValue="••••••••" className="w-full bg-transparent text-sm outline-none" />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-[#111827] block mb-1.5">Confirm Password</label>
              <div className="flex items-center gap-2.5 h-12 px-3.5 rounded-2xl bg-[#F7F8FA] border border-[#E5E7EB]">
                <Lock className="w-4 h-4 text-[#6B7280]" />
                <input type="password" defaultValue="••••••••" className="w-full bg-transparent text-sm outline-none" />
              </div>
            </div>
          </div>
          <button
            onClick={completeAuth}
            className="mt-auto w-full h-12 rounded-2xl bg-[#00A859] text-white font-semibold text-sm"
          >
            Save & Continue
          </button>
        </div>
      )}
    </div>
  );
}
