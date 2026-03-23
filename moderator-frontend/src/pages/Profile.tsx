import React, { useState } from 'react';
import { Edit3, ChevronRight, Clock, Shield, User, Mail, Briefcase, Calendar } from 'lucide-react';
import Layout from '../components/Layout';

const Profile: React.FC = () => {
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const userString = localStorage.getItem('user');
    const user = userString ? JSON.parse(userString) : null;

    const moderatorHistory = [
        { period: 'Week of Oct 12, 2023', sub: 'Active period', handled: '142', time: '1.2m', status: 'Completed' },
        { period: 'Week of Oct 05, 2023', sub: 'System maintenance overlap', handled: '88', time: '2.5m', status: 'Completed' },
        { period: 'Week of Sept 28, 2023', sub: 'Peak traffic', handled: '215', time: '0.8m', status: 'Completed' },
        { period: 'Week of Sept 21, 2023', sub: 'Onboarding session', handled: '45', time: '4.1m', status: 'Completed' },
        { period: 'Week of Sept 14, 2023', sub: 'Standard operations', handled: '112', time: '1.5m', status: 'Completed' },
    ];

    return (
        <Layout>
            <div className="min-h-screen bg-[#F8FAFC]">
                <div className="max-w-7xl mx-auto p-8">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-[#0F172A]">My Profile</h1>
                        <p className="text-[#64748B] mt-1">Manage your account settings and view history.</p>
                    </div>

                    {/* Main Grid */}
                    <div className="grid grid-cols-12 gap-6 my-6">
                        {/* Left Column - Profile Card */}
                        <div className="col-span-4">
                            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                                {/* Profile Header with Image */}
                                <div className="h-44 bg-gradient-to-r from-[#1E1B4B] to-[#312E81]"></div>

                                {/* Profile Info Section */}
                                <div className="px-8 pb-8">
                                        <div className="flex flex-col md:flex-row gap-6 -mt-20 mb-8 items-center md:items-end text-center md:text-left pt-4">
                                            <div className="w-32 h-32 rounded-2xl border-4 border-white shadow-xl overflow-hidden bg-white shrink-0">
                                                <img 
                                                    src="/images/dashboard/alex.png" 
                                                    alt={user?.name || 'Profile'}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        <div className="flex-1 flex flex-col md:flex-row justify-between items-center md:items-end gap-4 w-full pb-2">
                                            <div>
                                                <h2 className="text-2xl font-bold text-[#0F172A] mb-1">{user?.name || 'User'}</h2>
                                                <p className="text-sm text-[#64748B] flex items-center justify-center md:justify-start gap-2">
                                                    <Mail size={14} />
                                                    {user?.email || 'email@weburea.com'}
                                                </p>
                                            </div>
                                            <span className="px-3 py-1.5 bg-[#FF9F1C] text-white text-xs font-semibold rounded-lg shadow-sm shrink-0 mt-2 md:mt-0">
                                                CO-FOUNDER
                                            </span>
                                        </div>
                                    </div>

                                    {/* Stats Grid */}
                                    <div className="grid grid-cols-2 gap-4 mb-6">
                                        <div className="bg-[#F8FAFC] rounded-xl p-4">
                                            <p className="text-xs text-[#64748B] mb-1">TASKS</p>
                                            <p className="text-2xl font-bold text-[#0F172A]">1,284</p>
                                        </div>
                                        <div className="bg-[#F8FAFC] rounded-xl p-4">
                                            <p className="text-xs text-[#64748B] mb-1">EFFICIENCY</p>
                                            <p className="text-2xl font-bold text-[#0F172A]">98%</p>
                                        </div>
                                    </div>

                                    {/* Account Information */}
                                    <div className="border-t border-gray-100 pt-6">
                                        <h3 className="text-xs font-semibold text-[#64748B] tracking-wider mb-4">ACCOUNT INFORMATION</h3>
                                        <div className="space-y-4">
                                            <div className="flex items-start gap-3">
                                                <User size={16} className="text-[#64748B] mt-1" />
                                                <div>
                                                    <p className="text-xs text-[#64748B]">Full Name</p>
                                                    <p className="text-sm font-medium text-[#0F172A]">Alex Thompson</p>
                                                </div>
                                            </div>
                                            <div className="flex items-start gap-3">
                                                <Mail size={16} className="text-[#64748B] mt-1" />
                                                <div>
                                                    <p className="text-xs text-[#64748B]">Email Address</p>
                                                    <p className="text-sm font-medium text-[#0F172A]">alex@weburea.com</p>
                                                </div>
                                            </div>
                                            <div className="flex items-start gap-3">
                                                <Briefcase size={16} className="text-[#64748B] mt-1" />
                                                <div>
                                                    <p className="text-xs text-[#64748B]">Department</p>
                                                    <p className="text-sm font-medium text-[#0F172A]">Executive / Product</p>
                                                </div>
                                            </div>
                                            <div className="flex items-start gap-3">
                                                <Calendar size={16} className="text-[#64748B] mt-1" />
                                                <div>
                                                    <p className="text-xs text-[#64748B]">Member Since</p>
                                                    <p className="text-sm font-medium text-[#0F172A]">Jan 2023</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Edit Button */}
                                    <button 
                                        onClick={() => setIsEditModalOpen(true)}
                                        className="w-full mt-6 flex items-center justify-center gap-2 px-4 py-3 bg-[#0F172A] text-white rounded-xl text-sm font-medium hover:bg-[#1E293B] transition-colors"
                                    >
                                        <Edit3 size={16} />
                                        Edit Profile
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Right Column - History & Security */}
                        <div className="col-span-8 space-y-6">
                            {/* Moderator History Card */}
                            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                                <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                                    <h3 className="text-lg font-semibold text-[#0F172A]">Moderator History</h3>
                                    <button className="text-sm text-[#0F172A] hover:text-[#1E293B] font-medium">
                                        View All →
                                    </button>
                                </div>
                                
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead>
                                            <tr className="bg-[#F8FAFC]">
                                                <th className="px-6 py-3 text-left text-xs font-semibold text-[#64748B] uppercase tracking-wider">
                                                    TIME PERIOD
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-semibold text-[#64748B] uppercase tracking-wider">
                                                    REPORTS HANDLED
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-semibold text-[#64748B] uppercase tracking-wider">
                                                    AVG. TIME
                                                </th>
                                                <th className="px-6 py-3 text-left text-xs font-semibold text-[#64748B] uppercase tracking-wider">
                                                    STATUS
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100">
                                            {moderatorHistory.map((item, idx) => (
                                                <tr key={idx} className="hover:bg-[#F8FAFC]/50 transition-colors">
                                                    <td className="px-6 py-4">
                                                        <div className="text-sm font-medium text-[#0F172A]">{item.period}</div>
                                                        <div className="text-xs text-[#64748B] mt-0.5">{item.sub}</div>
                                                    </td>
                                                    <td className="px-6 py-4 text-sm text-[#0F172A]">{item.handled}</td>
                                                    <td className="px-6 py-4 text-sm text-[#0F172A]">{item.time}</td>
                                                    <td className="px-6 py-4">
                                                        <span className="inline-flex px-2.5 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-lg">
                                                            {item.status}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                {/* Footer */}
                                <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
                                    <p className="text-xs text-[#64748B]">Showing last 5 moderation cycles</p>
                                    <div className="flex gap-2">
                                        <button className="px-3 py-1.5 text-sm text-[#64748B] hover:text-[#0F172A] border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors" disabled>
                                            Previous
                                        </button>
                                        <button className="px-3 py-1.5 text-sm text-[#0F172A] border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                                            Next
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Security Settings Card */}
                            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-[#F8FAFC] rounded-lg flex items-center justify-center">
                                            <Shield size={20} className="text-[#0F172A]" />
                                        </div>
                                        <div>
                                            <h4 className="font-medium text-[#0F172A]">Security Settings</h4>
                                            <p className="text-xs text-[#64748B] mt-1">
                                                Last login: Today at 09:42 AM from San Francisco, CA
                                            </p>
                                        </div>
                                    </div>
                                    <button className="flex items-center gap-1 text-sm font-medium text-[#0F172A] hover:text-[#1E293B]">
                                        Review account security
                                        <ChevronRight size={16} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Edit Modal */}
            {isEditModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="fixed inset-0 bg-black/60" onClick={() => setIsEditModalOpen(false)}></div>
                    <div className="bg-white rounded-2xl p-8 relative z-10 w-full max-w-md shadow-xl">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-[#F8FAFC] rounded-full flex items-center justify-center mx-auto mb-4">
                                <Clock size={32} className="text-[#0F172A]" />
                            </div>
                            <h3 className="text-xl font-bold text-[#0F172A] mb-2">Under Maintenance</h3>
                            <p className="text-sm text-[#64748B] mb-6">The editing suite is currently being optimized. Please check back later.</p>
                            <button 
                                onClick={() => setIsEditModalOpen(false)} 
                                className="px-6 py-2.5 bg-[#0F172A] text-white rounded-lg font-medium hover:bg-[#1E293B] transition-colors"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </Layout>
    );
};

export default Profile;