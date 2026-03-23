import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
    RotateCw, 
    Info,
    History,
    Sparkles,
    CheckCircle2
} from 'lucide-react';
import Layout from '../components/Layout';

const ModeratorReveal: React.FC = () => {
    const [selectedModerator, setSelectedModerator] = useState<any>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [shuffling, setShuffling] = useState(false);
    const [revealedCard, setRevealedCard] = useState<number | null>(null);
    const navigate = useNavigate();

    const fetchRandomModerator = async (cardIndex: number) => {
        setLoading(true);
        setRevealedCard(cardIndex);
        try {
            const res = await fetch("http://localhost/weburea_moderator-app/api/pickModerator.php");
            const data = await res.json();
            
            // Artificial delay for suspense
            setTimeout(() => {
                setSelectedModerator(data);
                setIsModalOpen(true);
                setLoading(false);
            }, 1000);
        } catch (err) {
            console.error("Error picking moderator:", err);
            setLoading(false);
            setRevealedCard(null);
        }
    };

    const handleShuffle = () => {
        setShuffling(true);
        setRevealedCard(null);
        setTimeout(() => setShuffling(false), 800);
    };

    return (
        <Layout>
            {/* Main Content Area */}
            <div className="flex-1 flex flex-col items-center justify-center p-6 md:p-12 relative overflow-hidden bg-white/50 min-h-[calc(100vh-6rem)]">
                {/* Visual Background Glow */}
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-weburea-orange/[0.05] rounded-full blur-[120px] pointer-events-none transition-opacity duration-1000"></div>

                <div className="max-w-6xl w-full text-center space-y-10 md:space-y-16 relative z-10 py-12">
                    <div className="space-y-4 md:space-y-6 px-4">
                        <div className="inline-flex items-center gap-2 text-gray-400 font-bold uppercase text-[9px] md:text-[10px] tracking-widest bg-white/80 backdrop-blur-md px-4 md:px-5 py-2 md:py-2.5 rounded-full border border-gray-100 shadow-sm mb-4 mx-auto w-fit">
                            <Sparkles size={14} className="text-weburea-orange shrink-0" />
                            <span>Weekly Selection</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl md:text-7xl font-[1000] text-[#001D4A] tracking-tighter leading-[1.1] md:leading-none">
                            Pick a card to reveal <br className="hidden md:block" /> this week's moderator
                        </h2>
                        <p className="text-gray-500 font-semibold text-base md:text-2xl max-w-2xl mx-auto leading-relaxed">
                            A fair and transparent way to decide who leads the discussions this week.
                        </p>
                    </div>

                    {/* Cards Container */}
                    <div className={`grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-8 max-w-5xl mx-auto px-4 transition-all duration-700 ${shuffling ? 'scale-90 opacity-40 blur-sm' : 'scale-100 opacity-100'}`}>
                        {[0, 1, 2, 3, 4].map((i) => (
                            <button
                                key={i}
                                onClick={() => !loading && fetchRandomModerator(i)}
                                disabled={loading || shuffling}
                                className={`relative aspect-[3/4.2] bg-white rounded-[2rem] md:rounded-[2.5rem] border-2 shadow-sm hover:shadow-2xl hover:-translate-y-4 transition-all duration-500 group flex items-center justify-center overflow-hidden active:scale-90 ${revealedCard === i ? 'ring-[4px] md:ring-[6px] ring-weburea-orange border-transparent scale-105' : 'border-gray-100'}`}
                            >
                                {/* Card Pattern */}
                                <div className="absolute inset-0 opacity-[0.05] pointer-events-none transition-opacity group-hover:opacity-10 bg-[radial-gradient(circle_at_1px_1px,_#001D4A_1px,_transparent_0)] bg-[size:16px_16px] md:bg-[size:24px_24px]"></div>
                                
                                {loading && revealedCard === i ? (
                                    <div className="flex flex-col items-center gap-4">
                                        <RotateCw className="animate-spin text-weburea-orange w-8 h-8 md:w-12 md:h-12" strokeWidth={3} />
                                    </div>
                                ) : (
                                    <span className="text-5xl md:text-7xl font-black text-gray-200 group-hover:text-weburea-orange/30 transition-all duration-300 group-hover:scale-125">?</span>
                                )}

                                {/* Hover Effects */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-weburea-orange/0 to-weburea-orange/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-gray-100 rounded-full group-hover:bg-weburea-orange/40 transition-colors"></div>
                            </button>
                        ))}
                    </div>

                    <div className="flex flex-col items-center gap-6 md:gap-10 pt-4 md:pt-8 px-4">
                        <div className="flex items-center gap-3 px-4 py-2 bg-blue-50/50 rounded-full border border-blue-100/50 text-[10px] md:text-sm font-bold text-gray-500">
                            <Info className="text-[#001D4A] shrink-0 w-3.5 h-3.5 md:w-4 md:h-4" />
                            Last week's moderator is automatically excluded
                        </div>

                        <div className="flex flex-wrap justify-center gap-4 md:gap-5 w-full md:w-auto">
                            <button 
                                onClick={handleShuffle}
                                disabled={loading || shuffling}
                                className="flex-1 md:flex-none flex items-center justify-center gap-3 px-6 md:px-10 py-4 md:py-5 bg-weburea-orange text-white rounded-[1.25rem] md:rounded-[1.5rem] font-black text-base md:text-lg shadow-2xl shadow-orange-500/40 hover:shadow-orange-500/50 hover:translate-y-[-4px] active:scale-95 transition-all disabled:opacity-50"
                            >
                                <RotateCw className={`w-5 h-5 md:w-[22px] md:h-[22px] ${shuffling ? 'animate-spin' : ''}`} strokeWidth={3} />
                                Shuffle
                            </button>
                            <button className="flex-1 md:flex-none flex items-center justify-center gap-3 px-6 md:px-10 py-4 md:py-5 bg-[#001D4A] text-white rounded-[1.25rem] md:rounded-[1.5rem] font-black text-base md:text-lg shadow-2xl shadow-blue-900/40 hover:shadow-blue-900/50 hover:translate-y-[-4px] active:scale-95 transition-all">
                                <History className="w-5 h-5 md:w-[22px] md:h-[22px]" strokeWidth={3} />
                                History
                            </button>
                        </div>
                    </div>
                </div>

                {/* TIP Box */}
                <div className="absolute bottom-12 right-12 hidden xl:block max-w-xs animate-bounce-slow">
                    <div className="bg-white p-6 rounded-[2.5rem] border border-orange-100 shadow-2xl shadow-orange-200/40 flex gap-4 ring-1 ring-orange-50">
                        <div className="w-14 h-14 rounded-full bg-orange-50 flex items-center justify-center shrink-0">
                            <Sparkles size={28} className="text-weburea-orange" />
                        </div>
                        <div className="flex flex-col justify-center">
                            <p className="text-[11px] font-black text-weburea-orange uppercase tracking-widest mb-1.5">Pro Tip</p>
                            <p className="text-xs font-bold text-gray-600 leading-relaxed italic">
                                "Hover over a card to see a subtle preview effect."
                            </p>
                        </div>
                    </div>
                </div>

                {/* Selection Modal */}
                {isModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 overflow-y-auto">
                        <div 
                            className="fixed inset-0 bg-gray-900/60 backdrop-blur-xl animate-fade-in"
                            onClick={() => setIsModalOpen(false)}
                        />
                        <div className="bg-white w-full max-w-lg rounded-[2.5rem] md:rounded-[4rem] shadow-2xl relative z-10 overflow-hidden animate-scale-up border border-gray-100 my-auto">
                            {/* Modal Header Decoration */}
                            <div className="h-32 md:h-48 bg-gradient-to-b from-orange-50/80 to-white relative">
                                <div className="absolute top-8 md:top-12 left-1/2 -translate-x-1/2">
                                    <div className="inline-flex items-center gap-2 md:gap-3 px-6 md:px-8 py-2 md:py-3 bg-white border border-orange-100 rounded-full text-weburea-orange text-[10px] md:text-sm font-black uppercase tracking-[0.2em] shadow-lg">
                                        <Sparkles className="w-4 h-4 md:w-[18px] md:h-[18px]" />
                                        Success!
                                    </div>
                                </div>
                            </div>

                            <div className="px-6 md:px-12 pb-10 md:pb-16 text-center -mt-12 md:-mt-16">
                                <div className="relative inline-block mb-8 md:mb-12">
                                    <div className="w-[140px] h-[140px] md:w-[200px] md:h-[200px] rounded-full border-[8px] md:border-[12px] border-white shadow-2xl overflow-hidden ring-[10px] md:ring-[16px] ring-orange-100/30">
                                        <img 
                                            src={selectedModerator?.current_moderator_name ? (selectedModerator.current_moderator_name === 'Sarah Chen' ? '/images/dashboard/sarah.png' : `/images/dashboard/${selectedModerator.current_moderator_name.toLowerCase()}.png`) : '/images/dashboard/taylor.png'} 
                                            alt="Selected Moderator" 
                                            className="w-full h-full object-cover" 
                                            onError={(e: any) => e.target.src = '/images/dashboard/taylor.png'}
                                        />
                                    </div>
                                    <div className="absolute bottom-4 right-4 md:bottom-6 md:right-6 bg-green-500 border-[3px] md:border-4 border-white w-10 md:w-12 h-10 md:h-12 rounded-full shadow-xl flex items-center justify-center text-white scale-110">
                                        <CheckCircle2 className="w-6 h-6 md:w-7 md:h-7" strokeWidth={3} />
                                    </div>
                                </div>

                                <div className="space-y-4 md:space-y-6 mb-10 md:mb-12">
                                    <h4 className="text-2xl md:text-5xl font-[1000] text-[#001D4A] tracking-tighter leading-tight md:leading-[0.9] px-2">
                                        {selectedModerator?.current_moderator_name} will moderate meetings
                                    </h4>
                                    <p className="text-gray-400 font-bold text-base md:text-xl max-w-xs mx-auto leading-relaxed">
                                        They will lead <span className="text-gray-900 underline decoration-weburea-orange decoration-2 md:decoration-4 underline-offset-4">Sunday</span> and <span className="text-gray-900 underline decoration-weburea-orange decoration-2 md:decoration-4 underline-offset-4">Wednesday</span>.
                                    </p>
                                </div>

                                <button 
                                    onClick={() => navigate('/dashboard')}
                                    className="w-full py-5 md:py-7 bg-gradient-to-r from-weburea-orange to-weburea-yellow text-white rounded-[1.5rem] md:rounded-[2rem] font-black text-lg md:text-2xl shadow-2xl shadow-orange-500/50 hover:scale-[1.03] hover:shadow-orange-500/60 transition-all active:scale-95 ring-4 ring-orange-50/50"
                                >
                                    Finish Selection
                                </button>
                                
                                <p className="mt-6 md:mt-8 text-[9px] md:text-[11px] font-black text-gray-300 uppercase tracking-[0.2em] md:tracking-[0.3em]">
                                    A notification has been sent to the team
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            
            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
                @keyframes scale-up { 
                    from { opacity: 0; transform: scale(0.9) translateY(20px); } 
                    to { opacity: 1; transform: scale(1) translateY(0); } 
                }
                @keyframes bounce-slow {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-10px); }
                }
                .animate-fade-in { animation: fade-in 0.4s ease-out forwards; }
                .animate-scale-up { animation: scale-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
                .animate-bounce-slow { animation: bounce-slow 4s ease-in-out infinite; }
            `}} />
        </Layout>
    );
};

export default ModeratorReveal;
