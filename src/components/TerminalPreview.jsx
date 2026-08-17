import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, CornerDownLeft, Sparkles } from 'lucide-react';
import { terminalCommands, personalInfo } from '../data/portfolioData';

export default function TerminalPreview({ isModal = false, onClose }) {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState([
    {
      type: 'system',
      text: "Tarun Chatrath CLI [Version 1.4.2]\nType 'help' to see available commands or click quick prompts below.",
    },
  ]);
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (cmd) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    setCommandHistory((prev) => [...prev, cmd]);
    setHistoryIdx(-1);

    const newHistory = [...history, { type: 'user', text: `$ ${cmd}` }];

    if (trimmed === 'clear') {
      setHistory([]);
      setInputVal('');
      return;
    }

    if (trimmed === 'hire' || trimmed === 'hireme') {
      newHistory.push({
        type: 'response',
        text: `🚀 Awesome! Tarun is actively looking for SWE roles.\nEmail: ${personalInfo.email}\nPhone: ${personalInfo.phone}\nLet's build great systems together!`,
      });
    } else if (trimmed === 'matrix') {
      newHistory.push({
        type: 'response',
        text: `01010100 01100001 01110010 01110101 01101110\n[SYSTEM OPTIMIZATION: 100%] [CONCURRENCY: THREAD_SAFE] [LATENCY: <5ms]`,
      });
    } else if (terminalCommands[trimmed]) {
      newHistory.push({
        type: 'response',
        text: terminalCommands[trimmed],
      });
    } else {
      newHistory.push({
        type: 'error',
        text: `command not found: "${cmd}". Type 'help' to see available commands.`,
      });
    }

    setHistory(newHistory);
    setInputVal('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleCommand(inputVal);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const nextIdx = historyIdx + 1;
        if (nextIdx < commandHistory.length) {
          setHistoryIdx(nextIdx);
          setInputVal(commandHistory[commandHistory.length - 1 - nextIdx]);
        }
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx > 0) {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInputVal(commandHistory[commandHistory.length - 1 - nextIdx]);
      } else if (historyIdx === 0) {
        setHistoryIdx(-1);
        setInputVal('');
      }
    }
  };

  const quickPills = ['help', 'about', 'skills', 'projects', 'leetcode', 'contact', 'clear'];

  const terminalBody = (
    <div className="flex flex-col h-full bg-[#0b0f19] text-slate-200 font-mono rounded-2xl border border-slate-800 shadow-2xl overflow-hidden">
      {/* Terminal Titlebar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#0f172a] border-b border-slate-800 select-none">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block cursor-pointer" onClick={onClose} />
          <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
          <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
          <span className="ml-2 text-xs text-slate-400 font-medium flex items-center gap-1.5">
            <TerminalIcon className="w-3.5 h-3.5 text-cyan-400" />
            tarun@portfolio: ~ (zsh)
          </span>
        </div>
        {isModal && (
          <button
            onClick={onClose}
            className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Terminal Output Area */}
      <div className="flex-1 p-4 sm:p-5 overflow-y-auto max-h-[380px] space-y-3 text-xs sm:text-sm">
        {history.map((item, idx) => (
          <div key={idx} className="leading-relaxed">
            {item.type === 'user' && (
              <div className="text-cyan-300 font-semibold">{item.text}</div>
            )}
            {item.type === 'system' && (
              <div className="text-slate-400 whitespace-pre-line">{item.text}</div>
            )}
            {item.type === 'response' && (
              <div className="text-emerald-300/90 whitespace-pre-line bg-slate-900/60 p-2.5 rounded-lg border border-slate-800/80 my-1">
                {item.text}
              </div>
            )}
            {item.type === 'error' && (
              <div className="text-rose-400">{item.text}</div>
            )}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Quick Click Prompts */}
      <div className="px-4 py-2 bg-slate-900/80 border-t border-slate-800/80 flex items-center gap-1.5 flex-wrap">
        <span className="text-[11px] text-slate-400 font-sans mr-1">Quick:</span>
        {quickPills.map((pill) => (
          <button
            key={pill}
            onClick={() => handleCommand(pill)}
            className="px-2 py-0.5 text-[11px] rounded bg-slate-800 text-cyan-300 hover:bg-cyan-950/60 hover:text-cyan-200 border border-slate-700/60 transition-all font-mono"
          >
            {pill}
          </button>
        ))}
      </div>

      {/* Input Row */}
      <div className="flex items-center gap-2 px-4 py-3 bg-[#0d1322] border-t border-slate-800">
        <span className="text-emerald-400 font-bold text-sm">$</span>
        <input
          ref={inputRef}
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type 'skills', 'projects', 'contact'..."
          className="flex-1 bg-transparent text-slate-100 text-xs sm:text-sm font-mono focus:outline-none placeholder:text-slate-600"
          autoFocus={isModal}
        />
        <button
          onClick={() => handleCommand(inputVal)}
          className="p-1.5 rounded-md bg-slate-800 text-slate-300 hover:text-cyan-400 hover:bg-slate-700 transition-colors"
          title="Execute Command"
        >
          <CornerDownLeft className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );

  if (isModal) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
        <div className="w-full max-w-2xl h-[520px]">
          {terminalBody}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-[420px]">
      {terminalBody}
    </div>
  );
}
