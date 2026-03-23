import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';

const Login: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await fetch("http://localhost/weburea_moderator-app/api/login.php", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password })
            });
            const data = await res.json();
            if (data.success) {
                localStorage.setItem('user', JSON.stringify(data.user));
                navigate('/dashboard');
            } else {
                setMessage(data.error || "Login failed");
            }
        } catch (err) {
            setMessage("Error connecting to server");
        }
    };

    return (
        <div className="min-h-screen flex bg-white">
            {/* Left Side - Marketing/Info */}
            <div className="hidden md:flex w-1/2 bg-gradient-to-br from-[#FF8A00] to-[#FFB800] relative overflow-hidden flex-col justify-between p-12">
                {/* Grid Overlay */}
                <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none"></div>
                
                {/* Logo Section */}
                <div className="relative z-10 flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-lg transform rotate-3">
                        <img src="/images/logo.svg" alt="W" className="w-6 h-6" />
                    </div>
                    <span className="text-2xl font-bold text-white tracking-tight">Weburea</span>
                </div>

                {/* Main Content */}
                <div className="relative z-10 max-w-xl">
                    <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-8 drop-shadow-sm">
                        Run Your Weekly Meetings Smoothly
                    </h1>
                    <p className="text-white/90 text-xl font-medium max-w-lg leading-relaxed">
                        Log in to participate in the weekly moderator rotation and manage your meeting flow.
                    </p>
                </div>

                {/* Footer Info */}
                <div className="relative z-10">
                    <p className="text-white/80 text-sm max-w-xs leading-relaxed mb-6">
                        Used by Weburea co-founders to assign weekly moderators for Sunday and Wednesday meetings.
                    </p>
                    <div className="flex items-center gap-4 text-xs font-semibold text-white/60">
                        <span>© 2024 Weburea Inc.</span>
                        <span className="w-1 h-1 bg-white/40 rounded-full"></span>
                        <Link to="/privacy" className="hover:text-white transition-colors underline decoration-white/20 underline-offset-4">Privacy Policy</Link>
                    </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
                <div className="absolute top-1/2 -right-32 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
            </div>

            {/* Right Side - Form */}
            <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-16 bg-gray-50/50">
                <div className="w-full max-w-md">
                    <div className="mb-10 text-center md:text-left">
                        {/* Mobile Logo */}
                        <div className="md:hidden flex items-center justify-center gap-2 mb-8">
                             <img src="/images/logo.svg" alt="Logo" className="w-10 h-10" />
                             <span className="text-2xl font-bold text-gray-900">Weburea</span>
                        </div>
                        
                        <h2 className="text-4xl font-extrabold text-gray-900 mb-3 tracking-tight">Welcome Back</h2>
                        <p className="text-gray-500 font-medium">Please enter your details to sign in.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="input-label">Email Address</label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                    <Mail size={18} />
                                </span>
                                <input 
                                    type="email" 
                                    className="input-field shadow-sm"
                                    placeholder="name@company.com"
                                    value={email} 
                                    onChange={(e) => setEmail(e.target.value)} 
                                    required 
                                />
                            </div>
                        </div>

                        <div>
                            <div className="flex justify-between items-center mb-1.5">
                                <label className="input-label mb-0">Password</label>
                                <Link to="/forgot" className="text-xs font-bold text-gray-900 hover:text-weburea-orange transition-colors">Forgot password?</Link>
                            </div>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                    <Lock size={18} />
                                </span>
                                <input 
                                    type={showPassword ? "text" : "password"} 
                                    className="input-field shadow-sm"
                                    placeholder="••••••••"
                                    value={password} 
                                    onChange={(e) => setPassword(e.target.value)} 
                                    required 
                                />
                                <button 
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <input 
                                type="checkbox" 
                                id="remember"
                                className="w-4 h-4 text-weburea-orange border-gray-300 rounded focus:ring-weburea-orange"
                            />
                            <label htmlFor="remember" className="text-sm text-gray-600 font-medium">
                                Remember me for 30 days
                            </label>
                        </div>

                        <button type="submit" className="btn-primary w-full group py-4">
                            Sign In
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>

                    {message && (
                        <div className="mt-6 p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl text-center font-medium">
                            {message}
                        </div>
                    )}

                    <p className="mt-10 text-center text-sm text-gray-500 font-medium">
                        Don't have an account? <Link to="/register" className="text-gray-900 font-extrabold hover:underline">Sign up</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
