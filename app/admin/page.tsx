'use client';

import { useState, useEffect, useRef } from 'react';
import { Terminal, ShieldAlert } from 'lucide-react';

export default function AdminPage() {
  // --- VERROUILLAGE ---
  const [pin, setPin] = useState(['', '', '', '']);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const CORRECT_PIN = '7758';

  const [data, setData] = useState<any>(null);
  const [status, setStatus] = useState('');

  useEffect(() => {
    fetch('/api/planning').then(res => res.json()).then(d => setData(d));
  }, []);

  const handlePinChange = (index: number, value: string) => {
    if (!/^[0-9]*$/.test(value)) return;
    setError(false);
    const newPin = [...pin];
    newPin[index] = value;
    setPin(newPin);

    if (value !== '' && index < 3) inputRefs.current[index + 1]?.focus();

    if (index === 3 && value !== '') {
      if (newPin.join('') === CORRECT_PIN) {
        setTimeout(() => setIsAuthenticated(true), 300);
      } else {
        setError(true);
        setTimeout(() => {
          setPin(['', '', '', '']);
          inputRefs.current[0]?.focus();
        }, 500);
      }
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && pin[index] === '' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSave = async () => {
    setStatus('TRANSMISSION IN PROGRESS...');
    const res = await fetch('/api/planning', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    
    if (res.ok) {
      setStatus('SYS_UPDATE: OVERRIDE SUCCESSFUL [200 OK]');
      setTimeout(() => setStatus(''), 3000);
    } else {
      setStatus('ERR: CONNECTION LOST. RETRY.');
    }
  };

  const updateDay = (index: number, field: string, value: any) => {
    const newData = { ...data };
    newData.schedule[index][field] = value;
    setData(newData);
  };

  // ==========================================
  // ÉCRAN DE DÉCRYPTAGE (PIN)
  // ==========================================
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#000] flex items-center justify-center p-4 font-mono text-green-500 overflow-hidden relative">
        {/* Lignes de scanrétro */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,0,0.03)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none z-50" />
        
        <div className="border border-green-500/30 bg-black/80 p-10 max-w-md w-full shadow-[0_0_30px_rgba(0,255,0,0.1)] relative">
          {/* Coins */}
          <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-green-500" />
          <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-green-500" />

          <div className="flex justify-center mb-6 animate-pulse">
            <ShieldAlert size={40} className="text-red-500" />
          </div>
          <h2 className="text-xl font-bold text-center mb-1 text-red-500 tracking-widest">RESTRICTED_AREA</h2>
          <p className="text-center mb-8 text-xs opacity-70 tracking-widest">
            ENTER_SYS_PIN_TO_PROCEED
          </p>
          
          <div className="flex justify-center gap-4">
            {pin.map((digit, index) => (
              <input
                key={index}
                ref={(el) => { inputRefs.current[index] = el; }}
                type="password"
                maxLength={1}
                value={digit}
                onChange={(e) => handlePinChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className={`w-12 h-16 text-center text-3xl font-bold bg-transparent border-b-2 outline-none transition-colors
                  ${error ? 'border-red-500 text-red-500 animate-bounce' : 'border-green-500/50 text-green-400 focus:border-green-400 focus:shadow-[0_4px_10px_rgba(0,255,0,0.3)]'}
                `}
              />
            ))}
          </div>
          {error && <p className="text-red-500 text-xs text-center mt-6 animate-pulse tracking-widest">ERR: INVALID_CREDENTIALS</p>}
        </div>
      </div>
    );
  }

  // ==========================================
  // CONSOLE D'ADMINISTRATION
  // ==========================================
  if (!data) return <div className="min-h-screen bg-black text-green-500 p-10 font-mono">INITIALIZING_CONSOLE...</div>;

  return (
    <div className="min-h-screen bg-black text-green-500 p-6 font-mono relative">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,0,0.02)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none z-50" />
      
      <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 relative z-10">
        <div className="flex justify-between items-end mb-8 border-b border-green-500/30 pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Terminal size={16} />
              <h1 className="text-xl font-bold tracking-widest">SYS_ADMIN // SHADOW_</h1>
            </div>
            <p className="text-xs opacity-50">CONNECTION: SECURE // ENCRYPTION: AES-256</p>
          </div>
          <div className="text-xs bg-green-900/40 text-green-400 px-2 py-1 border border-green-500/50 animate-pulse">
            ROOT_ACCESS
          </div>
        </div>
        
        {/* INPUT TITRE */}
        <div className="mb-8">
          <label className="block text-xs opacity-70 mb-1 tracking-widest">{'>> UPDATE_TARGET_WEEK'}</label>
          <input 
            type="text" 
            value={data.weekOf}
            onChange={(e) => setData({...data, weekOf: e.target.value})}
            className="w-full bg-black border border-green-500/30 p-2 text-green-400 focus:border-green-400 focus:bg-green-950/20 outline-none transition-colors"
          />
        </div>

        {/* GRILLE DES JOURS HACKER */}
        <div className="space-y-3">
          {data.schedule.map((jour: any, index: number) => (
            <div key={jour.id} className="grid grid-cols-1 md:grid-cols-[1fr_2fr_2fr_1fr] gap-4 bg-black border border-green-500/20 p-3 items-center hover:border-green-500/50 transition-colors">
              
              <div className="font-bold text-sm tracking-widest">[{jour.day.toUpperCase()}]</div>
              
              <div className="flex items-center gap-2">
                <span className="text-xs opacity-50">TIME:</span>
                <input 
                  type="text" 
                  value={jour.time}
                  onChange={(e) => updateDay(index, 'time', e.target.value)}
                  className="w-full bg-transparent border-b border-green-500/30 px-1 py-0.5 text-sm outline-none focus:border-green-400"
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs opacity-50">GAME:</span>
                <input 
                  type="text" 
                  value={jour.game}
                  onChange={(e) => updateDay(index, 'game', e.target.value)}
                  className="w-full bg-transparent border-b border-green-500/30 px-1 py-0.5 text-sm outline-none focus:border-green-400"
                />
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => updateDay(index, 'isStreaming', !jour.isStreaming)}
                  className={`text-xs px-2 py-1 border transition-colors ${
                    jour.isStreaming 
                      ? 'border-green-500 bg-green-500/20 text-green-400' 
                      : 'border-red-500/50 bg-red-500/10 text-red-500/50'
                  }`}
                >
                  {jour.isStreaming ? 'STREAM: ON' : 'STREAM: OFF'}
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* BOUTON EXECUTE */}
        <div className="mt-8 flex flex-col items-start gap-2">
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 bg-green-500 text-black font-bold py-2 px-6 hover:bg-green-400 transition-colors tracking-widest text-sm"
          >
            {'> EXECUTE_OVERRIDE'}
          </button>
          {status && <span className={`text-xs font-bold tracking-widest ${status.includes('ERR') ? 'text-red-500' : 'text-green-400'}`}>{status}</span>}
        </div>
      </div>
    </div>
  );
}