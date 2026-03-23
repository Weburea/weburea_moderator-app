import React from 'react';
import { User, Info, Files, ArrowRight } from 'lucide-react';
import Layout from '../components/Layout';

const Settings: React.FC = () => {
    const profileImage = '/images/dashboard/alex.png';

    return (
        <Layout>
            <div className="w-full max-w-5xl mx-auto px-6 py-10 space-y-10 bg-[#F9FAFB] min-h-screen">

                {/* Header */}
                <div>
                    <h1 className="text-4xl font-bold text-[#0F172A]">Settings</h1>
                    <p className="text-gray-500 mt-1">
                        Manage your administrator account and system preferences.
                    </p>
                </div>

                {/* Account Settings */}
                <div className="bg-white rounded-[2rem] border border-gray-200 shadow-sm">

                    <div className="p-6 space-y-6">

                        {/* Header */}
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-gray-100 rounded-lg text-[#0F172A]">
                                <User size={20} />
                            </div>
                            <h2 className="text-lg font-semibold text-[#0F172A]">
                                Account Settings
                            </h2>
                        </div>

                        {/* Profile */}
                        <div className="flex items-center gap-5">
                            <div className="relative">
                                <div className="w-14 h-14 rounded-full overflow-hidden border border-gray-200">
                                    <img
                                        src={profileImage}
                                        alt="Profile"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>

                            <div>
                                <p className="text-xs text-gray-400 uppercase tracking-wide">
                                    Profile Identity
                                </p>
                                <p className="text-sm font-semibold text-[#0F172A]">
                                    Alex Rivera
                                </p>

                                <div className="flex gap-4 mt-1 text-xs">
                                    <button className="text-[#F97316] hover:underline">
                                        Upload
                                    </button>
                                    <button className="text-gray-400 hover:text-red-500">
                                        Remove
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Inputs */}
                        <div className="grid grid-cols-2 gap-6">

                            <div>
                                <label className="text-xs text-gray-400 uppercase">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    defaultValue="Alex Rivera"
                                    className="mt-1 w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:bg-white"
                                />
                            </div>

                            <div>
                                <label className="text-xs text-gray-400 uppercase">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    defaultValue="alex.rivera@weburea.internal"
                                    className="mt-1 w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:bg-white"
                                />
                            </div>

                        </div>

                        {/* Security */}
                        <div className="space-y-4">

                            <h3 className="text-sm font-semibold text-[#0F172A]">
                                Security
                            </h3>

                            <div className="grid grid-cols-2 gap-6">

                                <div>
                                    <label className="text-xs text-gray-400 uppercase">
                                        New Password
                                    </label>
                                    <input
                                        type="password"
                                        placeholder="••••••••"
                                        className="mt-1 w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:bg-white"
                                    />
                                </div>

                                <div>
                                    <label className="text-xs text-gray-400 uppercase">
                                        Confirm Password
                                    </label>
                                    <input
                                        type="password"
                                        placeholder="••••••••"
                                        className="mt-1 w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:bg-white"
                                    />
                                </div>

                            </div>
                        </div>

                        {/* Save Button */}
                        <div className="flex justify-end pt-4">
                            <button className="btn-primary group !px-8 !py-3 !rounded-xl !text-sm !font-bold shadow-lg shadow-orange-500/20 transition-all active:scale-95">
                                Save Changes
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>

                    </div>
                </div>

                {/* System Info */}
                <div className="bg-white rounded-[2rem] border border-gray-200 shadow-sm">

                    <div className="p-6 space-y-6">

                        {/* Header */}
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-gray-100 rounded-lg text-[#0F172A]">
                                <Info size={20} />
                            </div>
                            <h2 className="text-lg font-semibold text-[#0F172A]">
                                System Info
                            </h2>
                        </div>

                        {/* Info Box */}
                        <div className="flex items-center gap-4 p-5 bg-gray-50 border rounded-lg">
                            <div className="p-3 bg-white border rounded-lg">
                                <Files size={20} />
                            </div>
                            <p className="text-sm text-gray-600 font-medium">
                                This system is used to rotate weekly moderators for Weburea meetings.
                            </p>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-6 md:gap-x-20">

                            <div className="flex items-center gap-3">
                                <p className="text-xs text-gray-400 uppercase tracking-wider font-bold">Version</p>
                                <p className="text-sm font-bold text-[#0F172A]">v2.4.12-stable</p>
                            </div>

                            <div className="flex items-center gap-3">
                                <p className="text-xs text-gray-400 uppercase tracking-wider font-bold">Last Sync</p>
                                <p className="text-sm font-bold text-[#0F172A]">Today at 04:30 AM</p>
                            </div>

                            <div className="flex items-center gap-3">
                                <p className="text-xs text-gray-400 uppercase tracking-wider font-bold">Status</p>
                                <div className="flex items-center gap-2 text-green-600 text-sm font-bold">
                                    <span className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.4)]"></span>
                                    Operational
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center pt-8 pb-4">
                    <p className="text-sm text-gray-500 font-medium">
                        Need help with moderator rotations?
                        <button className="ml-2 text-[#F97316] font-bold hover:underline">
                            Contact System Support
                        </button>
                    </p>
                </div>

            </div>
        </Layout>
    );
};

export default Settings;