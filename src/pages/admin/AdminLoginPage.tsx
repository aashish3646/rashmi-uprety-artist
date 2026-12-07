import { useState, FormEvent } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Lock, KeyRound, AlertCircle, ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { INTRO_IMAGE } from '../../data/contentData';

export function AdminLoginPage() {
  const [passcode, setPasscode] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as any)?.from?.pathname || '/admin';
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!passcode.trim()) {
      setError('Please enter your studio passcode.');
      return;
    }

    setIsLoading(true);
    const success = await login(passcode);
    setIsLoading(false);

    if (success) {
      navigate(from, { replace: true });
    } else {
      setError('Invalid passcode. Access denied.');
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F1E8] text-[#1C1917] flex items-center justify-center p-4 sm:p-8 font-sans">
      <div className="max-w-4xl w-full bg-[#ECE6DA] border border-[#1C1917]/12 shadow-[0_24px_60px_rgba(28,25,23,0.12)] grid grid-cols-1 md:grid-cols-12 overflow-hidden">
        {/* Left Studio Portrait Column */}
        <div className="hidden md:block md:col-span-5 relative bg-[#1C1917] overflow-hidden">
          <img
            src={INTRO_IMAGE.src}
            alt={INTRO_IMAGE.alt}
            className="w-full h-full object-cover object-[center_18%] opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917] via-[#1C1917]/20 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-[#F5F1E8] space-y-1">
            <span className="block font-sans text-[10px] tracking-[0.26em] uppercase text-[#D69F83]">
              STUDIO ARCHIVE ACCESS
            </span>
            <p className="font-serif text-2xl font-light">
              Rashmi Uprety Monograph CMS
            </p>
          </div>
        </div>

        {/* Right Login Form */}
        <div className="md:col-span-7 p-7 sm:p-12 flex flex-col justify-between space-y-8">
          <div className="space-y-3">
            <div className="w-11 h-11 bg-[#1C1917] text-[#D69F83] flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <span className="block font-sans text-[10px] tracking-[0.26em] uppercase text-[#9E472A]">
                EDITORIAL STUDIO CMS
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl text-[#1C1917] tracking-tight mt-1">
                RASHMI <span className="italic text-[#9E472A]">UPRETY</span>
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-[#665E54] leading-relaxed">
              Authenticate to manage portfolio works, stage repertory, archival plates, and incoming casting inquiries.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="p-3.5 bg-red-950/10 border border-red-800/30 flex items-center gap-2.5 text-xs text-red-800">
                <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-700" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label
                htmlFor="passcode"
                className="block text-[11px] tracking-[0.22em] uppercase font-medium text-[#665E54] mb-2"
              >
                Studio Passcode
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#665E54] pointer-events-none" />
                <input
                  type={showPasscode ? 'text' : 'password'}
                  id="passcode"
                  value={passcode}
                  onChange={(e) => {
                    setPasscode(e.target.value);
                    setError('');
                  }}
                  placeholder="Enter studio passcode..."
                  className="w-full pl-10 pr-11 py-3 min-h-[48px] bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] placeholder:text-[#665E54]/50 focus:outline-none focus:border-[#9E472A] transition-colors"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setShowPasscode(!showPasscode)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#665E54] hover:text-[#1C1917] p-1 cursor-pointer"
                  aria-label={showPasscode ? 'Hide passcode' : 'Show passcode'}
                >
                  {showPasscode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full min-h-[48px] py-3 bg-[#1C1917] text-[#F5F1E8] font-medium text-xs tracking-[0.22em] uppercase hover:bg-[#9E472A] transition-colors focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {isLoading ? 'Verifying Credentials...' : 'Enter Editorial Studio →'}
            </button>
          </form>

          <div className="pt-5 border-t border-[#1C1917]/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#665E54]">
            <Link to="/" className="hover:text-[#9E472A] flex items-center gap-1.5 transition-colors">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Public Portfolio</span>
            </Link>
            <span className="text-[10px] tracking-[0.16em] uppercase text-[#665E54]/80 font-mono">
              Passcode: rashmi2026
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
