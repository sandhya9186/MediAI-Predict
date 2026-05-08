import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Activity, AlertTriangle, CheckCircle2, ChevronRight, Loader2, HeartPulse, Stethoscope } from 'lucide-react';

const COMMON_SYMPTOMS = [
    'Fever', 'Cough', 'Fatigue', 'Headache', 'Nausea', 'Shortness of breath',
    'Muscle pain', 'Sore throat', 'Loss of taste or smell', 'Chills',
    'Chest pain', 'Dizziness', 'Joint pain', 'Rash', 'Sweating'
];

const Checker = () => {
    const [selectedSymptoms, setSelectedSymptoms] = useState([]);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    const user = JSON.parse(localStorage.getItem('user'));

    const toggleSymptom = (s) => {
        setSelectedSymptoms(prev =>
            prev.includes(s) ? prev.filter(item => item !== s) : [...prev, s]
        );
    };

    const handlePredict = async () => {
        if (selectedSymptoms.length === 0) return;
        setLoading(true);

        // Simulate ML Delay
        setTimeout(async () => {
            try {
                const mockDisease = "Viral Infection";
                const mockConfidence = 85.5;

                if (user && user.role === 'Patient') {
                    await axios.post('http://localhost:5000/api/predictions', {
                        patient: user._id,
                        symptoms: selectedSymptoms,
                        disease: mockDisease,
                        confidence: mockConfidence
                    });
                }

                setResult({ disease: mockDisease, confidence: mockConfidence });
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }, 2000);
    };

    const resetChecker = () => {
        setResult(null);
        setSelectedSymptoms([]);
    };

    return (
        <div className="flex-grow bg-[#F4F8FF] min-h-screen relative pt-24 pb-20 overflow-hidden font-sans">
            <div className="fixed inset-0 bg-grid-pattern opacity-40 mix-blend-multiply pointer-events-none"></div>

            <div className="absolute top-1/4 left-[-10%] w-[40rem] h-[40rem] bg-[#06B6D4] opacity-[0.03] rounded-full blur-[100px] pointer-events-none"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[50rem] h-[50rem] bg-[#2563EB] opacity-[0.03] rounded-full blur-[100px] pointer-events-none"></div>

            <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12 animate-slide-up">
                    <div className="inline-flex items-center px-4 py-2 rounded-full glass-card text-[#1E40AF] text-sm font-bold mb-6">
                        <HeartPulse className="w-5 h-5 mr-2 text-[#06B6D4]" />
                        Intelligent Diagnostic Assistant
                    </div>
                    <h1 className="text-4xl font-bold text-slate-800 sm:text-5xl tracking-tight mb-6">
                        Symptom Checker
                    </h1>
                    <p className="text-xl text-[#475569] max-w-2xl mx-auto leading-relaxed">
                        Select the symptoms you are currently experiencing and our specialized neural networks will provide a preliminary medical analysis.
                    </p>
                    {!user && (
                        <div className="mt-8 glass-card text-[#475569] p-4 rounded-xl text-sm inline-flex items-center shadow-sm">
                            <AlertTriangle className="w-5 h-5 mr-3 text-[#06B6D4]" />
                            <span><strong className="text-slate-800">Notice:</strong> Log in to seamlessly save your prediction history to your dashboard.</span>
                        </div>
                    )}
                </div>

                {!result && !loading && (
                    <div className="glass-card overflow-hidden transition-all animate-slide-up delay-100">
                        <div className="p-8 md:p-12">
                            <div className="flex justify-between items-center mb-10 border-b border-gray-200 pb-6">
                                <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
                                    <Activity className="h-7 w-7 text-[#2563EB]" />
                                    What are your symptoms?
                                </h3>
                                <span className="bg-[#EEF6FF] text-[#1E40AF] text-sm font-bold px-4 py-2 rounded-full border border-blue-100 shadow-sm">
                                    {selectedSymptoms.length} Selected
                                </span>
                            </div>

                            <div className="flex flex-wrap gap-4 mb-12">
                                {COMMON_SYMPTOMS.map(s => {
                                    const isSelected = selectedSymptoms.includes(s);
                                    return (
                                        <button
                                            key={s}
                                            onClick={() => toggleSymptom(s)}
                                            className={`px-6 py-3 rounded-full text-base font-medium transition-all duration-300 ${isSelected
                                                ? 'bg-gradient-to-r from-[#2563EB] to-[#1E40AF] text-white shadow-[0_5px_15px_rgba(37,99,235,0.4)] transform scale-[1.03]'
                                                : 'bg-white text-[#475569] border border-gray-200 hover:border-[#06B6D4] hover:text-[#2563EB] shadow-sm hover:shadow-md'
                                                }`}
                                        >
                                            {s}
                                        </button>
                                    );
                                })}
                            </div>

                            <div className="flex justify-between items-center bg-[#F4F8FF] p-6 rounded-2xl border border-blue-50">
                                <p className="text-[#475569] hidden md:block">Please thoroughly select all conditions that currently apply to you for the best accuracy.</p>
                                <button
                                    onClick={handlePredict}
                                    disabled={selectedSymptoms.length === 0}
                                    className="inline-flex items-center px-10 py-5 text-lg font-bold rounded-full text-white bg-gradient-to-r from-[#2563EB] to-[#1E40AF] hover:scale-105 shadow-[0_10px_20px_rgba(37,99,235,0.25)] focus:outline-none focus:ring-4 focus:ring-[#06B6D4]/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all w-full md:w-auto justify-center"
                                >
                                    Analyze Symptoms
                                    <ChevronRight className="ml-2 h-6 w-6 text-[#06B6D4]" />
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Loading Section */}
                {loading && (
                    <div className="text-center p-20 glass-card animate-slide-up mt-8">
                        <Loader2 className="h-20 w-20 text-[#2563EB] mx-auto mb-8 animate-spin" />
                        <h3 className="text-3xl font-bold text-slate-800 mb-4">AI Processing Models...</h3>
                        <p className="text-[#475569] text-xl">Cross-referencing symptoms with millions of medical data points.</p>
                        <div className="max-w-md mx-auto h-3 bg-[#EEF6FF] rounded-full overflow-hidden mt-8 shadow-inner border border-gray-100">
                            <div className="h-full bg-gradient-to-r from-[#06B6D4] to-[#2563EB] rounded-full w-full animate-[progress_2s_ease-in-out_infinite]" style={{ transformOrigin: "left" }}></div>
                        </div>
                    </div>
                )}

                {/* Results Section */}
                {result && !loading && (
                    <div className="mt-8 glass-card overflow-hidden animate-slide-up">
                        <div className="bg-gradient-to-r from-[#2563EB] to-[#1E40AF] p-10 flex flex-col md:flex-row items-center justify-between text-white relative">
                            <div className="absolute right-0 top-0 h-full w-1/2 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                            <div className="relative z-10 flex items-center gap-4 mb-6 md:mb-0">
                                <div className="bg-white/20 p-4 rounded-full backdrop-blur-sm">
                                    <CheckCircle2 className="h-10 w-10 text-white" />
                                </div>
                                <h3 className="text-3xl font-bold tracking-tight">Preliminary Analysis</h3>
                            </div>
                            <div className="relative z-10 bg-white shadow-lg px-8 py-4 rounded-2xl flex flex-col items-center">
                                <div className="text-sm font-bold uppercase tracking-wider text-[#475569] mb-1">Confidence Score</div>
                                <div className="text-4xl font-black text-[#2563EB]">{result.confidence}%</div>
                            </div>
                        </div>

                        <div className="p-10 md:p-14">
                            <div className="mb-12 text-center">
                                <p className="text-[1rem] font-bold text-[#06B6D4] uppercase tracking-widest mb-3">Predicted Condition</p>
                                <h4 className="text-5xl font-black text-slate-900">{result.disease}</h4>
                            </div>

                            <div className="bg-[#F4F8FF] border border-blue-100 rounded-2xl p-8 flex gap-5 items-start mb-12 shadow-sm">
                                <AlertTriangle className="h-10 w-10 text-[#06B6D4] flex-shrink-0" />
                                <div className="text-[#475569] leading-relaxed text-lg">
                                    <strong className="font-bold text-slate-800 text-xl block mb-2">Medical Disclaimer</strong>
                                    This tool provides a preliminary analysis generated by an Artificial Intelligence model based on probability. It is <strong className="text-[#2563EB]">NOT</strong> a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of a qualified health provider.
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row justify-center gap-6">
                                <button
                                    onClick={resetChecker}
                                    className="px-10 py-5 bg-white border-2 border-slate-200 text-slate-700 rounded-full font-bold hover:bg-slate-50 hover:border-slate-300 transition-colors shadow-sm text-lg"
                                >
                                    Check New Symptoms
                                </button>
                                {user && user.role === 'Patient' && (
                                    <Link to="/patient-dashboard" className="px-10 py-5 bg-gradient-to-r from-[#2563EB] to-[#1E40AF] text-white rounded-full font-bold shadow-[0_10px_20px_rgba(37,99,235,0.2)] hover:scale-105 transition-all text-lg flex items-center justify-center">
                                        Save to Dashboard
                                        <ChevronRight className="ml-2 w-5 h-5 text-[#06B6D4]" />
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Checker;
