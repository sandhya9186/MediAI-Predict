import React, { useState } from 'react';
import { Search, ShieldAlert, HeartPulse, ChevronDown, ChevronUp } from 'lucide-react';

const PREVENTION_DATA = [
    {
        id: 'viral-hepatitis',
        disease: 'Viral Hepatitis',
        tips: [
            'Get vaccinated against Hepatitis A and B.',
            'Practice good hygiene and wash hands regularly.',
            'Avoid sharing personal items like toothbrushes and razors.',
            'Use sterile needles and practice safe sex.'
        ]
    },
    {
        id: 'heart-disease',
        disease: 'Heart Disease',
        tips: [
            'Maintain a balanced diet rich in fruits, vegetables, and whole grains.',
            'Exercise regularly (at least 30 minutes a day).',
            'Avoid smoking and limit alcohol consumption.',
            'Monitor blood pressure and cholesterol levels.'
        ]
    },
    {
        id: 'diabetes',
        disease: 'Diabetes (Type 2)',
        tips: [
            'Maintain a healthy body weight.',
            'Stay physically active.',
            'Eat a healthy plant-based diet.',
            'Skip fad diets and make healthier choices.'
        ]
    },
    {
        id: 'flu',
        disease: 'Influenza (Flu)',
        tips: [
            'Get a yearly flu vaccine.',
            'Wash hands frequently with soap and water.',
            'Avoid close contact with sick individuals.',
            'Cover your mouth and nose when sneezing to prevent droplet spread.'
        ]
    }
];

const Prevention = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [openId, setOpenId] = useState('viral-hepatitis');

    const filteredData = PREVENTION_DATA.filter(item =>
        item.disease.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const toggleAccordion = (id) => {
        setOpenId(openId === id ? null : id);
    };

    return (
        <div className="flex-grow bg-[#F4F8FF] min-h-screen pb-20 pt-24 relative overflow-hidden font-sans animate-slide-up">
            <div className="fixed inset-0 bg-grid-pattern opacity-40 mix-blend-multiply pointer-events-none"></div>
            <div className="absolute top-[-10rem] right-[-10rem] w-[50rem] h-[50rem] bg-[#06B6D4] opacity-[0.03] rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-[-10rem] left-[-10rem] w-[50rem] h-[50rem] bg-[#2563EB] opacity-[0.03] rounded-full blur-[120px] pointer-events-none"></div>

            <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16 pt-8 animate-slide-up">
                    <div className="inline-flex items-center justify-center p-4 glass-card shadow-sm mb-6 border border-white">
                        <ShieldAlert className="h-10 w-10 text-[#2563EB]" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-800 tracking-tight mb-6">
                        Disease Prevention Hub
                    </h1>
                    <p className="text-xl text-[#475569] max-w-2xl mx-auto font-normal leading-relaxed">
                        Prevention is better than cure. Explore our comprehensive guide on how to protect yourself and your loved ones from common health conditions.
                    </p>
                </div>

                {/* Search Bar */}
                <div className="relative max-w-2xl mx-auto mb-12 animate-slide-up delay-100 group">
                    <div className="absolute inset-0 bg-[#2563EB] blur-xl opacity-10 group-focus-within:opacity-20 transition-opacity rounded-[24px]"></div>
                    <div className="glass-card shadow-sm relative flex flex-row items-center border border-white">
                        <Search className="h-6 w-6 text-[#06B6D4] ml-6" />
                        <input
                            type="text"
                            placeholder="Search for a specific disease..."
                            className="w-full px-5 py-5 outline-none text-lg text-slate-800 font-medium bg-transparent placeholder-slate-400"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        {searchTerm && (
                            <button onClick={() => setSearchTerm('')} className="mr-6 p-2 bg-slate-100 text-slate-500 rounded-full hover:bg-slate-200 hover:text-slate-800 font-bold transition-colors">
                                <span className="sr-only">Clear Search</span>
                                &times;
                            </button>
                        )}
                    </div>
                </div>

                {/* Accordion List */}
                <div className="space-y-6 animate-slide-up delay-200">
                    {filteredData.length > 0 ? (
                        filteredData.map((item) => {
                            const isOpen = openId === item.id;
                            return (
                                <div key={item.id} className="glass-card border border-white overflow-hidden transition-all duration-300 hover:shadow-md">
                                    <button
                                        onClick={() => toggleAccordion(item.id)}
                                        className="w-full px-8 py-6 flex items-center justify-between focus:outline-none transition-colors group"
                                    >
                                        <h3 className="text-xl font-bold text-slate-800 flex items-center gap-4 group-hover:text-[#2563EB] transition-colors">
                                            <HeartPulse className={`h-6 w-6 ${isOpen ? 'text-[#06B6D4]' : 'text-[#2563EB]'} transition-colors`} />
                                            {item.disease}
                                        </h3>
                                        <div className={`p-2 rounded-full border transition-all ${isOpen ? 'bg-[#EEF6FF] border-blue-100 text-[#2563EB]' : 'glass-card border-white text-slate-400 group-hover:bg-[#F4F8FF]'}`}>
                                            {isOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                                        </div>
                                    </button>

                                    <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[1000px] opacity-100 pb-8 pt-4' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                                        <div className="px-8 border-t border-slate-100/50 pt-6 mx-4">
                                            <div className="inline-flex mb-5 px-4 py-1.5 bg-[#EEF6FF] text-[#1E40AF] text-xs font-bold rounded-full uppercase tracking-widest border border-blue-50">
                                                Prevention Protocol
                                            </div>
                                            <ul className="space-y-4">
                                                {item.tips.map((tip, index) => (
                                                    <li key={index} className="flex items-start text-[#475569]">
                                                        <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-[#2563EB] to-[#1E40AF] text-white font-bold text-sm shadow-sm mr-4 mt-0.5">
                                                            {index + 1}
                                                        </span>
                                                        <span className="text-lg leading-relaxed">{tip}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            )
                        })
                    ) : (
                        <div className="text-center py-20 glass-card">
                            <ShieldAlert className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                            <p className="text-xl text-[#475569] font-medium mb-6">No prevention data found for "{searchTerm}"</p>
                            <button onClick={() => setSearchTerm('')} className="text-[#2563EB] font-bold text-lg hover:underline transition-all">Clear Search Filter</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Prevention;
