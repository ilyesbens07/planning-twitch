import Background from '@/components/Background';
import { Gamepad2, Calendar } from 'lucide-react';
import { getPlanningData } from '@/lib/getPlanning';

async function getPlanning() {
  try {
    return await getPlanningData();
  } catch (err) {
    console.error('getPlanning failed:', err);
    return null;
  }
}

export default async function Home() {
  const data = await getPlanning();

  return (
    <main className="relative h-screen flex flex-col justify-center items-center text-white overflow-hidden font-sans">
      <Background />

      <div className="w-full max-w-5xl px-4 relative z-10">
        
        {/* EN TÊTE */}
        <div className="text-center mb-6 relative">
          <div className="absolute left-1/2 -top-4 -translate-x-1/2 w-24 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
          
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-4 drop-shadow-[0_0_20px_rgba(0,210,255,0.2)]">
            Monsieur<span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-cyan-400">Shadow_</span>
          </h1>
          
          {/* PANNEAU DES RÉSEAUX SOCIAUX */}
          <div className="flex justify-center items-center gap-3 mt-4 flex-wrap">
            
            {/* YOUTUBE */}
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="group relative inline-flex items-center gap-3 px-5 py-2.5 bg-black/40 border border-white/10 hover:border-red-500/50 transition-all duration-300 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 via-red-500/10 to-red-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              <svg className="w-5 h-5 text-red-600 group-hover:text-red-500 relative z-10 transition-colors" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              <span className="text-xs font-bold text-gray-200 group-hover:text-white tracking-wider relative z-10">VOIR LES VIDÉOS</span>
              <div className="absolute top-0 left-0 w-1 h-1 bg-red-500/50" /><div className="absolute bottom-0 right-0 w-1 h-1 bg-red-500/50" />
            </a>

            {/* DISCORD */}
            <a href="https://discord.gg/VOTRE_INVITATION" target="_blank" rel="noopener noreferrer" className="group relative inline-flex items-center gap-3 px-5 py-2.5 bg-black/40 border border-white/10 hover:border-cyan-500/50 transition-all duration-300 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/10 to-cyan-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              <svg className="w-5 h-5 text-cyan-400 group-hover:text-cyan-300 relative z-10 transition-colors" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.927 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
              </svg>
              <span className="text-xs font-bold text-gray-200 group-hover:text-cyan-300 tracking-wider relative z-10">REJOINDRE LA BASE</span>
              <div className="absolute top-0 left-0 w-1 h-1 bg-cyan-500/50" /><div className="absolute bottom-0 right-0 w-1 h-1 bg-cyan-500/50" />
            </a>

            {/* TWITTER / X */}
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="group relative inline-flex items-center gap-3 px-5 py-2.5 bg-black/40 border border-white/10 hover:border-white/50 transition-all duration-300 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              <svg className="w-4 h-4 text-white group-hover:text-gray-200 relative z-10 transition-colors" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 22.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
              <span className="text-xs font-bold text-gray-200 group-hover:text-white tracking-wider relative z-10">SUIVRE LES ACTUS</span>
              <div className="absolute top-0 left-0 w-1 h-1 bg-white/50" /><div className="absolute bottom-0 right-0 w-1 h-1 bg-white/50" />
            </a>

          </div>
        </div>

        {/* TITRE PLANNING */}
        <div className="flex items-center gap-4 mb-4 border-b border-white/5 pb-2">
          <div className="p-1.5 bg-cyan-500/10 border border-cyan-500/20">
            <Calendar className="text-cyan-400" size={16} />
          </div>
          <h2 className="text-xl font-mono tracking-widest uppercase">{data?.weekOf || "PLANNING"}</h2>
        </div>

        {/* GRILLE COMPRESSÉE */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {data?.schedule?.map((jour: any, index: number) => {
            const isLastDay = index === 6;

            return (
              <div 
                key={jour.id} 
                className={`relative p-4 bg-black/60 backdrop-blur-sm transition-all duration-300 group hover:-translate-y-1 ${
                  isLastDay ? 'lg:col-start-2 lg:col-span-1' : ''
                } ${
                  jour.isStreaming 
                    ? 'border border-white/10 hover:border-cyan-400/50 border-l-4 border-l-cyan-500 shadow-[0_4px_15px_rgba(0,0,0,0.4)]' 
                    : 'border border-white/5 opacity-50 grayscale hover:grayscale-0'
                }`}
              >
                <div className="absolute top-1 left-1 w-1.5 h-1.5 border-t border-l border-white/20" />
                <div className="absolute top-1 right-1 w-1.5 h-1.5 border-t border-r border-white/20" />
                <div className="absolute bottom-1 left-1 w-1.5 h-1.5 border-b border-l border-white/20" />
                <div className="absolute bottom-1 right-1 w-1.5 h-1.5 border-b border-r border-white/20" />

                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-bold text-white tracking-wide uppercase">
                    {jour.day}
                  </h3>
                  {jour.isStreaming && (
                    <span className="text-[9px] font-mono text-cyan-400 bg-cyan-400/10 px-1.5 py-0.5 border border-cyan-400/20">
                      ONLINE
                    </span>
                  )}
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between items-center border-b border-white/5 pb-1">
                    <span className="text-[9px] font-mono tracking-widest text-gray-500 uppercase">SYS.TIME</span>
                    <span className={`font-mono text-sm ${jour.isStreaming ? 'text-white' : 'text-gray-500'}`}>
                      {jour.time}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center pt-1">
                    <span className="text-[9px] font-mono tracking-widest text-gray-500 uppercase">PROG</span>
                    <span className="flex items-center gap-1.5 font-medium text-gray-300 text-sm">
                      {jour.isStreaming && <Gamepad2 size={14} className="text-red-500" />}
                      {jour.game}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
