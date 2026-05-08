import React from 'react';
import { Brain, Network, Database, Zap, Activity, Hexagon, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Model = () => {
    return (
        <div className="flex-grow bg-[#F4F8FF] min-h-screen pt-24 pb-20 relative overflow-hidden font-sans">
            {/* Background Effects */}
            <div className="fixed inset-0 bg-grid-pattern opacity-40 mix-blend-multiply pointer-events-none"></div>
            <div className="absolute top-[10%] right-[-10%] w-[50rem] h-[50rem] bg-[#06B6D4] opacity-[0.03] rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-[10%] left-[-10%] w-[50rem] h-[50rem] bg-[#2563EB] opacity-[0.03] rounded-full blur-[120px] pointer-events-none"></div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header Subcomponent */}
                <div className="text-center max-w-3xl mx-auto mb-20 pt-8 animate-slide-up">
                    <div className="inline-flex items-center justify-center p-4 bg-white rounded-3xl mb-6 shadow-sm border border-slate-100">
                        <Brain className="h-12 w-12 text-[#2563EB]" />
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold text-slate-800 tracking-tight mb-8">
                        The Science Behind <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] to-[#1E40AF]">
                            MediAI Predict
                        </span>
                    </h1>
                    <p className="text-xl text-[#475569] font-normal leading-relaxed">
                        We leverage state-of-the-art machine learning architectures trained on vast, validated clinical datasets to provide instantaneous, highly accurate preliminary diagnostics.
                    </p>
                </div>

                {/* Core Algorithms Grid */}
                <div className="grid md:grid-cols-2 gap-8 mb-20">
                    {/* Random Forest Card */}
                    <div className="glass-card p-10 hover:-translate-y-2 transition-transform duration-500 animate-slide-up delay-100 group relative overflow-hidden">
                        <div className="absolute -right-10 -top-10 w-40 h-40 bg-[#06B6D4] opacity-5 rounded-full blur-3xl group-hover:opacity-10 transition-all"></div>
                        <div className="flex items-center gap-5 mb-8 relative z-10">
                            <div className="bg-gradient-to-br from-[#2563EB] to-[#1E40AF] p-4 rounded-2xl shadow-md">
                                <Network className="h-8 w-8 text-white" />
                            </div>
                            <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Random Forest</h2>
                        </div>
                        <p className="text-[#475569] leading-relaxed mb-8 relative z-10 text-lg">
                            An ensemble learning method that constructs a multitude of decision trees at training time. It outputs the class that is the mode of the classes of individual trees, correcting the habit of overfitting to their training set.
                        </p>

                        <div className="bg-[#EEF6FF] rounded-2xl p-6 relative z-10 border border-slate-100">
                            <div className="mb-3 flex justify-between items-center text-sm font-bold text-[#1E40AF] tracking-wider">
                                <span>VALIDATION ACCURACY</span>
                                <span className="text-2xl text-[#2563EB]">96.8%</span>
                            </div>
                            <div className="w-full bg-white rounded-full h-4 mb-6 relative overflow-hidden shadow-inner border border-slate-200">
                                <div className="bg-gradient-to-r from-[#06B6D4] to-[#2563EB] h-4 rounded-full" style={{ width: '96.8%' }}></div>
                            </div>

                            <ul className="space-y-3 font-medium text-[#475569]">
                                <li className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-[#06B6D4]" /> High dimensionality handling</li>
                                <li className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-[#06B6D4]" /> Prevents data overfitting</li>
                            </ul>
                        </div>
                    </div>

                    {/* Decision Tree Card */}
                    <div className="glass-card p-10 hover:-translate-y-2 transition-transform duration-500 animate-slide-up delay-200 group relative overflow-hidden">
                        <div className="absolute -right-10 -top-10 w-40 h-40 bg-[#2563EB] opacity-5 rounded-full blur-3xl group-hover:opacity-10 transition-all"></div>
                        <div className="flex items-center gap-5 mb-8 relative z-10">
                            <div className="bg-gradient-to-br from-[#06B6D4] to-[#1E40AF] p-4 rounded-2xl shadow-md">
                                <Hexagon className="h-8 w-8 text-white" />
                            </div>
                            <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Decision Tree</h2>
                        </div>
                        <p className="text-[#475569] leading-relaxed mb-8 relative z-10 text-lg">
                            A flowchart-like structure where each internal node represents a "test" on an attribute, each branch represents the outcome of the test, and each leaf node maps to a specific disease classification.
                        </p>

                        <div className="bg-[#EEF6FF] rounded-2xl p-6 relative z-10 border border-slate-100">
                            <div className="mb-3 flex justify-between items-center text-sm font-bold text-[#1E40AF] tracking-wider">
                                <span>VALIDATION ACCURACY</span>
                                <span className="text-2xl text-[#2563EB]">94.5%</span>
                            </div>
                            <div className="w-full bg-white rounded-full h-4 mb-6 relative overflow-hidden shadow-inner border border-slate-200">
                                <div className="bg-gradient-to-r from-[#06B6D4] to-[#2563EB] h-4 rounded-full" style={{ width: '94.5%' }}></div>
                            </div>

                            <ul className="space-y-3 font-medium text-[#475569]">
                                <li className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-[#06B6D4]" /> Transparent logic parsing</li>
                                <li className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-[#06B6D4]" /> Rapid sequential inference</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Training Data Stats Section */}
                <div className="glass-card p-12 lg:p-16 text-center animate-slide-up delay-300 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#EEF6FF] to-white opacity-80 z-0"></div>
                    <div className="relative z-10 max-w-5xl mx-auto">
                        <Database className="h-16 w-16 mx-auto mb-8 text-[#2563EB] drop-shadow-sm" />
                        <h2 className="text-3xl font-bold text-slate-800 mb-6">Trained on Comprehensive Clinical Data</h2>
                        <p className="text-[#475569] text-xl leading-relaxed mb-12 max-w-3xl mx-auto">
                            Our algorithms draw upon a proprietary dataset featuring over 50,000 anonymized, clinically validated patient records mapping 130+ distinct symptoms to 40+ specific pathological conditions.
                        </p>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {[
                                { val: '50k+', label: 'Clinical Records' },
                                { val: '130+', label: 'Mapped Symptoms' },
                                { val: '40+', label: 'Pathologies' },
                                { val: '< 2s', label: 'Inference Time' }
                            ].map((stat, i) => (
                                <div key={i} className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                                    <div className="text-4xl font-black text-[#2563EB] mb-2">{stat.val}</div>
                                    <div className="text-sm font-bold text-[#475569] tracking-wide">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-20 text-center animate-slide-up delay-300">
                    <Link to="/checker" className="inline-flex items-center justify-center px-10 py-5 text-xl font-bold text-white bg-gradient-to-r from-[#2563EB] to-[#1E40AF] rounded-full shadow-[0_10px_30px_rgba(37,99,235,0.25)] hover:scale-105 transition-all duration-300">
                        Experience the AI Now
                        <Zap className="ml-3 h-6 w-6 text-[#06B6D4]" />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Model;
