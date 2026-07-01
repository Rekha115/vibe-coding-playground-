import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Calendar, Search, Code, Palette, ShieldCheck, Rocket,
  Terminal, Cpu, GitFork, Bookmark, Layers, Smartphone,
  ArrowRight, Copy, Check, Star, Play, Sparkles, Zap
} from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import {
  AGENTS_DATA,
  PROJECTS_DATA,
  TESTIMONIALS_DATA,
  FEATURES_DATA,
  PROMPT_LIBRARY,
  type Agent
} from '../data/mockData';

// Map icon string name to Lucide React Icon Component
const IconMap: Record<string, any> = {
  Calendar,
  Search,
  Code,
  Palette,
  ShieldCheck,
  Rocket,
  Terminal,
  Cpu,
  GitFork,
  Bookmark,
  Layers,
  Smartphone
};

// Animated Counter component
const AnimatedCounter: React.FC<{ target: number; suffix?: string; label: string }> = ({ target, suffix = '', label }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = target;
      if (start === end) return;

      const duration = 1.5; // seconds
      const totalMiliseconds = duration * 1000;
      const stepTime = Math.max(Math.floor(totalMiliseconds / end), 20);
      
      const timer = setInterval(() => {
        start += Math.ceil(end / 40);
        if (start >= end) {
          clearInterval(timer);
          setCount(end);
        } else {
          setCount(start);
        }
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [isInView, target]);

  return (
    <div ref={ref} className="text-center p-6 rounded-2xl border border-white/5 bg-slate-900/30 backdrop-blur-md">
      <div className="text-4xl font-extrabold text-white mb-2 bg-gradient-to-r from-vibeAccent via-vibePurple to-vibeCyan bg-clip-text text-transparent">
        {count}
        {suffix}
      </div>
      <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest">{label}</div>
    </div>
  );
};

const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [promptFilter, setPromptFilter] = useState('');
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(0);

  // Cycle the workflow active node every 2 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveWorkflowStep((prev) => (prev + 1) % 8);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const handleRunInWorkspace = (promptText: string) => {
    // Save prompt to local storage temporarily to be fetched by workspace
    localStorage.setItem('vibe_pending_prompt', promptText);
    navigate('/workspace');
  };

  const filteredPrompts = PROMPT_LIBRARY.filter(p =>
    p.title.toLowerCase().includes(promptFilter.toLowerCase()) ||
    p.prompt.toLowerCase().includes(promptFilter.toLowerCase()) ||
    p.category.toLowerCase().includes(promptFilter.toLowerCase())
  );

  const workflowSteps = [
    { label: 'User Prompt', color: '#6366F1' },
    { label: 'Planner', color: '#3B82F6' },
    { label: 'Research', color: '#22D3EE' },
    { label: 'Designer', color: '#EC4899' },
    { label: 'Coding', color: '#8B5CF6' },
    { label: 'Reviewer', color: '#10B981' },
    { label: 'Deployment', color: '#14B8A6' },
    { label: 'Completed', color: '#10B981' }
  ];

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-vibeBg grid-bg transition-all duration-300">
      
      {/* BACKGROUND DECORATIONS */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-vibeAccent/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-vibePurple/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-[500px] h-[500px] bg-vibeCyan/5 rounded-full blur-[150px] pointer-events-none" />

      {/* HERO SECTION */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 flex flex-col lg:flex-row items-center gap-12 overflow-hidden">
        {/* Left Side Content */}
        <div className="flex-1 space-y-8 text-center lg:text-left z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-vibeAccent/10 border border-vibeAccent/20 rounded-full text-xs font-semibold text-indigo-300 animate-pulse"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Futuristic Multi-Agent AI Development Sandbox</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight text-slate-900 dark:text-white"
          >
            Build, Think & Create <br />
            with{' '}
            <span className="bg-gradient-to-r from-vibeAccent via-vibePurple to-vibeCyan bg-clip-text text-transparent">
              AI Agents
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed"
          >
            Experience the future of Vibe Coding where multiple intelligent agents collaborate to help developers, designers, and creators turn speech or text into functional interfaces.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4"
          >
            <button
              onClick={() => navigate('/workspace')}
              className="px-6 py-3.5 bg-gradient-to-r from-vibeAccent to-vibePurple text-white font-bold rounded-xl shadow-lg shadow-vibeAccent/25 hover:shadow-vibeAccent/40 transition flex items-center gap-2 group cursor-pointer"
            >
              Launch Workspace
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => {
                document.getElementById('agents')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-6 py-3.5 bg-slate-100 dark:bg-slate-900/40 border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 text-slate-700 dark:text-slate-300 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-900/60 transition cursor-pointer"
            >
              Explore Agents
            </button>
          </motion.div>
        </div>

        {/* Right Side Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex-1 relative w-full max-w-lg lg:max-w-none flex justify-center z-10"
        >
          {/* Main Workspace Preview Card */}
          <div className="w-full bg-white/85 dark:bg-[#111827]/70 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-2xl p-4 shadow-2xl relative overflow-hidden group">
            {/* Header border */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100 dark:border-white/5">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <span className="text-[10px] font-mono text-slate-500">vibe-workspace - localhost:5173</span>
              <div className="w-12 h-1 bg-slate-100 dark:bg-white/5 rounded" />
            </div>

            {/* Simulated UI layout */}
            <div className="grid grid-cols-3 gap-3">
              {/* Left Mock Sidebar */}
              <div className="space-y-2.5">
                <div className="h-6 bg-slate-100 dark:bg-white/5 rounded-lg flex items-center px-2">
                  <div className="w-2 h-2 rounded-full bg-indigo-500 mr-2" />
                  <div className="w-10 h-2 bg-slate-200 dark:bg-white/5 rounded" />
                </div>
                <div className="p-2 bg-slate-55 dark:bg-white/5 rounded-lg space-y-1.5">
                  <div className="w-full h-1.5 bg-slate-200 dark:bg-white/10 rounded" />
                  <div className="w-3/4 h-1.5 bg-slate-200 dark:bg-white/10 rounded" />
                  <div className="w-1/2 h-1.5 bg-slate-200 dark:bg-white/10 rounded" />
                </div>
                <div className="h-20 bg-slate-100 dark:bg-white/5 rounded-lg border border-dashed border-slate-200 dark:border-white/10 flex items-center justify-center">
                  <div className="w-5 h-5 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center animate-ping">
                    <Zap className="w-2.5 h-2.5 text-indigo-400" />
                  </div>
                </div>
              </div>

              {/* Center Code Editor Block */}
              <div className="col-span-2 space-y-3">
                <div className="bg-slate-950 rounded-xl p-3 border border-white/5 font-mono text-[9px] leading-relaxed text-indigo-300">
                  <span className="code-comment">// Generating Hero Component...</span><br />
                  <span className="code-keyword">import</span> React <span className="code-keyword">from</span> <span className="code-string">'react'</span>;<br />
                  <span className="code-keyword">import</span> &#123; Sparkles &#125; <span className="code-keyword">from</span> <span className="code-string">'lucide-react'</span>;<br />
                  <br />
                  <span className="code-keyword">export default function</span> <span className="code-function">Hero</span>() &#123;<br />
                  &nbsp;&nbsp;<span className="code-keyword">return</span> (<br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="code-tag">div</span> <span className="code-attr">className</span>=<span className="code-string">"bg-slate-900"</span>&gt;<br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="code-tag">Sparkles</span> <span className="code-attr">className</span>=<span className="code-string">"w-5 h-5"</span> /&gt;<br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&lt;/<span className="code-tag">div</span>&gt;<br />
                  &nbsp;&nbsp;);<br />
                  &#125;
                </div>

                {/* Micro agent logs */}
                <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-950/40 border border-slate-200 dark:border-white/5 flex items-center justify-between text-slate-700 dark:text-slate-300">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-mono">Coding Agent is active...</span>
                  </div>
                  <span className="text-[9px] font-mono text-indigo-500 dark:text-indigo-400 font-bold">85% compiled</span>
                </div>
              </div>
            </div>

            {/* Connecting floating Node overlays */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-vibeAccent/10 blur-xl pointer-events-none"
            />
            
            {/* Floating agent indicators on landing */}
            <motion.div
              animate={{ y: [0, 8, 0], x: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
              className="absolute top-20 -right-4 p-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-lg rounded-xl flex items-center gap-2 z-20 hover:border-vibeAccent/30 transition duration-300"
            >
              <div className="p-1 rounded-lg bg-pink-500/10 text-pink-400">
                <Palette className="w-3.5 h-3.5" />
              </div>
              <div className="text-[9px]">
                <h4 className="font-bold text-slate-800 dark:text-white">UI Designer</h4>
                <p className="text-slate-500 font-mono">Ready</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0], x: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut', delay: 0.5 }}
              className="absolute bottom-16 -left-8 p-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-lg rounded-xl flex items-center gap-2 z-20 hover:border-vibeCyan/30 transition duration-300"
            >
              <div className="p-1 rounded-lg bg-cyan-500/10 text-cyan-400">
                <Search className="w-3.5 h-3.5" />
              </div>
              <div className="text-[9px]">
                <h4 className="font-bold text-slate-800 dark:text-white">Research Agent</h4>
                <p className="text-cyan-500 dark:text-cyan-400 font-mono animate-pulse">Working</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* WORKFLOW VISUALIZATION */}
      <section id="workflow" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative border-t border-slate-200 dark:border-white/5">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Agent Collaboration Pipeline</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
            Watch prompt directives travel through specialized agent nodes in real-time.
          </p>
        </div>

        {/* Workflow Line visualization */}
        <div className="relative overflow-x-auto pb-4">
          <div className="flex items-center justify-between min-w-[900px] px-8 relative h-28">
            {/* SVG Connecting Background Line */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-2 z-0 px-24">
              <svg className="w-full h-2 overflow-visible" fill="none">
                <line
                  x1="0%"
                  y1="50%"
                  x2="100%"
                  y2="50%"
                  stroke="rgba(120, 120, 120, 0.15)"
                  strokeWidth="4"
                />
                <line
                  x1="0%"
                  y1="50%"
                  x2="100%"
                  y2="50%"
                  stroke="url(#pulseGradient)"
                  strokeWidth="4"
                  className="animated-dash-line"
                />
                <defs>
                  <linearGradient id="pulseGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#6366F1" />
                    <stop offset="50%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#10B981" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Nodes */}
            {workflowSteps.map((step, idx) => {
              const isActive = activeWorkflowStep === idx;
              return (
                <div key={idx} className="flex flex-col items-center z-10 relative">
                  <motion.div
                    animate={isActive ? { scale: 1.15 } : { scale: 1 }}
                    className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isActive
                        ? 'bg-white dark:bg-slate-900 border-2 border-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.5)]'
                        : 'bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-white/10'
                    }`}
                  >
                    <span
                      className={`text-xs font-mono font-bold ${
                        isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </motion.div>
                  <span
                    className={`text-xs font-bold mt-3 transition-colors duration-300 ${
                      isActive ? 'text-slate-900 dark:text-white' : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MULTI-AGENT SECTION */}
      <section id="agents" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-200 dark:border-white/5">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Our Agent Roster</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
            Meet the autonomous co-developers that collaborate to write your application.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {AGENTS_DATA.map((agent: Agent) => {
            const IconComponent = IconMap[agent.icon] || Code;
            return (
              <motion.div
                key={agent.id}
                whileHover={{ y: -6 }}
                className="p-6 rounded-2xl bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-white/10 hover:border-vibeAccent/30 transition-all duration-300 relative group overflow-hidden shadow-sm dark:shadow-none"
              >
                {/* Background glow hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-vibeAccent/0 via-vibeAccent/0 to-vibeAccent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Top: Icon + Status */}
                <div className="flex items-start justify-between">
                  <div className={`p-3 rounded-xl bg-gradient-to-tr ${agent.color} text-white`}>
                    <IconComponent className="w-5 h-5" />
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-semibold border rounded-full ${
                      agent.status === 'Working' || agent.status === 'Active'
                        ? 'bg-indigo-500/10 text-indigo-500 dark:text-indigo-400 border-indigo-500/20'
                        : agent.status === 'Completed'
                        ? 'bg-emerald-500/10 text-emerald-550 dark:text-emerald-400 border-emerald-500/20'
                        : agent.status === 'Analyzing'
                        ? 'bg-purple-500/10 text-purple-550 dark:text-purple-400 border-purple-500/20'
                        : 'bg-slate-50 dark:bg-white/5 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-white/10'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        agent.status === 'Working' || agent.status === 'Active'
                          ? 'bg-indigo-400 animate-pulse'
                          : agent.status === 'Completed'
                          ? 'bg-emerald-450 dark:bg-emerald-400'
                          : agent.status === 'Analyzing'
                          ? 'bg-purple-450 dark:bg-purple-400 animate-pulse'
                          : 'bg-slate-400'
                      }`}
                    />
                    {agent.status}
                  </span>
                </div>

                {/* Text Details */}
                <h3 className="text-lg font-bold text-slate-800 dark:text-white mt-6">{agent.name}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed h-10">{agent.description}</p>

                {/* Progress bar */}
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/5 space-y-2">
                  <div className="flex justify-between text-[10px] font-mono text-slate-500">
                    <span>Task completion</span>
                    <span>{agent.progress}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 dark:bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${agent.progress}%` }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-vibeAccent to-vibePurple"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-200 dark:border-white/5">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Workspace Capabilities</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
            Engineered with state-of-the-art developer integrations to speed up frontend workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES_DATA.map((feat) => {
            const IconComponent = IconMap[feat.icon] || Cpu;
            return (
              <motion.div
                key={feat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                whileHover={{ scale: 1.02 }}
                className="p-6 rounded-2xl bg-white dark:bg-[#111827]/40 border border-slate-200 dark:border-white/5 hover:border-slate-350 dark:hover:border-white/10 transition-all duration-300 shadow-sm dark:shadow-none"
              >
                <div className="w-10 h-10 rounded-xl bg-vibeAccent/10 border border-vibeAccent/20 flex items-center justify-center text-vibeAccent mb-6">
                  <IconComponent className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-800 dark:text-white">{feat.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">{feat.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* STATISTICS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-200 dark:border-white/5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <AnimatedCounter target={10} suffix="+" label="AI Agents" />
          <AnimatedCounter target={500} suffix="+" label="Projects Shipped" />
          <AnimatedCounter target={99} suffix="%" label="Frontend Components" />
          <AnimatedCounter target={100} suffix="%" label="Responsive UI" />
        </div>
      </section>

      {/* RECENT PROJECTS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-200 dark:border-white/5">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Generated Projects</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
            Explore ready-made application templates built entirely via vibe coding agent commands.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS_DATA.map((proj) => (
            <motion.div
              key={proj.id}
              whileHover={{ y: -6 }}
              className="group bg-white dark:bg-slate-900/30 border border-slate-200 dark:border-white/5 hover:border-slate-350 dark:hover:border-white/15 rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm dark:shadow-none"
            >
              {/* Image with zoom effect */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
              </div>

              {/* Body */}
              <div className="p-5 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-800 dark:text-white group-hover:text-vibeAccent transition duration-200">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed line-clamp-2">
                    {proj.description}
                  </p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {proj.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 text-[10px] font-mono rounded bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/5">
                  <button
                    onClick={() => {
                      // Map titles to library prompts
                      const matchedPrompt = PROMPT_LIBRARY.find(
                        p => p.title.toLowerCase().includes(proj.title.toLowerCase().split(' ')[0])
                      );
                      handleRunInWorkspace(matchedPrompt?.prompt || `Create a custom dashboard for a ${proj.title}`);
                    }}
                    className="w-full py-2 bg-slate-100 dark:bg-slate-950/40 hover:bg-vibeAccent border border-slate-200 dark:border-white/5 hover:border-transparent text-xs font-bold rounded-lg text-slate-600 dark:text-slate-300 hover:text-white transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    Open in Workspace <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PROMPT LIBRARY SECTION */}
      <section id="prompts" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-200 dark:border-white/5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Prompt Templates</h2>
            <p className="text-sm text-slate-650 dark:text-slate-400 mt-2">
              Browse pre-written directives to test complex layout generations in the sandbox.
            </p>
          </div>

          {/* Search bar */}
          <div className="w-full max-w-sm relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
            <input
              type="text"
              placeholder="Search library templates..."
              value={promptFilter}
              onChange={(e) => setPromptFilter(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-white/10 rounded-xl focus:border-vibeAccent focus:ring-1 focus:ring-vibeAccent transition outline-none text-xs text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPrompts.map((p) => {
            const IconComponent = IconMap[p.icon] || Cpu;
            return (
              <div
                key={p.id}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900/30 border border-slate-200 dark:border-white/5 flex flex-col justify-between hover:border-slate-350 dark:hover:border-white/10 transition shadow-sm dark:shadow-none"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-2.5 py-0.5 text-[9px] font-bold tracking-wider uppercase font-mono rounded bg-slate-100 dark:bg-white/5 text-vibeCyan border border-slate-200 dark:border-white/5">
                      {p.category}
                    </span>
                    <IconComponent className="w-4 h-4 text-slate-500" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-800 dark:text-white">{p.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed line-clamp-3">
                    {p.prompt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/5 flex gap-2">
                  <button
                    onClick={() => handleCopy(p.id, p.prompt)}
                    className="flex-1 py-2 bg-slate-100 hover:bg-slate-250 dark:bg-slate-950/30 dark:hover:bg-slate-950/60 border border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/15 text-xs font-semibold rounded-lg text-slate-600 dark:text-slate-300 hover:text-slate-850 dark:hover:text-white transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {copiedId === p.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-slate-500" /> Copy
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => handleRunInWorkspace(p.prompt)}
                    className="flex-1 py-2 bg-vibeAccent/15 hover:bg-vibeAccent border border-vibeAccent/20 hover:border-transparent text-xs font-bold rounded-lg text-indigo-500 dark:text-indigo-300 hover:text-white transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" /> Run
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-200 dark:border-white/5">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Developer Feedback</h2>
          <p className="text-sm text-slate-650 dark:text-slate-400 mt-2">
            See what engineers, creators, and design leads are saying about our agent orchestration engine.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS_DATA.map((t) => (
            <div
              key={t.id}
              className="p-6 rounded-2xl bg-white dark:bg-[#111827]/40 border border-slate-200 dark:border-white/5 relative hover:border-slate-350 dark:hover:border-white/10 transition flex flex-col justify-between shadow-sm dark:shadow-none"
            >
              <div className="space-y-4">
                {/* Stars */}
                <div className="flex gap-1">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 italic leading-relaxed">
                  "{t.feedback}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-6 mt-6 border-t border-slate-100 dark:border-white/5">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-9 h-9 rounded-full object-cover border border-white/10"
                />
                <div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-white">{t.name}</h4>
                  <span className="text-[10px] text-slate-500 font-medium">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-vibeAccent/20 via-vibePurple/10 to-transparent border border-slate-200 dark:border-white/10 relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl text-center sm:text-left relative z-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">Ready to test agent orchestration?</h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Launch our interactive editor workspace and see how our agents turn plain-text prompts into modular components.
            </p>
          </div>
          <button
            onClick={() => navigate('/workspace')}
            className="px-6 py-3.5 bg-gradient-to-r from-vibeAccent to-vibePurple text-white font-bold rounded-xl shadow-lg shadow-vibeAccent/25 hover:shadow-vibeAccent/45 transition duration-300 flex items-center gap-1.5 whitespace-nowrap cursor-pointer hover:scale-105 active:scale-95"
          >
            Launch Playground <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

    </div>
  );
};

export default LandingPage;
