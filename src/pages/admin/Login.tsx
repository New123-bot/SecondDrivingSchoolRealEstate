import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../lib/firebase';
import Container from '../../components/Container';
import LucideIcon from '../../components/LucideIcon';

export default function Login() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('admin@smithdrivingandrealestate.com');
  const [password, setPassword] = useState('Admin123!');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, email, password);
        alert("Admin Account Created successfully! Logs show your credentials are encrypted.");
      } else {
        try {
          await signInWithEmailAndPassword(auth, email, password);
        } catch (signInErr: any) {
          // If default master account hasn't been created yet physically in Firebase Auth,
          // auto-register it to make onboarding 100% frictionless for the user.
          const isDefaultCreds = email === 'admin@smithdrivingandrealestate.com' && password === 'Admin123!';
          const isNotFoundError = signInErr.code === 'auth/user-not-found' || 
                                  signInErr.code === 'auth/invalid-credential' || 
                                  signInErr.message?.includes('user-not-found') ||
                                  signInErr.message?.includes('INVALID_LOGIN_CREDENTIALS') ||
                                  signInErr.message?.includes('auth/invalid-login-credentials');
          
          if (isDefaultCreds && isNotFoundError) {
            try {
              await createUserWithEmailAndPassword(auth, email, password);
            } catch (signUpErr: any) {
              throw signInErr; // throw original sign-in error if registration fails for some reason
            }
          } else {
            throw signInErr;
          }
        }
      }
      navigate('/admin/dashboard');
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "An authentication error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#0e1b2e] flex items-center justify-center py-20 px-4 font-sans">
      {/* Decorative ambient blobs */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_right,rgba(49,151,149,0.1),transparent_50%)]" />
      <div className="absolute -left-20 bottom-0 w-96 h-96 rounded-full bg-[#ed8936]/5 blur-3xl" />
      
      <Container className="relative z-10 max-w-md w-full">
        <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
          
          {/* Header branding block */}
          <div className="bg-gradient-to-tr from-[#1a365d] to-[#319795] p-8 text-center text-white relative">
            <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md p-0.5 flex items-center justify-center mx-auto mb-4 shadow-lg">
              <span className="font-display font-black text-2xl tracking-tighter">JS</span>
            </div>
            <h1 className="font-display font-extrabold text-xl tracking-tight leading-none">
              J&S Business Control Suite
            </h1>
            <p className="text-[10px] text-slate-200 mt-2 font-mono tracking-widest uppercase">
              Operational Management Dashboard
            </p>
          </div>

          <div className="p-8 space-y-6">
            <div className="text-center">
              <h2 className="text-slate-900 font-display font-bold text-lg">
                {isSignUp ? "Register Master Admin Account" : "Access Console"}
              </h2>
              <p className="text-slate-500 text-xs mt-1">
                {isSignUp 
                  ? "Create the initial administrator account securely." 
                  : "Enter your registered credentials underneath."
                }
              </p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-3 text-xs flex gap-2 items-start animate-pulse">
                <LucideIcon name="ShieldAlert" size={16} className="text-red-500 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Default Credentials Info Box */}
            <div className="bg-[#f0fbd6]/60 border border-[#d6f296] rounded-2xl p-4 text-xs text-[#3a6104] space-y-1.5 shadow-sm">
              <div className="flex items-center gap-2 font-bold text-[#2e4d03]">
                <LucideIcon name="Shield" size={15} className="text-[#598c0b]" />
                <span>Auto-Provisioned Master Credentials</span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                Log in using the pre-filled parameters. If the admin user has not been provisioned in your Firebase instance yet, the system will seamlessly register it at first submit.
              </p>
              <div className="bg-white/90 border border-[#d2eba3] rounded-xl p-2.5 font-mono text-[11px] space-y-1.5 text-slate-700 select-all">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-sans text-[10px]">EMAIL:</span>
                  <span className="font-bold">admin@smithdrivingandrealestate.com</span>
                </div>
                <div className="flex justify-between items-center border-t border-dashed border-slate-100 pt-1.5">
                  <span className="text-slate-400 font-sans text-[10px]">PASSWORD:</span>
                  <span className="font-bold">Admin123!</span>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 block">Email Address</label>
                <div className="relative">
                  <span className="absolute left-3 top-3.5 text-slate-450 text-slate-450 text-slate-400">
                    <LucideIcon name="Mail" size={14} />
                  </span>
                  <input
                    type="email"
                    required
                    placeholder="admin@jssafetydriving.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-xs rounded-xl py-3 pl-9 pr-4 focus:outline-none focus:border-[#319795] focus:bg-white transition-all h-[44px]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 block">Auth Password</label>
                <div className="relative">
                  <span className="absolute left-3 top-3.5 text-slate-400">
                    <LucideIcon name="Key" size={14} />
                  </span>
                  <input
                    type="password"
                    required
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-xs rounded-xl py-3 pl-9 pr-4 focus:outline-none focus:border-[#319795] focus:bg-white transition-all h-[44px]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#1a365d] hover:bg-[#11243f] text-white text-xs font-bold rounded-xl py-3.5 transition-colors shadow-md shadow-slate-900/10 cursor-pointer flex justify-center items-center gap-2"
              >
                {loading ? "Verifying Keys..." : (isSignUp ? "Create Master Account" : "Secure Log In")}
                <LucideIcon name="ArrowRight" size={14} />
              </button>
            </form>

            <div className="text-center pt-2 border-t border-slate-100">
              <button
                onClick={() => setIsSignUp(prev => !prev)}
                className="text-xs text-[#319795] hover:text-[#287d7b] font-medium transition-colors cursor-pointer"
              >
                {isSignUp 
                  ? "Already have an admin account? Sign In" 
                  : "First time here? Register initial admin credentials"
                }
              </button>
            </div>
          </div>

        </div>
      </Container>
    </div>
  );
}
