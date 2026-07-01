import React, { useState, useEffect, useRef } from 'react';
import {
  Play, Square, Code, Eye, Trash2, FolderOpen, Database,
  Settings, History, Mic, Paperclip, Terminal, ChevronRight,
  Copy, Check, Info, Cpu
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MOCK_GENERATED_CODE, AGENTS_DATA, type Agent } from '../data/mockData';

// Custom Syntax Highlighting Component
const SyntaxHighlighter: React.FC<{ code: string }> = ({ code }) => {
  const highlightCode = (rawCode: string) => {
    const lines = rawCode.split('\n');
    return lines.map((line, idx) => {
      // Very basic tokenizer for visual syntax highlighting
      let highlightedLine = line;

      // Escape HTML tags to prevent rendering issues
      highlightedLine = highlightedLine
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

      // Comments
      if (highlightedLine.trim().startsWith('//')) {
        return <div key={idx} className="code-comment">{line}</div>;
      }

      // Keywords
      const keywords = ['import', 'export', 'default', 'function', 'const', 'let', 'var', 'return', 'if', 'else', 'true', 'false', 'from', 'typeof', 'interface'];
      keywords.forEach(kw => {
        const regex = new RegExp(`\\b${kw}\\b`, 'g');
        highlightedLine = highlightedLine.replace(regex, `<span class="code-keyword">${kw}</span>`);
      });

      // Tags
      highlightedLine = highlightedLine.replace(/(&lt;\/?\w+)/g, '<span class="code-tag">$1</span>');
      highlightedLine = highlightedLine.replace(/(\/?&gt;)/g, '<span class="code-tag">$1</span>');

      // Attributes
      highlightedLine = highlightedLine.replace(/(\w+)=/g, '<span class="code-attr">$1</span>=');

      // Strings
      highlightedLine = highlightedLine.replace(/(["'`])(.*?)\1/g, '<span class="code-string">$1$2$1</span>');

      return (
        <div key={idx} className="hover:bg-white/5 px-2 py-0.5 rounded transition">
          <span className="inline-block w-6 text-right select-none text-slate-600 dark:text-slate-600 mr-4 font-mono text-[10px]">
            {idx + 1}
          </span>
          <span 
            className="font-mono text-xs text-slate-300 whitespace-pre" 
            dangerouslySetInnerHTML={{ __html: highlightedLine }} 
          />
        </div>
      );
    });
  };

  return <div className="py-2 overflow-x-auto">{highlightCode(code)}</div>;
};

// Simulated Interactive Component Preview Renderers
const PreviewRenderer: React.FC<{ promptKey: string }> = ({ promptKey }) => {
  const [authEmail, setAuthEmail] = useState('');
  const [authPass, setAuthPass] = useState('');
  const [authMsg, setAuthMsg] = useState('');
  const [authSuccess, setAuthSuccess] = useState(false);
  const [timeRange, setTimeRange] = useState('7d');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [portfolioTab, setPortfolioTab] = useState('projects');

  // 1. LOGIN PREVIEW
  if (promptKey === 'login-page') {
    const handleLoginSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!authEmail || !authPass) {
        setAuthMsg('Please fill in both fields.');
        setAuthSuccess(false);
        return;
      }
      setAuthMsg('Logging in...');
      setAuthSuccess(true);
      setTimeout(() => {
        setAuthMsg('Successfully logged in! Access granted to dashboard.');
      }, 1000);
    };

    return (
      <div className="flex items-center justify-center p-6 min-h-[350px] bg-slate-200/30 dark:bg-slate-950/40 border border-slate-200 dark:border-white/5 rounded-xl relative overflow-hidden text-slate-800 dark:text-slate-100">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-pink-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="w-full max-w-sm p-6 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/60 backdrop-blur-xl shadow-xl z-10">
          <h3 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent text-center">
            Sign In
          </h3>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 text-center mt-1">Enter your details to test preview validation</p>

          <form onSubmit={handleLoginSubmit} className="space-y-4 mt-5">
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-semibold text-slate-600 dark:text-slate-300">Email</label>
              <input
                type="email"
                placeholder="name@company.com"
                value={authEmail}
                onChange={(e) => setAuthEmail(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-white rounded-lg focus:border-indigo-500 outline-none text-xs"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-semibold text-slate-600 dark:text-slate-300">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={authPass}
                onChange={(e) => setAuthPass(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-white rounded-lg focus:border-indigo-500 outline-none text-xs"
              />
            </div>

            {authMsg && (
              <p className={`text-xs text-center ${authSuccess ? 'text-emerald-500' : 'text-rose-500'}`}>
                {authMsg}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 transition text-xs font-semibold rounded-lg text-white"
            >
              Log In
            </button>
          </form>
        </div>
      </div>
    );
  }

  // 2. DASHBOARD PREVIEW
  if (promptKey === 'dashboard-ui') {
    return (
      <div className="p-6 bg-slate-950/40 rounded-xl text-slate-100 space-y-4 min-h-[350px]">
        <div className="flex justify-between items-center pb-3 border-b border-white/5">
          <div>
            <h3 className="text-sm font-bold">Analytics Panel</h3>
            <p className="text-[10px] text-slate-500">Live operational data</p>
          </div>
          <div className="flex bg-slate-900 border border-white/15 p-0.5 rounded-lg text-[10px]">
            {['7d', '30d'].map(d => (
              <button
                key={d}
                onClick={() => setTimeRange(d)}
                className={`px-2 py-1 rounded-md transition ${timeRange === d ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
              >
                {d.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Users', val: '12.4K', change: '+14%' },
            { label: 'Revenue', val: '$32.8K', change: '+22%' },
            { label: 'Uptime', val: '99.98%', change: '0.0%' }
          ].map((c, idx) => (
            <div key={idx} className="p-3 bg-slate-900/60 border border-white/5 rounded-xl text-center">
              <span className="text-[10px] text-slate-400">{c.label}</span>
              <h4 className="text-lg font-extrabold mt-1">{c.val}</h4>
              <span className="text-[9px] text-emerald-400">{c.change}</span>
            </div>
          ))}
        </div>

        <div className="p-4 bg-slate-900/40 border border-white/5 rounded-xl">
          <h4 className="text-[11px] font-bold uppercase tracking-wider mb-2 text-indigo-300">Deployment Logs</h4>
          <div className="space-y-2 text-[10px] font-mono">
            <div className="flex justify-between text-slate-400">
              <span>vibe-build-dist.zip</span>
              <span className="text-emerald-400">Success</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>pr-checks-quality</span>
              <span className="text-emerald-400">Passed</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 3. PRICING PREVIEW
  if (promptKey === 'pricing-section') {
    const prices = {
      Starter: billingCycle === 'monthly' ? '$15' : '$12',
      Pro: billingCycle === 'monthly' ? '$39' : '$30'
    };

    return (
      <div className="p-6 bg-slate-950/40 rounded-xl text-slate-100 flex flex-col items-center min-h-[350px]">
        <div className="flex bg-slate-900 p-0.5 border border-white/10 rounded-full text-[10px] mb-6">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-3 py-1 rounded-full ${billingCycle === 'monthly' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingCycle('yearly')}
            className={`px-3 py-1 rounded-full ${billingCycle === 'yearly' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
          >
            Yearly
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 w-full max-w-md">
          <div className="p-4 bg-slate-900/60 border border-white/5 rounded-xl relative overflow-hidden">
            <h4 className="text-xs font-bold">Starter</h4>
            <div className="flex items-baseline gap-1 my-3">
              <span className="text-2xl font-extrabold">{prices.Starter}</span>
              <span className="text-[10px] text-slate-500">/mo</span>
            </div>
            <ul className="space-y-1.5 text-[10px] text-slate-400">
              <li>✓ 1 User Collaborator</li>
              <li>✓ Basic Logs History</li>
            </ul>
          </div>
          <div className="p-4 bg-slate-900/80 border border-indigo-500/50 rounded-xl relative overflow-hidden">
            <span className="absolute top-1 right-1 text-[8px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-1 rounded">PRO</span>
            <h4 className="text-xs font-bold text-white">Pro Plus</h4>
            <div className="flex items-baseline gap-1 my-3">
              <span className="text-2xl font-extrabold text-white">{prices.Pro}</span>
              <span className="text-[10px] text-slate-500">/mo</span>
            </div>
            <ul className="space-y-1.5 text-[10px] text-slate-300">
              <li>✓ 6 Active Agents</li>
              <li>✓ Dedicated VM Support</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  // 4. HERO PREVIEW
  if (promptKey === 'hero-section') {
    return (
      <div className="p-8 bg-slate-950/40 rounded-xl text-slate-100 flex flex-col items-center justify-center text-center min-h-[350px] relative overflow-hidden">
        <div className="absolute -top-16 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl" />
        <h3 className="text-3xl font-extrabold tracking-tight max-w-md leading-tight">
          Ship software with{' '}
          <span className="bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
            Agentic AI
          </span>
        </h3>
        <p className="text-xs text-slate-400 max-w-xs mt-3">
          Deploy pre-configured code structures using our workflow models instantly.
        </p>
        <div className="flex items-center gap-3 mt-6">
          <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-xs font-bold rounded-lg text-white shadow shadow-indigo-600/30">
            Get Started Free
          </button>
          <button className="px-4 py-2 bg-slate-900 border border-white/5 hover:border-white/15 text-xs text-slate-300 rounded-lg">
            Demo Video
          </button>
        </div>
      </div>
    );
  }

  // 5. PORTFOLIO PREVIEW
  if (promptKey === 'portfolio-ui') {
    return (
      <div className="p-6 bg-slate-950/40 rounded-xl text-slate-100 min-h-[350px] flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-white">AR</div>
            <div>
              <h4 className="text-xs font-bold">Alex Riviera</h4>
              <span className="text-[9px] text-slate-500">Full Stack Engineer</span>
            </div>
          </div>
          <div className="flex border-b border-white/5 text-[10px] mb-3">
            {['projects', 'about'].map(tab => (
              <button
                key={tab}
                onClick={() => setPortfolioTab(tab)}
                className={`flex-1 pb-1 border-b capitalize font-semibold transition ${portfolioTab === tab ? 'border-indigo-500 text-white' : 'border-transparent text-slate-500'}`}
              >
                {tab}
              </button>
            ))}
          </div>
          {portfolioTab === 'projects' ? (
            <div className="space-y-2 text-[11px]">
              <div className="p-2 bg-slate-900 rounded-lg">
                <span className="font-bold">DeFi Liquidity Hub</span>
                <p className="text-[10px] text-slate-400 mt-0.5">Solidity & React swaps</p>
              </div>
              <div className="p-2 bg-slate-900 rounded-lg">
                <span className="font-bold">AI Workflow Builder</span>
                <p className="text-[10px] text-slate-400 mt-0.5">Custom layout editor node grids</p>
              </div>
            </div>
          ) : (
            <p className="text-[11px] text-slate-300 leading-relaxed">
              Hi, I am Alex. I specialize in building interactive SaaS applications, responsive layouts, and modern design tokens.
            </p>
          )}
        </div>
        <div className="pt-2 text-[10px] text-center text-slate-500">Contact: alex@riviera.dev</div>
      </div>
    );
  }

  // 6. BLOG PREVIEW
  if (promptKey === 'blog-ui') {
    return (
      <div className="p-6 bg-slate-950/40 rounded-xl text-slate-100 min-h-[350px] flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-400">Recent Publications</h3>
            <span className="text-[10px] text-slate-500">2 Articles</span>
          </div>
          <div className="space-y-3">
            {[
              { title: 'Designing Glassmorphic Dashboards', category: 'UI Design' },
              { title: 'Orchestrating AI Coding Agents', category: 'AI Tools' }
            ].map((p, idx) => (
              <div key={idx} className="p-3 bg-slate-900/60 border border-white/5 hover:border-white/10 rounded-xl transition">
                <span className="text-[8px] font-bold text-indigo-300 uppercase tracking-widest">{p.category}</span>
                <h4 className="text-xs font-bold text-white mt-1">{p.title}</h4>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-4 p-3 bg-slate-900/30 border border-white/5 rounded-xl flex gap-2 items-center">
          <input
            type="email"
            placeholder="Subscribe email..."
            className="flex-grow p-1.5 text-[10px] bg-slate-950 border border-white/10 rounded outline-none"
          />
          <button className="px-3 py-1.5 bg-indigo-600 text-[10px] text-white rounded font-bold">Join</button>
        </div>
      </div>
    );
  }

  // DEFAULT FALLBACK
  return (
    <div className="p-6 bg-slate-950/40 rounded-xl text-slate-100 flex flex-col items-center justify-center min-h-[350px]">
      <div className="p-3 rounded-full bg-indigo-500/10 text-indigo-400 mb-4 animate-bounce">
        <Info className="w-6 h-6" />
      </div>
      <h4 className="text-sm font-bold">Vibe Agent Verification Success</h4>
      <p className="text-xs text-slate-500 text-center max-w-xs mt-2">
        We have verified the syntax, run code compiling, and generated mockups for:
      </p>
      <span className="px-2.5 py-1 mt-3 text-[10px] font-mono bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 rounded">
        "Custom Prompt Generation"
      </span>
    </div>
  );
};

const Workspace: React.FC = () => {
  const [activeSidebar, setActiveSidebar] = useState<'explorer' | 'agents' | 'history' | 'workflows' | 'settings'>('explorer');
  const [promptInput, setPromptInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [attachedFiles, setAttachedFiles] = useState<string[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [generating, setGenerating] = useState(false);
  
  // Simulated Agent Workspace States
  const [agents, setAgents] = useState<Agent[]>(AGENTS_DATA);
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);
  const [activeWorkflow, setActiveWorkflow] = useState<string | null>(null);
  
  // Editor panel state
  const [editorTab, setEditorTab] = useState<'code' | 'preview'>('code');
  const [streamedCode, setStreamedCode] = useState('');
  const [activePromptKey, setActivePromptKey] = useState<string>('');
  const [copied, setCopied] = useState(false);
  
  const consoleBottomRef = useRef<HTMLDivElement>(null);

  // Check if a prompt was forwarded from the Landing Page
  useEffect(() => {
    const pendingPrompt = localStorage.getItem('vibe_pending_prompt');
    if (pendingPrompt) {
      setPromptInput(pendingPrompt);
      localStorage.removeItem('vibe_pending_prompt');
    }

    // Load prompt history
    const savedHistory = localStorage.getItem('vibe_prompt_history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        setHistory([]);
      }
    }
  }, []);

  // Scroll console to bottom on logs update
  useEffect(() => {
    consoleBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [consoleLogs]);

  // Simulate Voice prompt speech transcription
  const triggerVoicePrompt = () => {
    if (generating || isRecording) return;
    setIsRecording(true);
    setPromptInput('Listening...');
    
    // Simulate recording for 2 seconds, then output a transcribed prompt
    setTimeout(() => {
      const mockSpokenPrompts = [
        'Design a clean glassmorphic signup/login page with Google/GitHub social sign-in buttons, email & password validation, and micro-animations.',
        'Create a modern SaaS stats dashboard with KPI summary cards (sales, user growth, conversion rates), interactive data toggle tabs, and recent activity logs.',
        'Build a responsive SaaS pricing grid with three tiers (Starter, Pro, Enterprise), a monthly/yearly toggle slider, and glowing badge for the recommended plan.'
      ];
      const selected = mockSpokenPrompts[Math.floor(Math.random() * mockSpokenPrompts.length)];
      
      // Animate characters spelling out
      let charIdx = 0;
      setPromptInput('');
      const typingTimer = setInterval(() => {
        if (charIdx < selected.length) {
          setPromptInput((prev) => prev + selected.charAt(charIdx));
          charIdx++;
        } else {
          clearInterval(typingTimer);
          setIsRecording(false);
        }
      }, 15);
    }, 2000);
  };

  // Attach mock files
  const triggerAttachFile = () => {
    if (generating) return;
    const mockFiles = ['styles.css', 'types.ts', 'tsconfig.json', 'App.tsx', 'index.html'];
    const randomFile = mockFiles[Math.floor(Math.random() * mockFiles.length)];
    if (!attachedFiles.includes(randomFile)) {
      setAttachedFiles([...attachedFiles, randomFile]);
    }
  };

  const removeAttachedFile = (fileToRemove: string) => {
    setAttachedFiles(attachedFiles.filter(f => f !== fileToRemove));
  };

  const clearHistory = () => {
    localStorage.removeItem('vibe_prompt_history');
    setHistory([]);
  };

  // Main Generator Logic
  const handleGenerate = () => {
    if (!promptInput.trim() || generating) return;

    setGenerating(true);
    setEditorTab('code');
    setConsoleLogs([]);
    setStreamedCode('');

    // Match prompt input with predefined mock keys
    let matchedKey = 'custom-key';
    const lowerInput = promptInput.toLowerCase();
    if (lowerInput.includes('login') || lowerInput.includes('signup') || lowerInput.includes('auth')) {
      matchedKey = 'login-page';
    } else if (lowerInput.includes('dashboard') || lowerInput.includes('analytic') || lowerInput.includes('chart')) {
      matchedKey = 'dashboard-ui';
    } else if (lowerInput.includes('price') || lowerInput.includes('pricing') || lowerInput.includes('tier')) {
      matchedKey = 'pricing-section';
    } else if (lowerInput.includes('hero') || lowerInput.includes('banner') || lowerInput.includes('product')) {
      matchedKey = 'hero-section';
    } else if (lowerInput.includes('portfolio') || lowerInput.includes('alex') || lowerInput.includes('profile')) {
      matchedKey = 'portfolio-ui';
    } else if (lowerInput.includes('blog') || lowerInput.includes('article') || lowerInput.includes('news')) {
      matchedKey = 'blog-ui';
    }
    setActivePromptKey(matchedKey);

    // Save prompt to history list in local storage
    const newHistory = [promptInput, ...history.filter(h => h !== promptInput)].slice(0, 15);
    setHistory(newHistory);
    localStorage.setItem('vibe_prompt_history', JSON.stringify(newHistory));

    // Define simulated timeline timings
    const appendLog = (msg: string) => {
      setConsoleLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
    };

    const updateAgentStatus = (agentId: string, status: Agent['status'], progress: number) => {
      setAgents(prev => prev.map(a => a.id === agentId ? { ...a, status, progress } : a));
    };

    // SEQUENCE STEPS:
    // 0s - 1.5s: Planner Agent (Ready -> Active -> Completed)
    // 1.5s - 3s: Research Agent (Ready -> Working -> Completed)
    // 3s - 4.5s: UI Designer Agent (Ready -> Active -> Completed)
    // 4.5s - 8s: Coding Agent (Active) -> streams code
    // 8s - 9.5s: Review Agent (Ready -> Analyzing -> Completed)
    // 9.5s - 11s: Deployment Agent (Ready -> Active -> Completed)

    appendLog('⚡ Orchestrator launched: parsing prompt instructions...');
    updateAgentStatus('planner', 'Active', 25);
    setActiveWorkflow('planner');

    // Step 1: Planner
    setTimeout(() => {
      appendLog('Planner Agent: Breaking project into subtasks...');
      updateAgentStatus('planner', 'Active', 75);
      appendLog('Planner blueprint created: 1. Setup dev files, 2. Style mockup, 3. Render functional preview, 4. Deploy.');
    }, 500);

    setTimeout(() => {
      updateAgentStatus('planner', 'Completed', 100);
      appendLog('✓ Planner blueprint final: Handing task card to Research agent.');
      updateAgentStatus('research', 'Working', 25);
      setActiveWorkflow('research');
    }, 1500);

    // Step 2: Research
    setTimeout(() => {
      appendLog('Research Agent: Crawling public libraries for styling matches...');
      updateAgentStatus('research', 'Working', 70);
      appendLog('Research packages resolved: lucide-react (icons), framer-motion (animations), tailwindcss (styling).');
    }, 2000);

    setTimeout(() => {
      updateAgentStatus('research', 'Completed', 100);
      appendLog('✓ Research final: Saved dependency constraints into manifest.json.');
      updateAgentStatus('designer', 'Active', 20);
      setActiveWorkflow('designer');
    }, 3000);

    // Step 3: Designer
    setTimeout(() => {
      appendLog('Designer Agent: Establishing color blend ratios and glassmorphic styles...');
      updateAgentStatus('designer', 'Active', 65);
      appendLog('Designer colors loaded: Bg(#0B1120), Primary(#6366F1), AccentGradient(indigo to purple).');
    }, 3500);

    setTimeout(() => {
      updateAgentStatus('designer', 'Completed', 100);
      appendLog('✓ Designer tokens final: Handing tokens to Coding Agent.');
      updateAgentStatus('coding', 'Active', 25);
      setActiveWorkflow('coding');
    }, 4500);

    // Step 4: Coding (Streaming code)
    setTimeout(() => {
      appendLog('Coding Agent: Scaffolding functional components and custom React hooks...');
      appendLog('Coder: Initializing compiler on dev workspace port 5173...');
      
      const snippet = MOCK_GENERATED_CODE[matchedKey] || {
        componentName: 'CustomApp',
        code: `import React from 'react';\n\nexport default function CustomGeneratedApp() {\n  return (\n    <div className="p-8 text-center text-white bg-slate-900 border border-white/10 rounded-xl">\n      <h1 className="text-xl font-bold">Custom Prompt Verified</h1>\n      <p className="text-sm text-slate-400 mt-2">Code compiled successfully.</p>\n    </div>\n  );\n}`
      };

      const codeString = snippet.code;
      let currentLength = 0;
      const streamTimer = setInterval(() => {
        if (currentLength < codeString.length) {
          // Stream block of characters for speed
          const block = codeString.slice(0, currentLength + 20);
          setStreamedCode(block);
          currentLength += 20;
          updateAgentStatus('coding', 'Active', Math.min(25 + Math.floor((currentLength / codeString.length) * 60), 90));
        } else {
          clearInterval(streamTimer);
          setStreamedCode(codeString);
          updateAgentStatus('coding', 'Completed', 100);
          appendLog('✓ Coder final: Saved React component details in Editor workspace.');
          
          // Trigger Review Agent
          updateAgentStatus('review', 'Analyzing', 30);
          setActiveWorkflow('review');

          // Step 5: Review
          setTimeout(() => {
            appendLog('Review Agent: Validating compiler syntax trees and ESLint checks...');
            updateAgentStatus('review', 'Analyzing', 75);
            appendLog('Reviewer report: 0 syntax warnings, checked keyboard accessibility nodes, verified responsive flexboxes.');
          }, 8500 - 8000);

          setTimeout(() => {
            updateAgentStatus('review', 'Completed', 100);
            appendLog('✓ Reviewer final: Code checked for safety compliance. Forwarding to Deployer.');
            updateAgentStatus('deployment', 'Active', 20);
            setActiveWorkflow('deployment');
          }, 9500 - 8000);

          // Step 6: Deploy
          setTimeout(() => {
            appendLog('Deployment Agent: Preparing production bundle asset files...');
            updateAgentStatus('deployment', 'Active', 60);
            appendLog('Deployer: Uploading build chunk dist-vibe-playground (34KB) to edge hosting nodes...');
          }, 10000 - 8000);

          setTimeout(() => {
            updateAgentStatus('deployment', 'Completed', 100);
            appendLog('🚀 Deployment final: Built preview sandbox launched successfully!');
            appendLog('🌐 Live Preview URL: https://vibe-playground.cintreck.preview');
            setGenerating(false);
            setActiveWorkflow(null);
            setEditorTab('preview'); // Automatically open preview tab on completion
          }, 11000 - 8000);
        }
      }, 30);
    }, 4800);
  };

  const handleCopyCode = () => {
    if (!streamedCode) return;
    navigator.clipboard.writeText(streamedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-[#070d19] grid-bg flex flex-col pt-4">
      <div className="max-w-[1400px] w-full mx-auto px-4 flex-grow flex flex-col lg:flex-row gap-4 mb-8">
        
        {/* SIDEBAR NAVIGATION BUTTONS */}
        <div className="lg:w-16 w-full flex lg:flex-col items-center justify-around lg:justify-start gap-4 p-3 glass lg:rounded-2xl rounded-xl z-10">
          <div className="hidden lg:flex p-1.5 bg-gradient-to-tr from-vibeAccent to-vibePurple text-white rounded-lg mb-4">
            <Cpu className="w-5 h-5" />
          </div>

          {[
            { id: 'explorer', icon: FolderOpen, tooltip: 'Workspace Files' },
            { id: 'agents', icon: Cpu, tooltip: 'Agents Monitor' },
            { id: 'history', icon: History, tooltip: 'Prompt History' },
            { id: 'workflows', icon: Database, tooltip: 'Saved Blueprints' },
            { id: 'settings', icon: Settings, tooltip: 'Workspace Settings' }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSidebar(item.id as any)}
                className={`p-2.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                  activeSidebar === item.id
                    ? 'bg-vibeAccent text-white border-vibeAccent shadow shadow-vibeAccent/20'
                    : 'bg-transparent border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
                }`}
                title={item.tooltip}
              >
                <Icon className="w-4 h-4" />
              </button>
            );
          })}
        </div>

        {/* SIDEBAR PANEL */}
        <div className="lg:w-64 w-full glass-card rounded-2xl p-5 flex flex-col justify-between z-10 min-h-[300px]">
          <div>
            <div className="flex items-center gap-2 pb-4 mb-4 border-b border-white/5">
               <h3 className="text-xs uppercase font-extrabold tracking-widest text-slate-800 dark:text-white">
                {activeSidebar === 'explorer' && 'Workspace Explorer'}
                {activeSidebar === 'agents' && 'AI Agent Statuses'}
                {activeSidebar === 'history' && 'Prompt Library'}
                {activeSidebar === 'workflows' && 'Prebuilt Blueprints'}
                {activeSidebar === 'settings' && 'Workspace Settings'}
              </h3>
            </div>

            {/* EXPLORER VIEW */}
            {activeSidebar === 'explorer' && (
              <div className="space-y-2 text-xs">
                <div className="p-2 bg-slate-100 dark:bg-slate-950/40 border border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/10 rounded-lg flex items-center justify-between text-slate-700 dark:text-slate-300 font-mono">
                  <span className="flex items-center gap-2">
                    <FolderOpen className="w-3.5 h-3.5 text-vibeCyan" /> src/components
                  </span>
                  <ChevronRight className="w-3 h-3 text-slate-500" />
                </div>
                <div className="p-2 bg-slate-100 dark:bg-slate-950/40 border border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/10 rounded-lg flex items-center justify-between text-slate-700 dark:text-slate-300 font-mono">
                  <span className="flex items-center gap-2">
                    <FolderOpen className="w-3.5 h-3.5 text-vibePurple" /> src/context
                  </span>
                  <ChevronRight className="w-3 h-3 text-slate-500" />
                </div>
                <div className="pl-4 space-y-1.5 mt-2">
                  <div className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-white/5 text-slate-600 dark:text-slate-400 flex items-center gap-2 font-mono text-[11px]">
                    <Code className="w-3 h-3 text-indigo-400" /> App.tsx
                  </div>
                  <div className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-white/5 text-slate-600 dark:text-slate-400 flex items-center gap-2 font-mono text-[11px]">
                    <Code className="w-3 h-3 text-amber-400" /> mockData.ts
                  </div>
                </div>
              </div>
            )}

            {/* AGENTS VIEW */}
            {activeSidebar === 'agents' && (
              <div className="space-y-4">
                {agents.map(a => (
                  <div key={a.id} className="p-3 bg-slate-100 dark:bg-slate-950/30 border border-slate-200 dark:border-white/5 rounded-xl space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-800 dark:text-white">{a.name}</span>
                      <span className={`text-[10px] px-1.5 py-0.2 rounded border ${
                        a.status === 'Working' || a.status === 'Active' ? 'bg-indigo-500/10 text-indigo-500 dark:text-indigo-400 border-indigo-500/20' : 'bg-slate-50 dark:bg-white/5 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-white/5'
                      }`}>{a.status}</span>
                    </div>
                    <div className="w-full h-1 bg-slate-200 dark:bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-vibeAccent to-vibePurple transition-all duration-300" style={{ width: `${a.progress}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* HISTORY VIEW */}
            {activeSidebar === 'history' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-slate-500 font-bold uppercase">{history.length} Saved Prompts</span>
                  {history.length > 0 && (
                    <button onClick={clearHistory} className="text-[10px] text-rose-400 hover:text-rose-300 flex items-center gap-1 cursor-pointer">
                      <Trash2 className="w-3 h-3" /> Clear
                    </button>
                  )}
                </div>
                {history.length === 0 ? (
                  <p className="text-xs text-slate-500 italic">No history yet. Run a prompt to save it.</p>
                ) : (
                  <div className="space-y-2 max-h-[300px] overflow-y-auto">
                    {history.map((h, i) => (
                      <button
                        key={i}
                        onClick={() => setPromptInput(h)}
                        className="w-full p-2.5 bg-slate-100/50 hover:bg-slate-100 dark:bg-slate-950/20 dark:hover:bg-slate-950/60 border border-slate-200 dark:border-white/5 text-left rounded-lg text-xs text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition line-clamp-2 cursor-pointer font-mono"
                      >
                        {h}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* SAVED BLUEPRINTS VIEW */}
            {activeSidebar === 'workflows' && (
              <div className="space-y-3">
                {[
                  { name: 'Micro-Frontend blue', desc: 'Sets up isolated Tailwind compiler paths.' },
                  { name: 'Auth & OAuth flow', desc: 'Pre-configures Google auth context templates.' },
                  { name: 'Premium Dark theme', desc: 'Enables custom neon overlay tokens.' }
                ].map((w, idx) => (
                  <div key={idx} className="p-3 bg-slate-100 dark:bg-slate-950/30 border border-slate-200 dark:border-white/5 rounded-xl">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-white">{w.name}</h4>
                    <p className="text-[10px] text-slate-600 dark:text-slate-500 mt-1">{w.desc}</p>
                  </div>
                ))}
              </div>
            )}

            {/* SETTINGS VIEW */}
            {activeSidebar === 'settings' && (
              <div className="space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="text-slate-600 dark:text-slate-500 text-[10px] font-bold uppercase">LLM Workspace Model</label>
                  <select className="w-full p-2 bg-white dark:bg-slate-950 border border-slate-200 dark:border-white/10 rounded-lg text-slate-800 dark:text-slate-300 outline-none">
                    <option>vibe-coder-3.5-flash</option>
                    <option>vibe-planner-agent-2.0</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-slate-600 dark:text-slate-500 text-[10px] font-bold uppercase">Auto-Compile</label>
                  <div className="flex items-center gap-2 mt-1">
                    <input type="checkbox" defaultChecked className="rounded border-slate-300 dark:border-white/15 bg-white dark:bg-slate-950 text-vibeAccent" />
                    <span className="text-slate-600 dark:text-slate-400 text-[11px]">Deploy immediately on save</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Quick info footer */}
          <div className="pt-4 border-t border-slate-200 dark:border-white/5 flex items-center justify-between text-[10px] text-slate-500 font-mono">
            <span>Server: local-node-3</span>
            <span className="text-emerald-500">Online</span>
          </div>
        </div>

        {/* CENTER PROMPT PANEL */}
        <div className="flex-1 flex flex-col gap-4 z-10">
          {/* Prompt Entry Box */}
          <div className="p-5 glass rounded-2xl space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-vibeAccent animate-pulse" />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-300">Prompt Editor Workspace</span>
              </div>
              <div className="text-[10px] font-mono text-slate-500">Local memory is active</div>
            </div>

            <div className="relative">
              <textarea
                placeholder="Describe what you want to build (e.g., 'Build a Login Page' or write your own custom prompt)..."
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                disabled={generating}
                rows={4}
                className="w-full p-4 bg-slate-100 dark:bg-slate-950/40 border border-slate-200 dark:border-white/10 rounded-xl focus:border-vibeAccent focus:ring-1 focus:ring-vibeAccent outline-none text-sm text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 resize-none transition"
              />
              {isRecording && (
                <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm rounded-xl flex flex-col items-center justify-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-rose-500/20 border border-rose-500/30 flex items-center justify-center animate-pulse">
                    <Mic className="w-5 h-5 text-rose-400" />
                  </div>
                  <span className="text-xs font-mono text-rose-300">Listening to voice dictate...</span>
                </div>
              )}
            </div>

            {/* Attached file badges */}
            {attachedFiles.length > 0 && (
              <div className="flex flex-wrap gap-2 py-1">
                {attachedFiles.map(f => (
                  <span key={f} className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[10px] font-mono rounded bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5 text-slate-700 dark:text-slate-300">
                    <Paperclip className="w-3 h-3 text-slate-500" /> {f}
                    <button onClick={() => removeAttachedFile(f)} className="text-slate-500 hover:text-rose-400 font-bold ml-1">×</button>
                  </span>
                ))}
              </div>
            )}

            {/* Actions toolbar */}
            <div className="flex justify-between items-center">
              <div className="flex gap-2">
                <button
                  onClick={triggerAttachFile}
                  disabled={generating}
                  className="px-3 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-950/40 dark:hover:bg-slate-950/80 border border-slate-200 dark:border-white/5 rounded-xl text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  title="Attach Context Files"
                >
                  <Paperclip className="w-3.5 h-3.5" /> Context File
                </button>
                <button
                  onClick={triggerVoicePrompt}
                  disabled={generating}
                  className="px-3 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-950/40 dark:hover:bg-slate-950/80 border border-slate-200 dark:border-white/5 rounded-xl text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  title="Voice Prompt dictation"
                >
                  <Mic className="w-3.5 h-3.5" /> Voice Prompt
                </button>
              </div>

              {generating ? (
                <button
                  onClick={() => {
                    setGenerating(false);
                    setConsoleLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ⚠️ Generation cancelled by user.`]);
                  }}
                  className="px-5 py-2.5 bg-rose-600/20 hover:bg-rose-600 border border-rose-500/30 text-rose-300 hover:text-white font-bold rounded-xl text-xs transition flex items-center gap-1.5 cursor-pointer"
                >
                  <Square className="w-3.5 h-3.5 fill-current" /> Stop Vibe
                </button>
              ) : (
                <button
                  onClick={handleGenerate}
                  disabled={!promptInput.trim()}
                  className="px-5 py-2.5 bg-gradient-to-r from-vibeAccent to-vibePurple text-white font-bold rounded-xl text-xs shadow-lg shadow-vibeAccent/25 hover:shadow-vibeAccent/45 transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <Play className="w-3.5 h-3.5 fill-current" /> Generate App
                </button>
              )}
            </div>
          </div>

          {/* ACTIVE PIPELINE OVERVIEW */}
          <div className="p-4 glass rounded-2xl flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Workflow Pipeline:</span>
            <div className="flex flex-wrap gap-3">
              {[
                { id: 'planner', label: 'Planner' },
                { id: 'research', label: 'Research' },
                { id: 'designer', label: 'Designer' },
                { id: 'coding', label: 'Coding' },
                { id: 'review', label: 'Reviewer' },
                { id: 'deployment', label: 'Deployer' }
              ].map(w => (
                <span
                  key={w.id}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold border transition duration-300 ${
                    activeWorkflow === w.id
                      ? 'bg-vibeAccent/10 border-vibeAccent text-vibeAccent shadow-[0_0_12px_rgba(99,102,241,0.25)]'
                      : 'bg-slate-100 dark:bg-slate-950/20 border-slate-200 dark:border-white/5 text-slate-500'
                  }`}
                >
                  {w.label}
                </span>
              ))}
            </div>
          </div>

          {/* TERMINAL CONSOLE LOGS */}
          <div className="p-4 bg-slate-950 dark:bg-[#0a0f1d] border border-slate-200 dark:border-white/5 rounded-2xl flex flex-col h-44 overflow-hidden shadow-inner relative">
            <div className="flex items-center gap-2 pb-2 mb-2 border-b border-slate-200 dark:border-white/5 font-mono text-[10px] text-slate-600 dark:text-slate-500 select-none">
              <Terminal className="w-3.5 h-3.5 text-indigo-400" />
              <span>LOG CONSOLE TERMINAL - OUTPUTS</span>
            </div>
            
            <div className="flex-grow overflow-y-auto font-mono text-[11px] space-y-1.5 text-indigo-300">
              {consoleLogs.length === 0 ? (
                <div className="text-slate-600 italic">Console is ready. Enter prompt and click generate...</div>
              ) : (
                consoleLogs.map((log, idx) => (
                  <div key={idx} className="flex gap-2">
                    <span className="text-slate-600 select-none">&gt;</span>
                    <span>{log}</span>
                  </div>
                ))
              )}
              <div ref={consoleBottomRef} />
            </div>
          </div>
        </div>

        {/* RIGHT PANEL - RESPONSE & PREVIEW */}
        <div className="flex-grow lg:w-1/2 flex flex-col glass rounded-2xl overflow-hidden z-10 min-h-[400px]">
          
          {/* Header tabs */}
          <div className="flex justify-between items-center bg-slate-100/50 dark:bg-slate-950/30 border-b border-slate-200 dark:border-white/5 px-4 h-12 flex-shrink-0">
            <div className="flex bg-slate-200/50 dark:bg-slate-900/60 p-0.5 border border-slate-300 dark:border-white/5 rounded-lg text-xs">
              <button
                onClick={() => setEditorTab('code')}
                className={`px-3 py-1 rounded-md font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                  editorTab === 'code' ? 'bg-white dark:bg-slate-950 text-indigo-600 dark:text-indigo-400 shadow-sm border border-slate-200 dark:border-white/5' : 'text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <Code className="w-3.5 h-3.5" /> Component.tsx
              </button>
              <button
                onClick={() => setEditorTab('preview')}
                className={`px-3 py-1 rounded-md font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                  editorTab === 'preview' ? 'bg-white dark:bg-slate-950 text-indigo-600 dark:text-indigo-400 shadow-sm border border-slate-200 dark:border-white/5' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <Eye className="w-3.5 h-3.5" /> Live Preview
              </button>
            </div>

            {/* Toolbar actions */}
            {editorTab === 'code' && streamedCode && (
              <button
                onClick={handleCopyCode}
                className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-950/40 dark:hover:bg-slate-950 border border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/10 rounded-lg text-[10px] font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition flex items-center gap-1.5 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" /> Copy Code
                  </>
                )}
              </button>
            )}
          </div>

          {/* Main workspace contents panel */}
          <div className="flex-grow p-4 overflow-y-auto max-h-[500px]">
            <AnimatePresence mode="wait">
              {editorTab === 'code' ? (
                <motion.div
                  key="code"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="font-mono text-xs rounded-xl bg-slate-950/40 border border-white/5 min-h-[350px]"
                >
                  {streamedCode ? (
                    <div className={generating ? 'typing-cursor' : ''}>
                      <SyntaxHighlighter code={streamedCode} />
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-80 text-slate-500 font-sans gap-2">
                      <Code className="w-8 h-8 text-slate-600 animate-pulse" />
                      <p className="text-xs">React components code will render here...</p>
                    </div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="preview"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="rounded-xl min-h-[350px]"
                >
                  {streamedCode ? (
                    <PreviewRenderer promptKey={activePromptKey} />
                  ) : (
                    <div className="flex flex-col items-center justify-center h-80 text-slate-500 gap-2">
                      <Eye className="w-8 h-8 text-slate-600 animate-pulse" />
                      <p className="text-xs">Live interactive preview mockup will render here...</p>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Workspace;
