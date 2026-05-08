import React from 'react';
import { Stethoscope, Heart, Github, Twitter, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-slate-900 border-t border-slate-800 text-slate-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-1">
                        <Link to="/" className="flex items-center gap-2 mb-4">
                            <Stethoscope className="h-8 w-8 text-primary" />
                            <span className="font-bold text-xl text-white">MediAI Predict</span>
                        </Link>
                        <p className="text-slate-400 text-sm">
                            Empowering healthcare with AI. Get accurate disease predictions based on symptoms using advanced machine learning algorithms.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm text-slate-400">
                            <li><Link to="/checker" className="hover:text-primary transition">Symptom Checker</Link></li>
                            <li><Link to="/model" className="hover:text-primary transition">About our Model</Link></li>
                            <li><Link to="/prevention" className="hover:text-primary transition">Health Prevention</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4">Support</h3>
                        <ul className="space-y-2 text-sm text-slate-400">
                            <li><Link to="/contact" className="hover:text-primary transition">Contact Us</Link></li>
                            <li><Link to="/faq" className="hover:text-primary transition">FAQ</Link></li>
                            <li><Link to="/privacy" className="hover:text-primary transition">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4">Connect</h3>
                        <div className="flex space-x-4">
                            <a href="#" className="text-slate-400 hover:text-white transition"><Twitter className="h-5 w-5" /></a>
                            <a href="#" className="text-slate-400 hover:text-white transition"><Github className="h-5 w-5" /></a>
                            <a href="#" className="text-slate-400 hover:text-white transition"><Linkedin className="h-5 w-5" /></a>
                        </div>
                        <p className="mt-4 text-sm text-slate-400 flex items-center gap-1">
                            Made with <Heart className="h-4 w-4 text-red-500 fill-red-500" /> by AI
                        </p>
                    </div>
                </div>
                <div className="border-t border-slate-800 mt-8 pt-8 text-center text-sm text-slate-500">
                    © {new Date().getFullYear()} MediAI Predict. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
