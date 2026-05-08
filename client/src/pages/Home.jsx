import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Shield, Brain, ArrowRight } from 'lucide-react';

const Home = () => {
    return (
        <div className="flex flex-col min-h-screen bg-[#F4F8FF] font-sans overflow-hidden">

            {/* Background elements */}
            <div className="fixed inset-0 bg-grid-pattern opacity-40 mix-blend-multiply pointer-events-none"></div>
            <div className="fixed top-[-10%] right-[-5%] w-[50vw] h-[50vw] bg-[#06B6D4] opacity-[0.03] rounded-full blur-[120px] pointer-events-none"></div>
            <div className="fixed bottom-[-10%] left-[-5%] w-[50vw] h-[50vw] bg-[#2563EB] opacity-[0.04] rounded-full blur-[120px] pointer-events-none"></div>

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 z-10 w-full">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Text Content (Left Side) */}
                        <div className="animate-slide-up text-left">
                            <div className="inline-flex items-center px-4 py-2 rounded-full glass-card text-[#1E40AF] text-sm font-bold mb-8">
                                <Activity className="w-4 h-4 mr-2 text-[#06B6D4]" />
                                Next-Generation Health AI
                            </div>
                            <h1 className="text-5xl md:text-[4rem] font-bold tracking-tight mb-8 leading-tight text-slate-800">
                                Predict Diseases with <br className="hidden lg:block" />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] to-[#1E40AF]">
                                    AI-Powered Health Analysis
                                </span>
                            </h1>
                            <p className="text-xl md:text-2xl mb-10 leading-relaxed font-normal text-[#475569]">
                                Experience the future of healthcare. Our advanced machine learning models analyze your symptoms to provide accurate, early disease predictions in seconds.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-5">
                                <Link to="/checker" className="inline-flex items-center justify-center px-10 py-4 text-lg font-bold text-white bg-gradient-to-r from-[#2563EB] to-[#1E40AF] rounded-full shadow-[0_10px_30px_rgba(37,99,235,0.25)] hover:scale-105 hover:shadow-[0_15px_40px_rgba(37,99,235,0.4)] transition-all duration-300">
                                    Start Diagnosis
                                    <ArrowRight className="ml-3 h-5 w-5 text-[#06B6D4]" />
                                </Link>
                                <Link to="/model" className="inline-flex items-center justify-center px-10 py-4 text-lg font-bold text-[#1E40AF] glass-card hover:scale-105 hover:bg-white transition-all duration-300">
                                    Learn How It Works
                                </Link>
                            </div>
                        </div>

                        {/* Image Content (Right Side) */}
                        <div className="animate-slide-up delay-200 mt-12 lg:mt-0 flex justify-center lg:justify-end relative">
                            <div className="absolute inset-0 bg-gradient-to-tr from-[#06B6D4]/30 to-[#2563EB]/30 rounded-full blur-[80px] z-0 pointer-events-none"></div>
                            <img
                                src="/doctor-image.png"
                                alt="Professional doctor wearing a stethoscope"
                                className="relative z-10 w-full max-w-md lg:max-w-lg h-auto object-cover rounded-[32px] glass-card p-3 shadow-[0_20px_50px_rgba(37,99,235,0.15)] animate-in fade-in zoom-in duration-1000"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-24 relative z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16 animate-slide-up">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">Why Choose MediAI Predict?</h2>
                        <p className="text-lg max-w-2xl mx-auto text-[#475569]">We combine cutting-edge artificial intelligence with validated medical data to bring you reliable health insights instantly.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Feature 1 */}
                        <div className="glass-card p-10 hover:-translate-y-2 transition-transform duration-300 animate-slide-up delay-100 flex flex-col items-center text-center">
                            <div className="w-16 h-16 bg-[#EEF6FF] rounded-full flex items-center justify-center mb-6 shadow-sm border border-[#2563EB]/10">
                                <Brain className="h-8 w-8 text-[#2563EB]" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-800 mb-4">Advanced ML Models</h3>
                            <p className="text-[#475569] leading-relaxed">Powered by state-of-the-art Random Forest and Decision Tree algorithms trained on massive healthcare datasets for unparalleled accuracy.</p>
                        </div>
                        {/* Feature 2 */}
                        <div className="glass-card p-10 hover:-translate-y-2 transition-transform duration-300 animate-slide-up delay-200 flex flex-col items-center text-center">
                            <div className="w-16 h-16 bg-[#EEF6FF] rounded-full flex items-center justify-center mb-6 shadow-sm border border-[#06B6D4]/10">
                                <Activity className="h-8 w-8 text-[#06B6D4]" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-800 mb-4">Instant Analysis</h3>
                            <p className="text-[#475569] leading-relaxed">Get your preliminary diagnosis results in seconds, available 24/7 without the friction of waiting weeks for an initial appointment.</p>
                        </div>
                        {/* Feature 3 */}
                        <div className="glass-card p-10 hover:-translate-y-2 transition-transform duration-300 animate-slide-up delay-300 flex flex-col items-center text-center">
                            <div className="w-16 h-16 bg-[#EEF6FF] rounded-full flex items-center justify-center mb-6 shadow-sm border border-[#1E40AF]/10">
                                <Shield className="h-8 w-8 text-[#1E40AF]" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-800 mb-4">Secure & Private</h3>
                            <p className="text-[#475569] leading-relaxed">Your personal health data is encrypted and securely stored. We prioritize complete patient confidentiality and algorithmic transparency above all.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
