import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';


interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-[#F8FAFC] relative">
            {/* 1. Sidebar (Visible on Desktop via sticky, Fixed on Mobile via z-[100]) */}
            <Sidebar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />

            {/* 2. Main Content Area */}
            <main className="flex-1 min-h-screen flex flex-col w-full relative z-0">
                <Header onMenuClick={() => setIsSidebarOpen(true)} />
                <div className="flex-1 relative">
                    {children}
                </div>
                
                {/* Visual Background Glow */}
                <div className="fixed top-0 right-0 w-[800px] h-[800px] bg-[#001D4A]/[0.02] rounded-full blur-[120px] pointer-events-none -mr-40 -mt-40 z-[-1]"></div>
            </main>

            {/* 3. Mobile Navigation Controls (Backdrop) */}
            <div className="lg:hidden">
                {isSidebarOpen && (
                    <div 
                        className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-[90]"
                        onClick={() => setIsSidebarOpen(false)}
                    />
                )}
            </div>
        </div>
    );
};

export default Layout;
