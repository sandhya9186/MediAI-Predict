import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, User, Mail, Lock, Stethoscope, ShieldCheck } from 'lucide-react';
import axios from 'axios';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '', email: '', password: '', role: 'Patient', age: '', gender: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data } = await axios.post('http://localhost:5000/api/auth/register', formData);
            localStorage.setItem('user', JSON.stringify(data));
            navigate(data.role === 'Doctor' ? '/doctor-dashboard' : '/patient-dashboard');
            window.location.reload();
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
            setLoading(false);
        }
    };

    return (
        <div className="flex-grow flex bg-[#F4F8FF] min-h-screen font-sans animate-slide-up">
            <div className="fixed inset-0 bg-grid-pattern opacity-40 mix-blend-multiply pointer-events-none"></div>

            <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:flex-none lg:px-20 xl:px-24 z-10 w-full lg:w-1/2">
                <div className="mx-auto w-full max-w-sm lg:w-[28rem]">
                    <div className="text-left mb-8">
                        <Link to="/" className="inline-flex items-center gap-3 mb-8 group">
                            <div className="bg-gradient-to-tr from-[#2563EB] to-[#1E40AF] p-2.5 rounded-xl group-hover:scale-105 transition-transform shadow-sm">
                                <Stethoscope className="h-6 w-6 text-white" />
                            </div>
                            <span className="font-extrabold text-2xl tracking-tight text-slate-800">MediAI Predict</span>
                        </Link>
                        <h2 className="text-4xl font-extrabold text-slate-800 tracking-tight">Create account</h2>
                        <p className="mt-4 text-lg text-[#475569]">Sign up and get instant access to intelligent health insights.</p>
                    </div>

                    <div className="glass-card p-8 md:p-10 border border-white">
                        {error && <div className="mb-6 bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm font-bold border border-red-100 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-red-500"></div>{error}</div>}

                        <form className="space-y-5" onSubmit={handleSubmit}>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                                <div className="relative rounded-2xl shadow-sm group">
                                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                                        <User className="h-5 w-5 text-slate-400 group-focus-within:text-[#06B6D4] transition-colors" />
                                    </div>
                                    <input
                                        type="text" name="name" required
                                        className="block w-full pl-12 pr-4 py-4 bg-[#F4F8FF] border border-transparent outline-none rounded-2xl focus:ring-2 focus:ring-[#06B6D4] focus:bg-white text-slate-800 font-medium transition-all"
                                        placeholder="Jane Doe"
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                                <div className="relative rounded-2xl shadow-sm group">
                                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                                        <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-[#06B6D4] transition-colors" />
                                    </div>
                                    <input
                                        type="email" name="email" required
                                        className="block w-full pl-12 pr-4 py-4 bg-[#F4F8FF] border border-transparent outline-none rounded-2xl focus:ring-2 focus:ring-[#06B6D4] focus:bg-white text-slate-800 font-medium transition-all"
                                        placeholder="jane@example.com"
                                        onChange={handleChange}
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
                                        type="password" name="password" required
                                        className="block w-full pl-12 pr-4 py-4 bg-[#F4F8FF] border border-transparent outline-none rounded-2xl focus:ring-2 focus:ring-[#06B6D4] focus:bg-white text-slate-800 font-medium transition-all"
                                        placeholder="Create a strong password"
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Account Type</label>
                                <select
                                    name="role"
                                    className="block w-full px-5 py-4 bg-[#F4F8FF] border border-transparent outline-none rounded-2xl focus:ring-2 focus:ring-[#06B6D4] focus:bg-white text-slate-800 font-bold cursor-pointer appearance-none transition-all"
                                    onChange={handleChange}
                                >
                                    <option value="Patient">Patient - I seek healthcare</option>
                                    <option value="Doctor">Doctor - I provide healthcare</option>
                                </select>
                            </div>

                            {formData.role === 'Patient' && (
                                <div className="grid grid-cols-2 gap-4 pt-2 animate-slide-up">
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">Age</label>
                                        <input
                                            type="number" name="age" placeholder="25"
                                            className="block w-full px-5 py-4 bg-[#F4F8FF] border border-transparent outline-none rounded-2xl focus:ring-2 focus:ring-[#06B6D4] focus:bg-white text-slate-800 font-medium transition-all"
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">Gender</label>
                                        <select
                                            name="gender"
                                            className="block w-full px-5 py-4 bg-[#F4F8FF] border border-transparent outline-none rounded-2xl focus:ring-2 focus:ring-[#06B6D4] focus:bg-white text-slate-800 font-medium cursor-pointer appearance-none transition-all"
                                            onChange={handleChange}
                                        >
                                            <option value="">Select</option>
                                            <option value="Male">Male</option>
                                            <option value="Female">Female</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                </div>
                            )}

                            <button
                                type="submit" disabled={loading}
                                className="w-full flex items-center justify-center py-4 px-4 mt-6 border border-transparent rounded-full shadow-[0_10px_20px_rgba(37,99,235,0.2)] text-lg font-bold text-white bg-gradient-to-r from-[#2563EB] to-[#1E40AF] hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[#06B6D4]/50 transition-all disabled:opacity-70 disabled:hover:scale-100"
                            >
                                {loading ? 'Processing...' : 'Create Account'}
                                {!loading && <UserPlus className="ml-2 h-5 w-5 text-[#06B6D4]" />}
                            </button>
                        </form>

                        <div className="mt-8 text-center text-sm border-t border-slate-100 pt-6">
                            <span className="text-[#475569] font-medium">Already have an account? </span>
                            <Link to="/login" className="font-bold text-[#2563EB] hover:text-[#1E40AF] transition ml-1">Sign in instead</Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Decorative Right Side */}
            <div className="hidden lg:flex relative w-0 flex-1 bg-[#EEF6FF] rounded-l-[40px] overflow-hidden my-6 mr-6 border border-white shadow-glass items-center justify-center">
                <div className="absolute inset-0 bg-grid-pattern opacity-50 mix-blend-multiply pointer-events-none"></div>
                <div className="absolute top-1/2 left-1/4 w-[40rem] h-[40rem] bg-[#06B6D4] opacity-5 rounded-full blur-[100px] animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-[40rem] h-[40rem] bg-[#2563EB] opacity-5 rounded-full blur-[100px] animate-pulse"></div>

                <div className="glass-card p-12 max-w-lg relative border-white z-10 text-center">
                    <ShieldCheck className="h-20 w-20 text-[#2563EB] mx-auto mb-8" />
                    <h3 className="text-3xl font-extrabold text-slate-800 mb-6 leading-tight">Your Health, Secured.</h3>
                    <p className="text-[#475569] text-lg leading-relaxed mb-6">
                        Create your secure medical profile to track AI predictions, manage individual health records, and connect with clinical professionals in real-time.
                    </p>
                    <ul className="text-left space-y-4 text-[#475569] bg-white p-6 rounded-2xl shadow-inner border border-slate-100">
                        <li className="flex items-center gap-3">
                            <div className="w-6 h-6 rounded-full bg-[#EEF6FF] flex items-center justify-center text-[#2563EB] font-bold text-xs">✓</div>
                            HIPAA-Compliant Data Storage
                        </li>
                        <li className="flex items-center gap-3">
                            <div className="w-6 h-6 rounded-full bg-[#EEF6FF] flex items-center justify-center text-[#2563EB] font-bold text-xs">✓</div>
                            End-to-End Chat Encryption
                        </li>
                        <li className="flex items-center gap-3">
                            <div className="w-6 h-6 rounded-full bg-[#EEF6FF] flex items-center justify-center text-[#2563EB] font-bold text-xs">✓</div>
                            Instant AI Diagnostics Access
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Register;
