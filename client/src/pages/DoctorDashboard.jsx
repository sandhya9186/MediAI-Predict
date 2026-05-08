import React, { useEffect, useState } from 'react';
import { Users, Activity, MessageSquare, TrendingUp } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const DoctorDashboard = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    const navigate = useNavigate();

    useEffect(() => {
        if (!user || user.role !== 'Doctor') {
            navigate('/login');
        }
    }, [user, navigate]);

    return (
        <div className="flex-grow bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h1 className="text-3xl font-extrabold text-gray-900">Doctor Dashboard</h1>
                        <p className="mt-2 text-gray-600">Dr. {user?.name}</p>
                    </div>
                    <Link to="/chat" className="px-5 py-2.5 bg-primary text-white font-medium rounded-lg shadow-sm hover:bg-blue-700 transition flex items-center gap-2">
                        <MessageSquare className="h-5 w-5" /> Open Patient Chats
                    </Link>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4">
                        <div className="p-4 bg-blue-100 rounded-xl">
                            <Users className="h-8 w-8 text-primary" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500">Total Patients</p>
                            <h3 className="text-2xl font-bold text-gray-900">124</h3>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4">
                        <div className="p-4 bg-teal-100 rounded-xl">
                            <Activity className="h-8 w-8 text-teal-600" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500">Predictions Today</p>
                            <h3 className="text-2xl font-bold text-gray-900">18</h3>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4">
                        <div className="p-4 bg-purple-100 rounded-xl">
                            <TrendingUp className="h-8 w-8 text-purple-600" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500">Accuracy Rate</p>
                            <h3 className="text-2xl font-bold text-gray-900">92.4%</h3>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="p-6 border-b border-slate-200">
                        <h3 className="text-xl font-semibold text-gray-900">Recent Patient Activity</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Patient Name</th>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Condition Predicted</th>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Confidence</th>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                    <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {/* Mock Data for UI presentation */}
                                <tr>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">John Doe</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Viral Infection</td>
                                    <td className="px-6 py-4 whitespace-nowrap"><span className="px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">89%</span></td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Today, 10:30 AM</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button className="text-primary hover:text-blue-900">Message</button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DoctorDashboard;
