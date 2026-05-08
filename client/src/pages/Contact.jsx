import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setTimeout(() => {
            setSubmitted(true);
            setFormData({ name: '', email: '', message: '' });
        }, 800);
    };

    return (
        <div className="flex-grow bg-[#F4F8FF] min-h-screen pt-24 pb-20 relative overflow-hidden font-sans animate-slide-up">
            <div className="fixed inset-0 bg-grid-pattern opacity-40 mix-blend-multiply pointer-events-none"></div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16 pt-8 animate-slide-up">
                    <div className="inline-flex items-center justify-center p-4 glass-card border border-white shadow-sm mb-6">
                        <MessageSquare className="h-10 w-10 text-[#2563EB]" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-800 tracking-tight mb-6">
                        Get in Touch
                    </h1>
                    <p className="text-xl text-[#475569] max-w-2xl mx-auto font-normal leading-relaxed">
                        Have questions about our AI models, technical support, or partnership inquiries? We are here to help.
                    </p>
                </div>

                <div className="max-w-6xl mx-auto glass-card border border-white overflow-hidden flex flex-col lg:flex-row shadow-glass mb-10 animate-slide-up delay-100">

                    {/* Contact Information (Left Side) */}
                    <div className="lg:w-2/5 bg-gradient-to-br from-[#2563EB] to-[#1E40AF] text-white p-12 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#06B6D4] opacity-20 rounded-full blur-3xl mix-blend-screen pointer-events-none"></div>
                        <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#06B6D4] opacity-20 rounded-full blur-2xl mix-blend-screen pointer-events-none"></div>

                        <div className="relative z-10 h-full flex flex-col">
                            <h2 className="text-3xl font-bold mb-4 tracking-tight">Contact Information</h2>
                            <p className="text-blue-100 mb-12 font-medium leading-relaxed">Fill up the form and our professional team will get back to you within 24 hours.</p>

                            <div className="space-y-8 flex-grow">
                                <div className="flex items-start">
                                    <div className="bg-white/20 p-4 rounded-full mr-6 border border-white/20 backdrop-blur-sm shadow-sm">
                                        <Phone className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg mb-1 tracking-wide text-blue-50">Phone</h4>
                                        <p className="text-blue-100 font-medium">+1 (555) 123-4567</p>
                                        <p className="text-blue-100 font-medium">+1 (555) 987-6543</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <div className="bg-white/20 p-4 rounded-full mr-6 border border-white/20 backdrop-blur-sm shadow-sm">
                                        <Mail className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg mb-1 tracking-wide text-blue-50">Email</h4>
                                        <p className="text-blue-100 font-medium">support@mediaipredict.com</p>
                                        <p className="text-blue-100 font-medium">partnerships@mediaipredict.com</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <div className="bg-white/20 p-4 rounded-full mr-6 border border-white/20 backdrop-blur-sm shadow-sm">
                                        <MapPin className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg mb-1 tracking-wide text-blue-50">Headquarters</h4>
                                        <p className="text-blue-100 font-medium">123 Health Tech Avenue</p>
                                        <p className="text-blue-100 font-medium">Innovation District</p>
                                        <p className="text-blue-100 font-medium">San Francisco, CA 94105</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form Section (Right Side) */}
                    <div className="lg:w-3/5 p-12 md:p-16 bg-white/50 backdrop-blur-sm">
                        {submitted ? (
                            <div className="h-full flex flex-col items-center justify-center text-center py-20 animate-in zoom-in duration-500">
                                <div className="w-24 h-24 bg-[#EEF6FF] rounded-full flex items-center justify-center mb-8 shadow-sm border border-blue-50">
                                    <Send className="h-10 w-10 text-[#06B6D4]" />
                                </div>
                                <h3 className="text-3xl font-bold text-slate-800 mb-4 tracking-tight">Message Sent Successfully!</h3>
                                <p className="text-lg text-[#475569] max-w-md mx-auto mb-10 leading-relaxed">
                                    Thank you for reaching out. We have received your message and our clinical support team will be in touch with you shortly.
                                </p>
                                <button
                                    onClick={() => setSubmitted(false)}
                                    className="px-10 py-4 bg-gradient-to-r from-[#2563EB] to-[#1E40AF] text-white font-bold rounded-full shadow-[0_10px_20px_rgba(37,99,235,0.2)] hover:scale-105 transition-all w-full sm:w-auto"
                                >
                                    Send another message
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="h-full flex flex-col">
                                <h2 className="text-3xl font-bold text-slate-800 mb-8 tracking-tight">Send us a Message</h2>

                                <div className="space-y-6 flex-grow">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                                            <input
                                                type="text" id="name" required
                                                className="block w-full px-5 py-4 bg-[#F4F8FF] border border-transparent rounded-2xl focus:ring-2 focus:ring-[#06B6D4] focus:bg-white text-slate-800 font-medium transition-all outline-none placeholder-slate-400"
                                                placeholder="Jane Doe"
                                                value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="email" className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                                            <input
                                                type="email" id="email" required
                                                className="block w-full px-5 py-4 bg-[#F4F8FF] border border-transparent rounded-2xl focus:ring-2 focus:ring-[#06B6D4] focus:bg-white text-slate-800 font-medium transition-all outline-none placeholder-slate-400"
                                                placeholder="jane@example.com"
                                                value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="block text-sm font-bold text-slate-700 mb-2">Your Message</label>
                                        <textarea
                                            id="message" rows="5" required
                                            className="block w-full px-5 py-4 bg-[#F4F8FF] border border-transparent rounded-2xl focus:ring-2 focus:ring-[#06B6D4] focus:bg-white text-slate-800 font-medium transition-all outline-none resize-none placeholder-slate-400"
                                            placeholder="How can we help you today?"
                                            value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        ></textarea>
                                    </div>
                                </div>

                                <div className="mt-10">
                                    <button
                                        type="submit"
                                        className="w-full sm:w-auto inline-flex items-center justify-center px-12 py-5 border border-transparent text-lg font-bold rounded-full shadow-[0_10px_20px_rgba(37,99,235,0.2)] text-white bg-gradient-to-r from-[#2563EB] to-[#1E40AF] hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[#06B6D4]/50 transition-all"
                                    >
                                        Send Message <Send className="ml-3 h-5 w-5 text-[#06B6D4]" />
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
