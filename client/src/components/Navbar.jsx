import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Stethoscope, User, LogOut, Menu, X } from 'lucide-react';

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [scrolled, setScrolled] = useState(false);
    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Symptom Checker', path: '/checker' },
        { name: 'About Model', path: '/model' },
        { name: 'Prevention', path: '/prevention' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.05)] py-3' : 'bg-transparent py-6'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="bg-gradient-to-tr from-[#2563EB] to-[#1E40AF] p-2.5 rounded-xl group-hover:scale-110 transition-transform duration-300 shadow-sm">
                            <Stethoscope className="h-6 w-6 text-white" />
                        </div>
                        <span className="font-extrabold text-2xl tracking-tight text-slate-800 transition-colors">MediAI Predict</span>
                    </Link>

                    <div className="hidden lg:flex space-x-1">
                        {navLinks.map((link) => {
                            const isActive = location.pathname === link.path;
                            return (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className={`px-5 py-2.5 rounded-full font-bold transition-all duration-300 ${isActive ? 'bg-[#EEF6FF] text-[#1E40AF]' : 'text-[#475569] hover:bg-[#F4F8FF] hover:text-[#2563EB]'}`}
                                >
                                    {link.name}
                                </Link>
                            )
                        })}
                    </div>

                    <div className="hidden lg:flex items-center gap-4">
                        {user ? (
                            <div className="flex items-center gap-4 rounded-full pb-1 pl-1 pr-4 pt-1 transition glass-card border-none bg-white">
                                <Link
                                    to={user.role === 'Doctor' ? '/doctor-dashboard' : '/patient-dashboard'}
                                    className="flex items-center gap-2 hover:text-[#2563EB] transition text-slate-800"
                                >
                                    <div className="bg-[#EEF6FF] p-2 rounded-full shadow-sm text-[#1E40AF]">
                                        <User className="h-4 w-4" />
                                    </div>
                                    <span className="font-semibold text-sm">{user.name}</span>
                                </Link>
                                <div className="w-px h-5 bg-slate-200"></div>
                                <button
                                    onClick={handleLogout}
                                    className="text-slate-400 hover:text-red-500 transition"
                                    title="Logout"
                                >
                                    <LogOut className="h-5 w-5" />
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2">
                                <Link to="/login" className="font-bold px-5 py-2.5 transition rounded-full text-[#475569] hover:text-[#2563EB] hover:bg-[#EEF6FF]">Login</Link>
                                <Link to="/register" className="bg-gradient-to-r from-[#2563EB] to-[#1E40AF] hover:scale-105 text-white px-7 py-3 rounded-full font-bold transition-all shadow-[0_10px_20px_rgba(37,99,235,0.2)]">
                                    Sign Up Free
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
