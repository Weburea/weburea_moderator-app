import React from 'react';
import { Search, Bell, Menu } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface HeaderProps {
    onMenuClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
    const navigate = useNavigate();
    const userString = localStorage.getItem('user');
    const user = userString ? JSON.parse(userString) : null;

    return (
        <header className="h-24 bg-white/80 backdrop-blur-xl border-b border-gray-100 px-8 flex items-center justify-between sticky top-0 z-30">
            {/* Mobile Menu Toggle (Left Side) */}
            <button 
                onClick={onMenuClick}
                className="lg:hidden mr-4 w-12 h-12 flex items-center justify-center bg-gradient-to-br from-[#FF8A00] to-[#FFB800] text-white rounded-full shadow-lg shadow-orange-500/20 active:scale-90 transition-all border border-white/30"
            >
                <Menu size={20} strokeWidth={2.5} />
            </button>

            <div className="relative w-full max-w-md group hidden sm:block">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-weburea-orange transition-colors" size={18} />
                <input 
                    type="text" 
                    placeholder="Search resources..."
                    className="w-full bg-gray-50 border-transparent rounded-2xl pl-12 pr-4 py-3 text-sm font-medium focus:bg-white focus:ring-4 focus:ring-weburea-orange/5 focus:border-weburea-orange/20 transition-all outline-none"
                />
            </div>

            <div className="flex items-center gap-3 sm:gap-6 ml-auto">
                <button className="relative p-2.5 sm:p-3 text-gray-500 hover:bg-gray-50 rounded-2xl transition-all active:scale-95 group">
                    <Bell size={20} className="sm:w-[22px] sm:h-[22px] group-hover:text-gray-900" />
                    <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 border-2 border-white rounded-full"></span>
                </button>
                
                <div className="h-8 w-[1px] bg-gray-100 hidden sm:block"></div>

                <button 
                    onClick={() => navigate('/profile')}
                    className="flex items-center gap-3 sm:gap-4 hover:bg-gray-50 p-1.5 sm:p-2 rounded-2xl transition-all active:scale-95 text-left"
                >
                    <div className="hidden md:block text-right">
                        <p className="text-sm font-black text-gray-900 leading-none mb-1">{user?.name || 'Guest'}</p>
                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Co-Founder</p>
                    </div>
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-gray-100 via-white to-gray-50 p-[1px] border border-gray-200/50 shadow-sm overflow-hidden ring-4 ring-gray-50/50">
                        <img src="/images/dashboard/alex.png" alt="Admin" className="w-full h-full object-cover" />
                    </div>
                </button>
            </div>
        </header>
    );
};

export default Header;
