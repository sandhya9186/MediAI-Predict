import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, Mail, Lock, Stethoscope, HeartPulse } from 'lucide-react';
import axios from 'axios';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data } = await axios.post('http://localhost:5000/api/auth/login', { email, password });
            localStorage.setItem('user', JSON.stringify(data));
            navigate(data.role === 'Doctor' ? '/doctor-dashboard' : '/patient-dashboard');
            window.location.reload();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to login');
            setLoading(false);
        }
    };

    return (
        <div className="flex-grow flex bg-[#F4F8FF] min-h-screen font-sans animate-slide-up">
            {/* Decorative BG pattern */}
            <div className="fixed inset-0 bg-grid-pattern opacity-40 mix-blend-multiply pointer-events-none"></div>

            <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:flex-none lg:px-20 xl:px-24 z-10 w-full lg:w-1/2">
                <div className="mx-auto w-full max-w-sm lg:w-96">
                    <div className="text-left mb-10">
                        <Link to="/" className="inline-flex items-center gap-3 mb-8 group">
                            <div className="bg-gradient-to-tr from-[#2563EB] to-[#1E40AF] p-2.5 rounded-xl group-hover:scale-105 transition-transform shadow-sm">
                                <Stethoscope className="h-6 w-6 text-white" />
                            </div>
                            <span className="font-extrabold text-2xl tracking-tight text-slate-800">MediAI Predict</span>
                        </Link>
                        <h2 className="text-4xl font-extrabold text-slate-800 tracking-tight">Welcome back</h2>
                        <p className="mt-4 text-lg text-[#475569]">Securely sign in to your medical dashboard to view AI insights.</p>
                    </div>

                    <div className="glass-card p-8 md:p-10 border border-white">
                        {error && <div className="mb-6 bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm font-bold border border-red-100 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-red-500"></div>{error}</div>}

                        <form className="space-y-6" onSubmit={handleSubmit}>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                                <div className="relative rounded-2xl shadow-sm group">
                                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                                        <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-[#06B6D4] transition-colors" />
                                    </div>
                                    <input
                                        type="email" required
                                        className="block w-full pl-12 pr-4 py-4 bg-[#F4F8FF] border border-transparent outline-none rounded-2xl focus:ring-2 focus:ring-[#06B6D4] focus:bg-white text-slate-800 font-medium transition-all"
                                        placeholder="you@example.com"
                                        value={email} onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Password</label>
                                <div className="relative rounded-2xl shadow-sm group">
                                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-[#06B6D4] transition-colors" />
                                    </div>
                                    <input
                                        type="password" required
                                        className="block w-full pl-12 pr-4 py-4 bg-[#F4F8FF] border border-transparent outline-none rounded-2xl focus:ring-2 focus:ring-[#06B6D4] focus:bg-white text-slate-800 font-medium transition-all"
                                        placeholder="••••••••"
                                        value={password} onChange={(e) => setPassword(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="flex items-center justify-between mt-2">
                                <div className="flex items-center">
                                    <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 text-[#2563EB] focus:ring-[#06B6D4] border-gray-300 rounded cursor-pointer" />
                                    <label htmlFor="remember-me" className="ml-2 block text-sm font-medium text-[#475569] cursor-pointer">Remember me</label>
                                </div>
                                <div className="text-sm">
                                    <a href="#" className="font-bold text-[#2563EB] hover:text-[#1E40AF] transition">Forgot password?</a>
                                </div>
                            </div>

                            <button
                                type="submit" disabled={loading}
                                className="w-full flex items-center justify-center py-4 px-4 border border-transparent rounded-full shadow-[0_10px_20px_rgba(37,99,235,0.2)] text-lg font-bold text-white bg-gradient-to-r from-[#2563EB] to-[#1E40AF] hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[#06B6D4]/50 transition-all disabled:opacity-70 disabled:hover:scale-100 mt-4"
                            >
                                {loading ? 'Authenticating...' : 'Sign in to Dashboard'}
                                {!loading && <LogIn className="ml-2 h-5 w-5 text-[#06B6D4]" />}
                            </button>
                        </form>

                        <div className="mt-8 text-center text-sm border-t border-slate-100 pt-6">
                            <span className="text-[#475569] font-medium">Don't have an account? </span>
                            <Link to="/register" className="font-bold text-[#2563EB] hover:text-[#1E40AF] transition ml-1">Create an account</Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Soft Blue Abstract Right Side */}
            <div className="hidden lg:block relative w-0 flex-1 bg-[#EEF6FF] rounded-l-[40px] overflow-hidden my-6 mr-6 border border-white shadow-glass">
                <div className="absolute inset-0 bg-grid-pattern opacity-50 mix-blend-multiply pointer-events-none"></div>
                <div className="absolute top-1/2 right-1/4 w-[40rem] h-[40rem] bg-[#06B6D4] opacity-5 rounded-full blur-[100px] animate-pulse"></div>
                <div className="absolute bottom-1/4 left-1/4 w-[40rem] h-[40rem] bg-[#2563EB] opacity-5 rounded-full blur-[100px] animate-pulse"></div>

                <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-16 z-10 w-full">
                    <div className="glass-card p-12 max-w-lg mb-8 relative border-white">
                        <HeartPulse className="h-20 w-20 text-[#2563EB] mx-auto mb-8" />
                        <h3 className="text-3xl font-extrabold text-slate-800 mb-6 leading-tight">Empowering Better Health Decisions</h3>
                        <p className="text-[#475569] text-lg leading-relaxed mb-10">
                            Join thousands utilizing our intelligent Neural Networks to detect abnormalities early with high accuracy.
                        </p>
                        <div className="flex justify-center gap-10">
                            <div className="text-center">
                                <div className="text-[#06B6D4] font-black text-3xl mb-1">96.8%</div>
                                <div className="text-[#475569] font-bold text-sm tracking-wide">ACCURACY</div>
                            </div>
                            <div className="text-center border-l pl-10 border-slate-200">
                                <div className="text-[#06B6D4] font-black text-3xl mb-1">24/7</div>
                                <div className="text-[#475569] font-bold text-sm tracking-wide">AVAILABILITY</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
