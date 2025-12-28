import React, { useState } from 'react';
import { Button, Input } from '../components/UIComponents';
import { Mail, Lock, User, Eye, EyeOff, ArrowLeft, Edit2, Briefcase, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { db } from '../services/DatabaseService';

const Login = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState<'welcome' | 'login' | 'signup'>('welcome');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<'user' | 'organizer' | 'sponsor'>('user');
  const [loading, setLoading] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleAuth = async () => {
    if (!email) return alert('Please enter an email.');
    setLoading(true);

    try {
        if (mode === 'signup') {
            await db.register({
                name: name || 'New User',
                email,
                role: selectedRole
            });
            navigateBasedOnRole(selectedRole);
        } else {
            const user = await db.login(email);
            if (user) {
                navigateBasedOnRole(user.role);
            } else {
                alert('User not found. Try signing up!');
            }
        }
    } catch (error) {
        console.error(error);
        alert('An error occurred.');
    } finally {
        setLoading(false);
    }
  };

  const navigateBasedOnRole = (role: string) => {
    if (role === 'organizer') navigate('/organizer');
    else if (role === 'sponsor') navigate('/sponsor');
    else if (role === 'admin') navigate('/admin');
    else navigate('/home');
  };

  // 1. Welcome Screen
  if (mode === 'welcome') {
    return (
      <div className="min-h-screen relative flex flex-col">
         <div className="absolute inset-0 z-0">
            <img 
                src="https://images.unsplash.com/photo-1448375240586-dfd8f3793306?q=80&w=2000&auto=format&fit=crop" 
                className="w-full h-full object-cover" 
                alt="Forest Background"
            />
            <div className="absolute inset-0 bg-white/10"></div>
         </div>

         <div className="relative z-10 mt-auto bg-white rounded-t-[2.5rem] px-8 pt-12 pb-8 shadow-2xl">
            <div className="flex justify-center mb-6">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-green-500 rounded-full rounded-tr-none flex items-center justify-center">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M2 22h20"/><path d="M12 2v20"/><path d="M20.2 20.2 12 12"/></svg>
                    </div>
                    <span className="text-xl font-bold text-gray-900">Actio</span>
                </div>
            </div>

            <h1 className="text-4xl font-bold text-center text-gray-900 mb-4 leading-tight">
                Together for a Cleaner Planet
            </h1>
            
            <p className="text-center text-gray-500 mb-8 leading-relaxed">
                Find and create local clean-up events. Make a real impact in your community.
            </p>

            <button 
                onClick={() => setMode('signup')}
                className="w-full py-4 bg-green-500 hover:bg-green-600 text-white font-bold rounded-2xl shadow-lg shadow-green-200 active:scale-95 transition-all mb-8"
            >
                Create an Account
            </button>

            <div className="flex flex-col items-center gap-6">
                <p className="text-gray-500 text-sm">
                    Already have an account? <button onClick={() => setMode('login')} className="text-green-600 font-bold ml-1">Log In</button>
                </p>
            </div>
         </div>
      </div>
    );
  }

  // 2. Signup Screen
  if (mode === 'signup') {
      return (
        <div className="min-h-screen bg-white px-6 pt-12 pb-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
                <button onClick={() => setMode('welcome')} className="p-2 -ml-2 text-gray-800 hover:bg-gray-100 rounded-full">
                    <ArrowLeft size={24} />
                </button>
                <h2 className="text-lg font-bold text-gray-900">Create Account</h2>
                <div className="w-8"></div>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Join the Movement</h1>
                <p className="text-gray-500 mb-8">Create an account to start making a difference.</p>

                <div className="space-y-5">
                    <div className="space-y-1.5">
                        <label className="text-sm font-bold text-gray-700 ml-1">Display Name</label>
                        <Input icon={<User size={18} />} value={name} onChange={e => setName(e.target.value)} placeholder="Enter your display name" />
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
                        <Input icon={<Mail size={18} />} value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email" type="email" />
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-sm font-bold text-gray-700 ml-1">Password</label>
                        <div className="relative">
                            <Input 
                                icon={<Lock size={18} />} 
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                placeholder="Create a password" 
                                type={showPassword ? "text" : "password"} 
                            />
                            <button 
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    <div className="space-y-2 pt-2">
                        <label className="text-sm font-bold text-gray-700 ml-1">Role</label>
                        <div className="grid grid-cols-3 gap-2">
                            <button 
                                onClick={() => setSelectedRole('user')}
                                className={`p-2 rounded-xl border-2 text-center transition-all flex flex-col items-center gap-1 ${selectedRole === 'user' ? 'border-green-500 bg-green-50' : 'border-gray-100 bg-gray-50'}`}
                            >
                                <User size={20} className={selectedRole === 'user' ? 'text-green-600' : 'text-gray-400'} />
                                <span className={`text-xs font-bold ${selectedRole === 'user' ? 'text-green-800' : 'text-gray-700'}`}>Volunteer</span>
                            </button>

                            <button 
                                onClick={() => setSelectedRole('organizer')}
                                className={`p-2 rounded-xl border-2 text-center transition-all flex flex-col items-center gap-1 ${selectedRole === 'organizer' ? 'border-green-500 bg-green-50' : 'border-gray-100 bg-gray-50'}`}
                            >
                                <Edit2 size={20} className={selectedRole === 'organizer' ? 'text-green-600' : 'text-gray-400'} />
                                <span className={`text-xs font-bold ${selectedRole === 'organizer' ? 'text-green-800' : 'text-gray-700'}`}>Organizer</span>
                            </button>

                            <button 
                                onClick={() => setSelectedRole('sponsor')}
                                className={`p-2 rounded-xl border-2 text-center transition-all flex flex-col items-center gap-1 ${selectedRole === 'sponsor' ? 'border-green-500 bg-green-50' : 'border-gray-100 bg-gray-50'}`}
                            >
                                <Briefcase size={20} className={selectedRole === 'sponsor' ? 'text-green-600' : 'text-gray-400'} />
                                <span className={`text-xs font-bold ${selectedRole === 'sponsor' ? 'text-green-800' : 'text-gray-700'}`}>Sponsor</span>
                            </button>
                        </div>
                    </div>
                </div>

                <div className="mt-8 pb-8">
                    <Button onClick={handleAuth} disabled={loading}>
                        {loading ? <Loader2 className="animate-spin mx-auto" /> : 'Sign Up'}
                    </Button>
                    <p className="text-center text-gray-500 text-sm mt-6">
                        Already have an account? <button onClick={() => setMode('login')} className="text-green-600 font-bold">Log In</button>
                    </p>
                </div>
            </div>
        </div>
      );
  }

  // 3. Login Screen
  return (
    <div className="min-h-screen bg-white px-6 pt-12 pb-6 flex flex-col">
        <button onClick={() => setMode('welcome')} className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center mb-8 text-gray-600">
          <ArrowLeft size={24} />
        </button>

        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back 👋</h1>
        <p className="text-gray-500 mb-8">Please enter your details to sign in.</p>

        <div className="space-y-4">
          <div className="space-y-1.5">
             <label className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
             <Input icon={<Mail size={20} />} value={email} onChange={e => setEmail(e.target.value)} placeholder="Email Address" type="email" />
          </div>
          
          <div className="space-y-1.5">
             <label className="text-sm font-bold text-gray-700 ml-1">Password</label>
             <div className="relative">
                <Input 
                    icon={<Lock size={20} />} 
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Password" 
                    type={showPassword ? "text" : "password"} 
                />
                <button 
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
             </div>
          </div>

          <div className="text-xs text-gray-400 text-center pt-2">
             Demo: Login as <span onClick={() => { setEmail('org@test.com'); }} className="underline cursor-pointer">Organizer</span>, <span onClick={() => { setEmail('admin@test.com'); }} className="underline cursor-pointer">Admin</span> or <span onClick={() => { setEmail('sponsor@test.com'); }} className="underline cursor-pointer">Sponsor</span>
          </div>
        </div>

        <div className="mt-auto">
            <Button onClick={handleAuth} className="mb-4" disabled={loading}>
                {loading ? <Loader2 className="animate-spin mx-auto" /> : 'Sign In'}
            </Button>
            <p className="text-center text-gray-500 text-sm">
                Don't have an account? <button onClick={() => setMode('signup')} className="text-green-600 font-bold">Sign Up</button>
            </p>
        </div>
    </div>
  );
};

export default Login;