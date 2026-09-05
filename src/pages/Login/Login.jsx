import React, { useState } from 'react'
import assets from '../../assets/assets'
import { signup, login } from '../../config/firebase'
import { toast } from 'react-toastify'

const Login = () => {
  const [currState, setCurrState] = useState("Sign up");
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [termsError, setTermsError] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [showWarningModal, setShowWarningModal] = useState(false);

  const onSubmitHandler = (event) => {
    event.preventDefault();
    if (currState === "Sign up") {
      if (!termsAccepted) {
        setTermsError(true);
        setShowWarningModal(true);
        toast.error("Please click and accept the Terms and Conditions to create an account.");
        return;
      }
      signup(userName, email, password);
    } else {
      login(email, password);
    }
  };

  const handleCreateAccountClick = (e) => {
    if (currState === "Sign up" && !termsAccepted) {
      // If terms are not accepted, immediately stop submission and show popup
      e.preventDefault();
      setTermsError(true);
      setShowWarningModal(true);
      toast.error("Please click and accept the Terms and Conditions to create an account.");
    }
  };

  const handleStateChange = (newState) => {
    setCurrState(newState);
    setTermsError(false);
    setShowWarningModal(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 relative overflow-hidden">
      {/* Animated background orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/30 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/30 rounded-full blur-[120px] animate-pulse" style={{animationDelay: '2s'}}></div>
      <div className="absolute top-[20%] right-[20%] w-[30%] h-[30%] bg-blue-600/20 rounded-full blur-[100px] animate-pulse" style={{animationDelay: '4s'}}></div>

      {/* Main Card */}
      <div className="relative z-10 w-[90%] max-w-5xl flex flex-col md:flex-row bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
        
        {/* Left branding panel */}
        <div className="hidden md:flex flex-1 flex-col justify-between p-12 bg-indigo-900/40 relative overflow-hidden">
          <div className="relative z-10">
            <img src={assets.logo_big} alt="Logo" className="w-32 mb-8 drop-shadow-md" />
            <p className="text-3xl font-bold text-white mb-8 leading-tight">Connect.<br/>Chat.<br/>Collaborate.</p>
            <div className="space-y-4">
              <div className="flex items-center text-indigo-100 text-lg"><span className="mr-3 text-2xl">💬</span> Real-time messaging</div>
              <div className="flex items-center text-indigo-100 text-lg"><span className="mr-3 text-2xl">👥</span> Group rooms</div>
              <div className="flex items-center text-indigo-100 text-lg"><span className="mr-3 text-2xl">🔒</span> Secure & private</div>
            </div>
          </div>
          {/* Decorative glow inside panel */}
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-indigo-500/40 rounded-full blur-3xl"></div>
        </div>

        {/* Right form panel */}
        <div className="flex-1 p-8 md:p-12 flex flex-col justify-center">
          <div className="mb-8 text-center md:text-left">
            <h2 className="text-3xl font-bold text-white mb-2">{currState === "Sign up" ? "Create Account" : "Welcome Back"}</h2>
            <p className="text-slate-400">{currState === "Sign up" ? "Join the conversation today" : "Sign in to continue"}</p>
          </div>

          <form onSubmit={onSubmitHandler} className="space-y-5">
            {currState === "Sign up" && (
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-300 ml-1">Username</label>
                <input 
                  onChange={(e) => setUserName(e.target.value)} 
                  value={userName} 
                  type="text" 
                  placeholder="Choose a username" 
                  required 
                  className="w-full px-4 py-3 bg-black/20 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                />
              </div>
            )}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-300 ml-1">Email</label>
              <input 
                onChange={(e) => setEmail(e.target.value)} 
                value={email} 
                type="email" 
                placeholder="Enter your email" 
                required 
                className="w-full px-4 py-3 bg-black/20 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-300 ml-1">Password</label>
              <input 
                onChange={(e) => setPassword(e.target.value)} 
                value={password} 
                type="password" 
                placeholder="Enter your password" 
                required 
                className="w-full px-4 py-3 bg-black/20 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              />
            </div>

            {/* Terms and Conditions Checkbox (Required for Sign up) */}
            {currState === "Sign up" && (
              <div className="space-y-1.5 pt-1">
                <div 
                  className={`flex items-start gap-2.5 p-3 rounded-xl border transition-all ${
                    termsError 
                      ? 'bg-rose-500/15 border-rose-500/60 ring-2 ring-rose-500/30 shadow-[0_0_15px_rgba(244,63,94,0.2)]' 
                      : 'bg-black/10 border-white/5 hover:border-white/15'
                  }`}
                >
                  <input 
                    type="checkbox" 
                    id="terms" 
                    required={currState === "Sign up"}
                    checked={termsAccepted}
                    onChange={(e) => {
                      setTermsAccepted(e.target.checked);
                      if (e.target.checked) setTermsError(false);
                    }}
                    className="mt-0.5 w-4 h-4 rounded bg-black/30 border-white/20 text-indigo-600 focus:ring-indigo-500 cursor-pointer accent-indigo-600" 
                  />
                  <div className="text-sm text-slate-300 select-none leading-tight">
                    <label htmlFor="terms" className="cursor-pointer hover:text-white transition-colors">
                      I agree to the{" "}
                    </label>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setShowTermsModal(true);
                      }}
                      className="text-indigo-400 hover:text-indigo-300 underline underline-offset-2 font-medium cursor-pointer transition-colors"
                    >
                      Terms of Service & Privacy Policy
                    </button>
                  </div>
                </div>
                {termsError && (
                  <p className="text-xs text-rose-400 ml-1 font-medium flex items-center gap-1.5 animate-pulse">
                    <span>⚠️</span> Please click and accept the Terms and Conditions to create an account.
                  </p>
                )}
              </div>
            )}

            <button 
              type="submit" 
              onClick={handleCreateAccountClick}
              className="w-full py-3 mt-4 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl shadow-[0_0_20px_rgba(79,70,229,0.3)] transition-all active:scale-[0.98]"
            >
              <span>{currState === "Sign up" ? "Create Account" : "Sign In"}</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
          </form>

          <div className="relative my-8 flex items-center">
            <div className="flex-grow border-t border-white/10"></div>
            <span className="flex-shrink-0 mx-4 text-slate-500 text-sm">or</span>
            <div className="flex-grow border-t border-white/10"></div>
          </div>

          <div className="text-center text-slate-400 text-sm">
            {currState === "Sign up" 
              ? <p>Already have an account? <span onClick={() => handleStateChange("Login")} className="text-indigo-400 font-medium cursor-pointer hover:text-indigo-300 transition-colors">Sign In</span></p> 
              : <p>Don't have an account? <span onClick={() => handleStateChange("Sign up")} className="text-indigo-400 font-medium cursor-pointer hover:text-indigo-300 transition-colors">Create One</span></p>
            }
          </div>
        </div>
      </div>

      {/* Terms and Conditions Required Pop-up Modal */}
      {showWarningModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fadeIn"
          onClick={() => setShowWarningModal(false)}
        >
          <div 
            className="bg-slate-900 border border-amber-500/40 rounded-2xl w-full max-w-md shadow-2xl p-6 relative flex flex-col items-center text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-16 h-16 rounded-full bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-3xl mb-4 text-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.2)]">
              ⚠️
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Terms & Conditions Required</h3>
            <p className="text-slate-300 text-sm mb-6 leading-relaxed">
              Please click and accept the{" "}
              <span className="text-indigo-400 font-semibold">Terms of Service & Privacy Policy</span>{" "}
              before you are able to create an account.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 w-full">
              <button
                type="button"
                onClick={() => {
                  setShowWarningModal(false);
                  setShowTermsModal(true);
                }}
                className="flex-1 py-2.5 px-4 rounded-xl border border-slate-700 hover:bg-slate-800 text-slate-300 font-medium text-sm transition-colors cursor-pointer"
              >
                Read Terms
              </button>
              <button
                type="button"
                onClick={() => {
                  setTermsAccepted(true);
                  setTermsError(false);
                  setShowWarningModal(false);
                  toast.success("Terms & Conditions accepted!");
                }}
                className="flex-1 py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm shadow-md shadow-indigo-600/30 transition-all active:scale-95 cursor-pointer"
              >
                I Agree & Accept
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Terms and Conditions Modal Popup */}
      {showTermsModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn"
          onClick={() => setShowTermsModal(false)}
        >
          <div 
            className="bg-slate-900 border border-white/10 rounded-2xl w-full max-w-lg shadow-2xl p-6 relative max-h-[85vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="text-2xl">📜</span>
                <h3 className="text-xl font-bold text-white">Terms & Conditions</h3>
              </div>
              <button 
                onClick={() => setShowTermsModal(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors text-lg"
              >
                ✕
              </button>
            </div>

            {/* Modal Scrollable Content */}
            <div className="overflow-y-auto py-4 space-y-4 text-slate-300 text-sm pr-2 leading-relaxed">
              <section>
                <h4 className="font-semibold text-white mb-1">1. Acceptance of Terms</h4>
                <p className="text-slate-400">
                  By creating an account and using Connectify, you agree to comply with these terms, our privacy policy, and community guidelines. If you disagree with any part, please refrain from registering.
                </p>
              </section>

              <section>
                <h4 className="font-semibold text-white mb-1">2. User Conduct & Security</h4>
                <p className="text-slate-400">
                  You agree to use Connectify respectfully. Spreading malware, abusive behavior, hate speech, unauthorized automation, or violating others' privacy will result in immediate account termination.
                </p>
              </section>

              <section>
                <h4 className="font-semibold text-white mb-1">3. Privacy & Data Handling</h4>
                <p className="text-slate-400">
                  We prioritize your privacy and communications security. Messages and user data are handled strictly in accordance with security best practices and are not sold to third parties.
                </p>
              </section>

              <section>
                <h4 className="font-semibold text-white mb-1">4. Account Responsibility</h4>
                <p className="text-slate-400">
                  You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.
                </p>
              </section>
            </div>

            {/* Modal Actions */}
            <div className="pt-4 border-t border-white/10 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowTermsModal(false)}
                className="px-4 py-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 font-medium transition-colors text-sm"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  setTermsAccepted(true);
                  setTermsError(false);
                  setShowTermsModal(false);
                  toast.success("Terms & Conditions accepted!");
                }}
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium shadow-md shadow-indigo-600/30 transition-all active:scale-95 text-sm"
              >
                I Agree & Accept
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Login
