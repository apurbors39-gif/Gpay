/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal, 
  ShieldAlert, 
  Activity, 
  Cpu, 
  Lock, 
  Unlock, 
  AlertTriangle,
  ChevronRight,
  Database,
  Globe,
  Wifi,
  DollarSign,
  Copy,
  Check,
  Sun,
  Moon
} from 'lucide-react';

interface LogEntry {
  id: string;
  text: string;
  type: 'info' | 'error' | 'success' | 'warning';
  timestamp: string;
}

export default function App() {
  const [targetLink, setTargetLink] = useState('');
  const [isHacking, setIsHacking] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [progress, setProgress] = useState(0);
  const [paymentView, setPaymentView] = useState<'options' | 'details' | null>(null);
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [trxId, setTrxId] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const addLog = (text: string, type: LogEntry['type'] = 'info') => {
    const newLog: LogEntry = {
      id: Math.random().toString(36).substr(2, 9),
      text,
      type,
      timestamp: new Date().toLocaleTimeString([], { hour12: false }),
    };
    setLogs(prev => [...prev, newLog]);
  };

  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  const startHack = async () => {
    if (!targetLink) {
      addLog("ERROR: TARGET LINK NOT PROVIDED", "error");
      return;
    }

    setPaymentView(null);
    setSelectedMethod(null);
    setPaymentSuccess(false);
    setTrxId('');
    setIsHacking(true);
    setProgress(0);
    setLogs([]);
    setStatus(null);

    addLog(`INITIALIZING CONNECTION TO: ${targetLink}`, 'info');
    
    // HACKING steps
    const steps = [
      { msg: "BYPASSING FIREWALL...", delay: 800, p: 20 },
      { msg: "INJECTING EXPLOIT CODE...", delay: 1200, p: 45 },
      { msg: "DECRYPTING NODE ACCESS...", delay: 1000, p: 65 },
      { msg: "ESTABLISHING SSH TUNNEL...", delay: 1500, p: 85 },
      { msg: "CHECKING BALANCE...", delay: 1500, p: 95 },
    ];

    for (let i = 0; i < steps.length; i++) {
      await new Promise(r => setTimeout(r, steps[i].delay));
      addLog(steps[i].msg, i === steps.length - 1 ? 'warning' : 'success');
      setProgress(steps[i].p);
    }

    // Final outcome
    setTimeout(() => {
      setStatus("Action Denied! Insufficient Funds.");
      addLog("CRITICAL ERROR: INSUFFICIENT ACCOUNT BALANCE", "error");
      addLog("MINIMUM $5.00 REQUIRED FOR CLOUD COMPUTING OVERHEAD", "warning");
      setProgress(100);
      setIsHacking(false);
      
      // Original alert logic from user request
      alert("Error: Minimum $5.00 required. Please add funds to your account to proceed.");
    }, 1000);
  };

  return (
    <div className="min-h-screen transition-colors duration-300 bg-[var(--bg-primary)] text-[var(--text-primary)] flex flex-col items-center justify-center p-4 font-sans overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute inset-0 scan-line pointer-events-none z-10" />
      <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] pointer-events-none dark:opacity-20" />
      
      {/* Tech Grid Background */}
      <div className="absolute inset-0 pointer-events-none opacity-5 dark:opacity-10" 
           style={{ backgroundImage: `radial-gradient(circle, var(--cyber-green) 1px, transparent 1px)`, backgroundSize: '30px 30px' }} />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl z-20"
      >
        {/* Top Header Section */}
        <header className="mb-8 flex items-center justify-between border-b border-cyber-green/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-cyber-green/5 terminal-border rounded">
              <Terminal className="text-cyber-green glow-green" size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-black text-cyber-green glow-green uppercase tracking-tighter">
                Facebook Hacking Panel V3
              </h1>
              <div className="flex items-center gap-2 text-[10px] text-cyber-green/40">
                <span className="flex items-center gap-1"><Wifi size={10} /> ENCRYPTED</span>
                <span className="flex items-center gap-1"><Lock size={10} /> SECURE</span>
                <span className="flex items-center gap-1 text-cyber-red animate-pulse font-bold tracking-widest uppercase">
                  ● SYSTEM ACTIVE
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              className="p-2 rounded border border-cyber-green/20 text-cyber-green hover:bg-cyber-green/10 transition-all shadow-sm"
              title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <div className="hidden md:flex gap-6 text-[11px] text-cyber-green/40">
            <div className="flex flex-col items-end">
              <span>CPU LOAD</span>
              <div className="w-20 h-1 bg-cyber-green/10 rounded-full overflow-hidden mt-1">
                <motion.div 
                  animate={{ width: ["10%", "85%", "45%", "60%"] }}
                  transition={{ repeat: Infinity, duration: 4 }}
                  className="h-full bg-cyber-green" 
                />
              </div>
            </div>
            <div className="flex flex-col items-end">
              <span>MEMORY</span>
              <span className="text-cyber-green/80">1.21 GW / 4.0 GW</span>
            </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Controls */}
          <div className="lg:col-span-1 flex flex-col gap-4">
            <div className="p-6 bg-[var(--bg-primary)] shadow-xl shadow-cyber-green/5 terminal-border rounded-lg relative group overflow-hidden">
              <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                <Activity size={40} className="text-cyber-green" />
              </div>
              
              <label className="block text-xs uppercase text-cyber-green/40 mb-4 tracking-widest font-black">
                Target Profile Link
              </label>
              
              <div className="relative mb-6">
                <input 
                  type="text" 
                  value={targetLink}
                  onChange={(e) => setTargetLink(e.target.value)}
                  disabled={isHacking}
                  placeholder="https://facebook.com/username..."
                  className="w-full bg-[var(--bg-primary)] border border-cyber-green/20 rounded p-3 text-sm focus:outline-none focus:border-cyber-green/40 transition-all placeholder:text-cyber-green/20 text-[var(--text-primary)]"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-cyber-green/20">
                  <Globe size={16} />
                </div>
              </div>

              <motion.button
                whileHover={!isHacking ? { scale: 1.02, backgroundColor: 'rgba(0, 255, 65, 0.2)' } : {}}
                whileTap={!isHacking ? { scale: 0.98 } : {}}
                onClick={startHack}
                disabled={isHacking}
                className={`w-full py-4 rounded font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 border transition-all ${
                  isHacking 
                  ? 'border-cyber-green/10 text-cyber-green/20 cursor-not-allowed' 
                  : 'bg-cyber-green text-white border-cyber-green hover:shadow-[0_0_20px_rgba(0,143,17,0.3)]'
                }`}
              >
                {isHacking ? (
                  <>
                    <Activity className="animate-spin" size={16} />
                    Processing...
                  </>
                ) : (
                  <>
                    <Cpu size={16} />
                    Hack the Facebook account
                  </>
                )}
              </motion.button>

              <div className="mt-8 pt-6 border-t border-cyber-green/10 opacity-60">
                <div className="flex items-center justify-between text-[10px] mb-2">
                  <span>SYSTEM STATUS:</span>
                  <span className="text-cyber-green">OPTIMAL</span>
                </div>
                <div className="flex items-center justify-between text-[10px]">
                  <span>ACCOUNT BALANCE:</span>
                  <span className="text-cyber-red font-bold">$0.00</span>
                </div>
              </div>
            </div>

            {/* Warning Message Card */}
            <AnimatePresence>
              {status && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-4 bg-cyber-red/10 border border-cyber-red/30 rounded-lg flex gap-3"
                >
                  <AlertTriangle className="text-cyber-red shrink-0" size={20} />
                  <div>
                    <h4 className="text-xs font-black text-cyber-red uppercase mb-1 glow-red">Action Denied</h4>
                    <p className="text-[10px] leading-relaxed text-cyber-red/80">
                      Error code: 402 - Payment Required. Please top up your balance to proceed with high-frequency scraping operations.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Terminal / Logs Output */}
          <div className="lg:col-span-2 flex flex-col gap-4 h-[500px]">
             <div className="flex-1 bg-[var(--bg-primary)] shadow-lg terminal-border rounded-lg overflow-hidden flex flex-col relative">
                <div className="bg-cyber-green/5 border-b border-cyber-green/10 p-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1.5 px-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-cyber-red/40" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/40" />
                      <div className="w-2.5 h-2.5 rounded-full bg-cyber-green/40" />
                    </div>
                    <span className="text-[10px] text-cyber-green/40 font-bold uppercase tracking-widest">v3.0.4-terminal</span>
                  </div>
                  <Database size={12} className="text-cyber-green/20" />
                </div>

                <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                  <div className="space-y-2">
                    {logs.length === 0 && (
                      <div className="text-cyber-green/40 text-[11px] h-full flex flex-col items-center justify-center italic">
                        <Terminal size={32} className="mb-4 opacity-10" />
                        Awaiting system initialization...
                      </div>
                    )}
                    {logs.map((log) => (
                      <motion.div
                        key={log.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex gap-3 text-[11px] font-mono leading-tight"
                      >
                        <span className="text-cyber-green/30 shrink-0">[{log.timestamp}]</span>
                        <span className={`
                          ${log.type === 'error' ? 'text-cyber-red' : ''}
                          ${log.type === 'success' ? 'text-cyber-green' : ''}
                          ${log.type === 'warning' ? 'text-yellow-500' : ''}
                          ${log.type === 'info' ? 'text-cyber-blue' : ''}
                        `}>
                          <span className="opacity-50 mr-2">$</span>
                          {log.text}
                        </span>
                      </motion.div>
                    ))}
                    <div ref={terminalEndRef} />
                  </div>
                </div>

                {/* Progress Bar Container */}
                <div className="h-10 border-t border-cyber-green/20 bg-cyber-green/5 flex items-center px-4 overflow-hidden relative">
                  <div className="flex-1 mr-4 bg-cyber-green/10 h-2 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-cyber-green shadow-[0_0_10px_rgba(0,255,65,0.5)]"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                    />
                  </div>
                  <div className="text-[10px] font-bold text-cyber-green w-10 text-right">
                    {progress}%
                  </div>
                </div>
             </div>

             {/* Footer Micro Data */}
             <div className="flex items-center justify-between px-2 text-[9px] text-cyber-green/30 uppercase tracking-[0.2em]">
               <div className="flex items-center gap-4">
                 <span className="hover:text-cyber-green cursor-default transition-colors">PRANK_MODE: ENABLED</span>
                 <span className="hover:text-cyber-green cursor-default transition-colors">ENCRYPTION: AES-256</span>
               </div>
               <div className="flex items-center gap-4">
                 <span className="hover:text-cyber-green cursor-default transition-colors">S_ID: {Math.random().toString(36).substr(2, 6).toUpperCase()}</span>
                 <span className="hover:text-cyber-green cursor-default transition-colors">LATENCY: 22ms</span>
               </div>
             </div>
          </div>
        </div>
      </motion.div>

      {/* Insufficient Funds Full Screen Modal (ACTIVE) */}
      <AnimatePresence>
        {status && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-white/90 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="w-full max-w-md bg-[var(--bg-primary)] border-2 border-cyber-red/30 rounded-xl overflow-hidden shadow-2xl relative"
            >
              <div className="bg-cyber-red p-4 flex items-center gap-3 text-white">
                <div className="bg-white/20 p-2 rounded">
                  <DollarSign className="text-white" size={24} />
                </div>
                <h3 className="font-black text-white uppercase tracking-widest text-lg">
                  {paymentView ? 'Recharge Portal' : 'Payment Required'}
                </h3>
                {paymentView && (
                  <button 
                    onClick={() => { setPaymentView(null); setSelectedMethod(null); }}
                    className="ml-auto text-[10px] bg-black/20 px-2 py-1 rounded hover:bg-black/40 transition-colors"
                  >
                    BACK
                  </button>
                )}
              </div>
              
              <div className="p-8 text-center text-[var(--text-primary)]">
                {!paymentView ? (
                  <>
                    <div className="w-16 h-16 bg-cyber-red/5 rounded-full flex items-center justify-center mx-auto mb-6">
                      <AlertTriangle size={32} className="text-cyber-red" />
                    </div>
                    <h2 className="text-xl font-black text-[var(--text-primary)] mb-2 uppercase">Insufficient Funds</h2>
                    <p className="text-sm text-[var(--text-primary)]/60 mb-8 leading-relaxed">
                      The requested operation requires specialized cloud resources. Your current balance of <span className="text-cyber-red font-bold">$0.00</span> is insufficient.
                    </p>
                    
                    <div className="bg-cyber-red/5 border border-cyber-red/10 rounded-lg p-4 mb-8 text-left">
                      <div className="flex justify-between text-xs mb-2">
                        <span className="text-gray-400 uppercase">Required:</span>
                        <span className="text-cyber-red font-bold">MINIMUM $5.00</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-400 uppercase">Your Balance:</span>
                        <span className="text-[var(--text-primary)] font-bold">$0.00</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3">
                      <button 
                        onClick={() => setPaymentView('options')}
                        className="w-full py-4 bg-cyber-red text-white font-black uppercase tracking-widest text-xs hover:bg-black transition-colors"
                      >
                        Add Funds
                      </button>
                      <button 
                        onClick={() => setStatus(null)}
                        className="w-full py-4 border border-gray-200 dark:border-gray-800 text-gray-400 font-black uppercase tracking-widest text-[10px] hover:text-[var(--text-primary)] transition-colors"
                      >
                        Dismiss Transaction
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="text-left">
                    <h4 className="text-xs font-black uppercase mb-4 text-cyber-green">Select Payment Method</h4>
                    
                    {!selectedMethod ? (
                      <div className="grid grid-cols-2 gap-3 mb-6">
                        {['bKash', 'Nagad', 'Rocket', 'Binance'].map((method) => (
                          <button
                            key={method}
                            onClick={() => setSelectedMethod(method)}
                            className="p-4 border border-gray-100 dark:border-gray-800 rounded-lg hover:border-cyber-green hover:bg-cyber-green/5 transition-all text-center group"
                          >
                            <span className="font-black text-xs uppercase group-hover:text-cyber-green">{method}</span>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <motion.div 
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="mb-6 p-4 bg-cyber-green/5 border border-cyber-green/10 rounded-lg"
                      >
                        {selectedMethod === 'Rocket' ? (
                          <div className="text-center py-2">
                            <span className="text-[10px] text-gray-400 uppercase block mb-1">Send Money to:</span>
                            <div className="flex flex-col items-center gap-3">
                              <span className="font-black text-sm">Rocket Personal</span>
                              <div className="flex items-center gap-2 bg-[var(--bg-primary)] border border-cyber-green/10 p-3 rounded-lg w-full justify-between">
                                <span className="font-black text-cyber-green tracking-wider">01728099654</span>
                                <button 
                                  onClick={() => {
                                    navigator.clipboard.writeText('01728099654');
                                    setCopied(true);
                                    setTimeout(() => setCopied(false), 2000);
                                  }}
                                  className={`flex items-center gap-2 px-3 py-2 rounded transition-all font-black text-[10px] uppercase ${
                                    copied 
                                    ? 'bg-black text-white dark:bg-cyber-green dark:text-black' 
                                    : 'bg-cyber-green text-white hover:bg-black'
                                  }`}
                                >
                                  {copied ? (
                                    <>
                                      <Check size={14} />
                                      Copied
                                    </>
                                  ) : (
                                    <>
                                      <Copy size={14} />
                                      Copy
                                    </>
                                  )}
                                </button>
                              </div>
                            </div>

                            <div className="mt-6 pt-6 border-t border-gray-100 dark:border-gray-800">
                              {!paymentSuccess ? (
                                <>
                                  <label className="block text-[10px] font-black uppercase text-gray-400 mb-2">Enter Transaction ID (TrxID)</label>
                                  <div className="flex flex-col gap-3">
                                    <input 
                                      type="text"
                                      value={trxId}
                                      onChange={(e) => setTrxId(e.target.value)}
                                      placeholder="e.g. 5K9L2M8N"
                                      className="w-full bg-[var(--bg-primary)] border border-gray-200 dark:border-gray-800 rounded p-3 text-xs focus:outline-none focus:border-cyber-green transition-all uppercase font-black text-[var(--text-primary)]"
                                    />
                                    <button 
                                      onClick={async () => {
                                        if(!trxId) return alert('Enter TrxID first!');
                                        setIsVerifying(true);
                                        addLog(`VERIFYING TRANSACTION: ${trxId.toUpperCase()}`, 'info');
                                        await new Promise(r => setTimeout(r, 2000));
                                        setIsVerifying(false);
                                        setPaymentSuccess(true);
                                        addLog("PAYMENT VERIFIED SUCCESSFULLY. ACCOUNT BALANCE UPDATED.", "success");
                                      }}
                                      disabled={isVerifying}
                                      className="w-full py-3 bg-black text-white font-black uppercase tracking-widest text-[10px] hover:bg-cyber-green transition-colors disabled:opacity-50"
                                    >
                                      {isVerifying ? 'Verifying...' : 'Verify Transaction'}
                                    </button>
                                  </div>
                                </>
                              ) : (
                                <div className="text-center py-4 bg-cyber-green/10 rounded-lg border border-cyber-green/20">
                                  <Check className="text-cyber-green mx-auto mb-2" size={24} />
                                  <span className="font-black text-xs uppercase text-cyber-green block">Verification Pending</span>
                                  <p className="text-[9px] text-gray-500 mt-2 uppercase px-4 leading-tight">
                                    Your transaction is being reviewed. Balance will be updated within 5-10 minutes. 
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>
                        ) : (
                          <div className="text-center py-4">
                            <AlertTriangle className="mx-auto mb-2 text-cyber-red" size={24} />
                            <span className="font-black text-xs uppercase text-cyber-red block">
                              Payment Option Not Available
                            </span>
                            <p className="text-[9px] text-gray-400 mt-2 uppercase tracking-tight">
                              Please use Rocket instead for instant recharge.
                            </p>
                          </div>
                        )}
                      </motion.div>
                    )}

                    <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                      <div className="text-[10px] font-black uppercase text-cyber-green bg-cyber-green/5 px-2 py-1 rounded">
                        Rate: 1$ = 130 BDT
                      </div>
                      {selectedMethod && (
                        <button 
                          onClick={() => setSelectedMethod(null)}
                          className="text-[9px] font-black uppercase text-gray-400 hover:text-black"
                        >
                          Change Method
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
