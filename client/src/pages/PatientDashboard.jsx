import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Activity, Clock, MessageSquare, ChevronRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const PatientDashboard = () => {
    const [history, setHistory] = useState([]);
    const user = JSON.parse(localStorage.getItem('user'));
    const navigate = useNavigate();

    useEffect(() => {
        if (!user || user.role !== 'Patient') {
            navigate('/login');
            return;
        }
        const fetchHistory = async () => {
            try {
                const { data } = await axios.get(`http://localhost:5000/api/predictions/${user._id}`);
                setHistory(data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchHistory();
    }, [user, navigate]);

    return (
        <div className="flex-grow bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h1 className="text-3xl font-extrabold text-gray-900">Patient Dashboard</h1>
                        <p className="mt-2 text-gray-600">Welcome back, {user?.name}</p>
                    </div>
                    <div className="flex gap-4">
                        <Link to="/checker" className="px-5 py-2.5 bg-primary text-white font-medium rounded-lg shadow-sm hover:bg-blue-700 transition flex items-center gap-2">
                            <Activity className="h-5 w-5" /> Start Diagnosis
                        </Link>
                        <Link to="/chat" className="px-5 py-2.5 bg-white border border-gray-300 text-gray-700 font-medium rounded-lg shadow-sm hover:bg-gray-50 transition flex items-center gap-2">
                            <MessageSquare className="h-5 w-5" /> Chat with Doctor
                        </Link>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="p-6 border-b border-slate-200">
                        <h3 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                            <Clock className="h-6 w-6 text-primary" /> Prediction History
                        </h3>
                    </div>

                    {history.length > 0 ? (
                        <div className="divide-y divide-slate-100">
                            {history.map((record, idx) => (
                                <div key={idx} className="p-6 hover:bg-slate-50 transition flex justify-between items-center cursor-pointer">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="text-lg font-bold text-gray-900">{record.disease}</span>
                                            <span className="px-2.5 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full border border-green-200">
                                                {record.confidence}% Confidence
                                            </span>
                                        </div>
                                        <div className="text-sm text-gray-500 mb-2">
                                            {new Date(record.date).toLocaleDateString(undefined, {
                                                year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
                                            })}
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {record.symptoms.map(s => (
                                                <span key={s} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded border border-gray-200">
                                                    {s}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <ChevronRight className="h-6 w-6 text-gray-400" />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="p-12 text-center text-gray-500">
                            <Activity className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                            <p className="text-lg">No prediction history found.</p>
                            <p className="mt-2 text-sm">Start a new diagnosis to see your records here.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PatientDashboard;
