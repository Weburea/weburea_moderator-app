import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, Eye, EyeOff, Calendar, Bell, ArrowRight } from 'lucide-react';

const Register: React.FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState('');
    const [agree, setAgree] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!agree) {
            setMessage("Please agree to the Terms of Service.");
            return;
        }
        try {
            const res = await fetch("http://localhost/weburea_moderator-app/api/register.php", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, password })
            });
            const data = await res.json();
            if (data.success) {
                navigate('/');
            } else {
                setMessage(data.error || "Registration failed");
            }
        } catch (err) {
            setMessage("Error connecting to server");
        }
    };

    return (
        <div className="min-h-screen flex bg-white">
            {/* Left Side - Marketing/Info */}
            <div className="hidden md:flex w-1/2 bg-gradient-to-br from-[#FF8A00] to-[#FFB800] relative overflow-hidden flex-col justify-center p-8 md:p-16">
                {/* Grid Overlay */}
                <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none"></div>
                
                <div className="relative z-10 max-w-xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-white text-xs font-semibold mb-8 border border-white/30">
                        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                        Team Efficiency Redefined
                    </div>

                    <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
                        Join the Moderator Rotation System
                    </h1>

                    <p className="text-white/90 text-lg mb-12">
                        Create your account to participate in weekly moderator selection for team meetings. 
                        Ensure every voice is heard and every meeting stays on track.
                    </p>

                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center text-white shrink-0">
                                <Calendar size={20} />
                            </div>
                            <div>
                                <h3 className="text-white font-semibold">Fair Rotation</h3>
                                <p className="text-white/70 text-sm">Automated scheduling ensures an equitable distribution of roles.</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center text-white shrink-0">
                                <Bell size={20} />
                            </div>
                            <div>
                                <h3 className="text-white font-semibold">Smart Alerts</h3>
                                <p className="text-white/70 text-sm">Get notified when it's your turn to lead the next big discussion.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
            </div>

            {/* Right Side - Form */}
            <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-16 bg-gray-50/50">
                <div className="w-full max-w-md">
                    <div className="mb-10 text-center md:text-left">
                        <img src="/images/logo.svg" alt="Weburea Logo" className="w-12 h-12 mb-8 mx-auto md:mx-0" />
                        <h2 className="text-3xl font-bold text-gray-900 mb-2">Create Your Account</h2>
                        <p className="text-gray-500">Fill in your details to get started with Weburea.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="input-label">Full Name</label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                    <User size={18} />
                                </span>
                                <input 
                                    type="text" 
                                    className="input-field"
                                    placeholder="Enter your full name"
                                    value={name} 
                                    onChange={(e) => setName(e.target.value)} 
                                    required 
                                />
                            </div>
                        </div>

                        <div>
                            <label className="input-label">Email Address</label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                    <Mail size={18} />
                                </span>
                                <input 
                                    type="email" 
                                    className="input-field"
                                    placeholder="name@company.com"
                                    value={email} 
                                    onChange={(e) => setEmail(e.target.value)} 
                                    required 
                                />
                            </div>
                        </div>

                        <div>
                            <label className="input-label">Password</label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                    <Lock size={18} />
                                </span>
                                <input 
                                    type={showPassword ? "text" : "password"} 
                                    className="input-field"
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
                            <p className="mt-2 text-[10px] text-gray-500">Minimum 8 characters with a mix of letters and numbers.</p>
                        </div>

                        <div className="flex items-center gap-2">
                            <input 
                                type="checkbox" 
                                id="agree"
                                checked={agree}
                                onChange={(e) => setAgree(e.target.checked)}
                                className="w-4 h-4 text-weburea-orange border-gray-300 rounded focus:ring-weburea-orange"
                            />
                            <label htmlFor="agree" className="text-sm text-gray-600">
                                I agree to the <Link to="/terms" className="text-blue-600 font-semibold hover:underline">Terms of Service</Link> and <Link to="/privacy" className="text-blue-600 font-semibold hover:underline">Privacy Policy</Link>.
                            </label>
                        </div>

                        <button type="submit" className="btn-primary w-full group">
                            Create Account
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>

                    {message && (
                        <div className="mt-6 p-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-lg text-center">
                            {message}
                        </div>
                    )}

                    <p className="mt-8 text-center text-sm text-gray-600">
                        Already part of the team? <Link to="/" className="text-gray-900 font-bold hover:underline">Log in</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
