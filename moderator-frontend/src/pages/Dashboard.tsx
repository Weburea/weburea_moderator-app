import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
    RotateCw, 
    ChevronRight, 
    Clock,
    TrendingUp,
    HelpCircle
} from 'lucide-react';
import Layout from '../components/Layout';

const Dashboard: React.FC = () => {
    const [moderator, setModerator] = useState<any>(null);
    const [teamMembers, setTeamMembers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [picking] = useState(false);
    const navigate = useNavigate();
    const userString = localStorage.getItem('user');
    const user = userString ? JSON.parse(userString) : null;

    const fetchModerator = async () => {
        setLoading(true);
        try {
            const res = await fetch("http://localhost/weburea_moderator-app/api/getModerator.php");
            const data = await res.json();
            setModerator(data);
        } catch (err) {
            console.error("Error fetching moderator:", err);
        } finally {
            setLoading(false);
        }
    };

    const fetchUsers = async () => {
        try {
            const res = await fetch("http://localhost/weburea_moderator-app/api/getUsers.php");
            const data = await res.json();
            setTeamMembers(data);
        } catch (err) {
            console.error("Error fetching users:", err);
        }
    };

    useEffect(() => {
        fetchModerator();
        fetchUsers();
    }, []);

    const pickModerator = () => {
        navigate('/moderator');
    };

    const stats = [
        { label: 'TOTAL ELIGIBILITY', value: '24', sub: 'Members active this week' },
        { label: 'ROTATION CYCLE', value: '7 Days', sub: 'Selection refreshes Monday' },
        { label: 'RECENT CLAIMS', value: '152', sub: 'Reports handled today' },
        { label: 'AVG RESPONSE', value: '4.2m', sub: 'Performance is stable' },
    ];

    return (
        <Layout>
            {/* Dashboard View */}
            <div className="p-6 md:p-10 max-w-7xl mx-auto w-full space-y-10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-6">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-[900] text-gray-900 tracking-tight leading-tight md:leading-none mb-2 md:mb-3">Moderator Dashboard</h2>
                        <p className="text-gray-500 font-semibold text-base md:text-lg">Welcome back, {user?.name || 'Co-Founder'}. Here's this week's activity.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Current Moderator Card */}
                    <div className="lg:col-span-2 bg-white rounded-[2.5rem] md:rounded-[3rem] border border-gray-100 p-8 md:p-10 shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[400px] md:h-[450px]">
                        {/* Decorative Background */}
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-weburea-orange/5 rounded-full blur-[100px] -mr-40 -mt-40 pointer-events-none"></div>
                        
                        <div className="relative z-10">
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-orange-50 rounded-full text-weburea-orange text-[10px] md:text-[11px] font-[900] uppercase tracking-widest mb-6 md:mb-8">
                                <div className="w-2 h-2 bg-weburea-orange rounded-full animate-pulse"></div>
                                Active Status
                            </div>
                            <h3 className="text-3xl md:text-5xl font-[1000] text-[#001D4A] mb-6 md:mb-8 tracking-tight leading-none">This Week's Moderator</h3>
                            
                            {loading ? (
                                <div className="flex items-center gap-3 text-gray-400 animate-pulse">
                                    <RotateCw className="animate-spin" size={20} />
                                    <span className="font-bold text-lg md:text-xl">Loading selection...</span>
                                </div>
                            ) : moderator?.current_moderator?.name ? (
                                <div className="flex items-center gap-5 p-6 bg-gray-50/50 rounded-[2rem] border border-gray-100 w-fit backdrop-blur-sm">
                                    <div className="w-16 h-16 bg-white rounded-2xl shadow-md flex items-center justify-center text-weburea-orange font-black text-2xl border border-orange-50">
                                        {moderator.current_moderator.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="text-2xl font-black text-gray-900 mb-1">{moderator.current_moderator.name}</p>
                                        <p className="text-xs text-green-600 font-[900] flex items-center gap-1.5 uppercase tracking-widest">
                                            <div className="w-2 h-2 bg-green-500 rounded-full"></div> Assigned
                                        </p>
                                    </div>
                                </div>
                            ) : (
                                <div className="inline-flex items-center gap-4 p-6 bg-gray-50/50 rounded-[2rem] border border-gray-100 text-gray-400 italic backdrop-blur-sm">
                                    <Clock size={24} />
                                    <span className="font-bold text-xl">Pending selection...</span>
                                </div>
                            )}
                        </div>

                        <div className="relative z-10 space-y-5 md:space-y-6 mt-8 md:mt-0">
                            <button 
                                onClick={pickModerator}
                                disabled={picking}
                                className="btn-primary px-8 md:px-10 py-5 md:py-6 text-lg md:text-xl shadow-2xl shadow-orange-500/30 w-full sm:w-fit group rounded-2xl"
                            >
                                <RotateCw className={`w-5 h-5 md:w-6 md:h-6 ${picking ? 'animate-spin' : 'group-hover:rotate-180 transition-transform duration-700'}`} strokeWidth={3} />
                                <span>{picking ? 'Selecting...' : "Pick Coordinator"}</span>
                            </button>
                            <p className="text-xs md:text-sm font-bold text-gray-400 flex items-center gap-2 px-2">
                                <HelpCircle className="text-gray-300 w-4 h-4 md:w-[18px] md:h-[18px]" />
                                Click to randomly select from the pool.
                            </p>
                        </div>
                        
                        {/* Visual Indicator Overlay */}
                        <div className="absolute top-1/2 right-20 -translate-y-1/2 hidden xl:block opacity-[0.05] pointer-events-none">
                            <div className="grid grid-cols-2 gap-6">
                                {[1,2,3,4].map(i => <div key={i} className="w-20 h-20 bg-gray-900 rounded-[2rem]"></div>)}
                            </div>
                        </div>
                    </div>

                    {/* Last Week Card */}
                    <div className="bg-white rounded-[3rem] border border-gray-100 p-10 shadow-sm flex flex-col justify-between overflow-hidden relative min-h-[450px]">
                         <div className="absolute top-10 right-10 opacity-[0.02]">
                            <RotateCw size={140} className="animate-spin-slow" />
                         </div>

                         <div>
                            <h4 className="text-[11px] font-[900] text-gray-400 uppercase tracking-[0.2em] mb-12">Last Week's Moderator</h4>
                            
                            <div className="text-center py-4">
                                <div className="relative inline-block mb-6 overflow-hidden rounded-full ring-[12px] ring-gray-50">
                                    <div className="w-32 h-32 rounded-full overflow-hidden shadow-inner mx-auto bg-gray-100 p-1">
                                        <div className="w-full h-full rounded-full flex items-center justify-center bg-white text-weburea-orange font-black text-4xl">
                                            {moderator?.last_moderator?.name?.charAt(0) || '?'}
                                        </div>
                                    </div>
                                    <div className="absolute bottom-2 right-2 bg-green-500 border-4 border-white w-8 h-8 rounded-full shadow-lg z-10"></div>
                                </div>
                                <h5 className="text-3xl font-[900] text-gray-900 mb-1.5 tracking-tight">
                                    {moderator?.last_moderator?.name || 'No Data'}
                                </h5>
                                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Co-Founder</p>
                                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-orange-50 border border-orange-100 rounded-full text-[11px] font-black text-weburea-orange uppercase tracking-[0.1em]">
                                    <TrendingUp size={14} /> Top Performer
                                </div>
                            </div>
                         </div>

                         <button className="w-full py-4 border-2 border-gray-100 rounded-[1.5rem] text-sm font-black text-gray-700 hover:bg-gray-50 hover:border-gray-200 transition-all shadow-sm active:scale-95">
                            View Full Report
                         </button>
                    </div>
                </div>

                {/* Team Grid */}
                <section className="space-y-6">
                     <div className="flex justify-between items-end">
                        <div>
                            <h4 className="text-2xl font-[900] text-gray-900 tracking-tight">Eligible Team Members</h4>
                            <p className="text-gray-500 font-semibold text-sm">Members currently in the rotation pool.</p>
                        </div>
                        <button className="text-xs font-black text-[#001D4A] hover:bg-blue-50 px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 group">
                            Manage Team <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                     </div>
                     <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
                        {teamMembers.map((member, i) => (
                            <div key={i} className="bg-white p-6 rounded-[2.5rem] border border-gray-50 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 text-center group cursor-pointer active:scale-95">
                                <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-5 border-[6px] border-gray-50 group-hover:border-weburea-orange/20 transition-all duration-500 ring-4 ring-transparent group-hover:ring-orange-50 shadow-inner">
                                    <img 
                                        src={member.avatar} 
                                        alt={member.name} 
                                        className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500" 
                                    />
                                </div>
                                <p className="font-black text-gray-900 text-lg mb-1">{member.name}</p>
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{member.role}</p>
                            </div>
                        ))}
                     </div>
                </section>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10">
                    {stats.map((stat, i) => (
                        <div key={i} className={`p-8 rounded-[2rem] border shadow-sm transition-all duration-500 hover:shadow-lg ${i === 1 ? 'bg-orange-50/50 border-orange-100 ring-8 ring-orange-50/20' : 'bg-white border-gray-100'}`}>
                            <p className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] mb-6">{stat.label}</p>
                            <p className="text-4xl font-black text-gray-900 mb-2 leading-none tracking-tighter">{stat.value}</p>
                            <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">{stat.sub}</p>
                        </div>
                    ))}
                </div>
            </div>
        </Layout>
    );
};

export default Dashboard;