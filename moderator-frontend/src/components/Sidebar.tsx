import React from 'react';
import { 
    LayoutDashboard, 
    Users, 
    Calendar, 
    FileText, 
    Settings, 
    LogOut,
    HelpCircle,
    ChevronRight
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

interface SidebarProps {
    isSidebarOpen: boolean;
    setIsSidebarOpen: (isOpen: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isSidebarOpen, setIsSidebarOpen }) => {
    const navigate = useNavigate();
    const location = useLocation();

    const handleNavigate = (path: string) => {
        navigate(path);
        setIsSidebarOpen(false); // Close sidebar on mobile after navigation
    };

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/');
    };

    const menuItems = [
        { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
        { id: 'moderators', icon: Users, label: 'Moderator', path: '/moderator' },
        { id: 'meetings', icon: Calendar, label: 'Meetings', path: '/meetings' },
        { id: 'reports', icon: FileText, label: 'Reports', path: '/reports' },
        { id: 'settings', icon: Settings, label: 'Settings', path: '/settings' },
    ];

    const isActive = (path: string) => {
        if (path === '/dashboard') return location.pathname === '/dashboard';
        return location.pathname.startsWith(path);
    };

    return (
        <aside className={`w-80 h-screen bg-white border-r border-gray-100 flex flex-col fixed inset-y-0 left-0 lg:sticky top-0 z-[100] transition-transform duration-500 lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0 shadow-2xl shadow-blue-900/10' : '-translate-x-full'}`}>
            {/* Logo Section */}
            <div className="p-10 mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3 group cursor-pointer" onClick={() => handleNavigate('/dashboard')}>
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-lg transform rotate-3 border border-gray-100 group-hover:rotate-0 transition-transform duration-500">
                        <img src="/images/logo.svg" alt="W" className="w-6 h-6" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-[1000] text-[#001D4A] tracking-tighter leading-none">WEBUREA</h1>
                        <p className="sr-only text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mt-1">Agency</p>
                    </div>
                </div>
            </div>

            {/* Main Navigation */}
            <nav className="flex-1 px-6 space-y-2">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => handleNavigate(item.path)}
                        className={`w-full flex items-center justify-between px-6 py-4 rounded-[1.5rem] transition-all duration-300 group ${
                            isActive(item.path)
                                ? 'bg-[#001D4A] text-white shadow-2xl shadow-blue-900/20'
                                : 'text-gray-500 hover:bg-gray-50 hover:text-[#001D4A]'
                        }`}
                    >
                        <div className="flex items-center gap-4">
                            <item.icon size={20} strokeWidth={isActive(item.path) ? 3 : 2} className={isActive(item.path) ? '' : 'group-hover:scale-110 transition-transform'} />
                            <span className={`text-sm tracking-tight ${isActive(item.path) ? 'font-black' : 'font-bold'}`}>
                                {item.label}
                            </span>
                        </div>
                        {isActive(item.path) && <ChevronRight size={16} strokeWidth={3} className="animate-pulse" />}
                    </button>
                ))}
            </nav>

            {/* Support Section */}
            <div className="px-6 pb-10 space-y-6">
                <div className="px-6">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-4">Support</p>
                    <div className="space-y-2">
                        <button 
                            onClick={() => handleNavigate('/help')}
                            className="w-full flex items-center gap-4 px-6 py-4 text-gray-500 hover:text-[#001D4A] hover:bg-gray-50 rounded-2xl transition-all group font-bold text-sm"
                        >
                            <HelpCircle size={20} className="group-hover:scale-110 transition-transform" />
                            Help Center
                        </button>
                    </div>
                </div>

                <div className="pt-6 border-t border-gray-50">
                    <button 
                        onClick={handleLogout}
                        className="w-full flex items-center gap-4 px-6 py-4 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all group font-bold text-sm"
                    >
                        <LogOut size={20} className="group-hover:scale-110 transition-transform" />
                        Logout
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
