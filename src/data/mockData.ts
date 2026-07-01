export interface Agent {
  id: string;
  name: string;
  role: string;
  icon: string;
  description: string;
  status: 'Ready' | 'Working' | 'Active' | 'Analyzing' | 'Completed';
  progress: number;
  color: string;
  pulseColor: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  feedback: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface PromptItem {
  id: string;
  title: string;
  prompt: string;
  category: string;
  icon: string;
}

export const AGENTS_DATA: Agent[] = [
  {
    id: 'planner',
    name: 'Planner Agent',
    role: 'Planner',
    icon: 'Calendar',
    description: 'Breaks projects into actionable tasks.',
    status: 'Ready',
    progress: 0,
    color: 'from-blue-500 to-indigo-600',
    pulseColor: 'rgba(59, 130, 246, 0.4)'
  },
  {
    id: 'research',
    name: 'Research Agent',
    role: 'Researcher',
    icon: 'Search',
    description: 'Collects ideas, dependencies, and docs.',
    status: 'Working',
    progress: 45,
    color: 'from-cyan-400 to-blue-500',
    pulseColor: 'rgba(34, 211, 238, 0.4)'
  },
  {
    id: 'designer',
    name: 'UI Designer Agent',
    role: 'Designer',
    icon: 'Palette',
    description: 'Creates beautiful layouts and design systems.',
    status: 'Ready',
    progress: 0,
    color: 'from-pink-500 to-purple-600',
    pulseColor: 'rgba(236, 72, 153, 0.4)'
  },
  {
    id: 'coding',
    name: 'Coding Agent',
    role: 'Coder',
    icon: 'Code',
    description: 'Generates clean, responsive frontend code.',
    status: 'Active',
    progress: 75,
    color: 'from-purple-500 to-indigo-500',
    pulseColor: 'rgba(139, 92, 246, 0.4)'
  },
  {
    id: 'review',
    name: 'Review Agent',
    role: 'Reviewer',
    icon: 'ShieldCheck',
    description: 'Reviews code quality, speed, and accessibility.',
    status: 'Analyzing',
    progress: 10,
    color: 'from-amber-400 to-emerald-500',
    pulseColor: 'rgba(16, 185, 129, 0.4)'
  },
  {
    id: 'deployment',
    name: 'Deployment Agent',
    role: 'Deployer',
    icon: 'Rocket',
    description: 'Prepares production deployment & host environments.',
    status: 'Completed',
    progress: 100,
    color: 'from-emerald-400 to-teal-500',
    pulseColor: 'rgba(16, 185, 129, 0.4)'
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: '1',
    title: 'Portfolio Generator',
    description: 'Interactive portfolio app showcasing dark theme profiles and custom animated galleries.',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80',
    tags: ['React', 'Framer Motion', 'Glassmorphism'],
    link: '#workspace'
  },
  {
    id: '2',
    title: 'Landing Page Builder',
    description: 'A modular visual editor with customizable blocks for rapid landing page composition.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
    tags: ['React', 'Dnd Kit', 'Tailwind CSS'],
    link: '#workspace'
  },
  {
    id: '3',
    title: 'Dashboard UI',
    description: 'A premium SaaS dashboard layout with interactive chart displays and notification controls.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
    tags: ['Charts', 'Vite', 'TypeScript'],
    link: '#workspace'
  },
  {
    id: '4',
    title: 'Resume Website',
    description: 'A clean single-page CV resume with PDF download capabilities and floating timelines.',
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=600&q=80',
    tags: ['Responsive', 'Lucide', 'Tailwind'],
    link: '#workspace'
  },
  {
    id: '5',
    title: 'Task Manager',
    description: 'A collaborative Kanban style project tracker featuring drag-and-drop actions and timers.',
    image: 'https://images.unsplash.com/photo-1611224885990-ab7363d1f2a9?auto=format&fit=crop&w=600&q=80',
    tags: ['React Hooks', 'Kanban', 'Framer'],
    link: '#workspace'
  },
  {
    id: '6',
    title: 'Weather App',
    description: 'Geolocated weather forecast interface with glowing widgets and changing background scenes.',
    image: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&w=600&q=80',
    tags: ['API Integration', 'UI Widgets', 'CSS Gradients'],
    link: '#workspace'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    role: 'Lead Developer @ Linear',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    feedback: 'Vibe Coding Playground has completely redefined our developer workspace. Having AI agents coordinate tasks in real-time feels like working with a multi-disciplinary team.'
  },
  {
    id: '2',
    name: 'Marcus Chen',
    role: 'Independent Designer',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    feedback: 'The glassmorphic design and smooth micro-interactions are stunning. Generating interactive mockups directly from prompts is a game-changer for building layouts.'
  },
  {
    id: '3',
    name: 'Elena Rostova',
    role: 'CTO @ CyberSpace Labs',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    feedback: 'Watching the agents communicate, run tests, and deploy builds sequentially is mesmerizing. Highly animated, highly premium, and incredibly useful.'
  }
];

export const FEATURES_DATA: Feature[] = [
  {
    id: '1',
    title: 'Natural Language Programming',
    description: 'Describe what you want to build in plain English and watch your vision materialize instantly.',
    icon: 'Terminal'
  },
  {
    id: '2',
    title: 'AI Agent Collaboration',
    description: 'Six specialized agents (Planner, Researcher, Designer, Coder, Reviewer, and Deployer) working synchronously.',
    icon: 'Cpu'
  },
  {
    id: '3',
    title: 'Interactive Workflow Visualizer',
    description: 'Track prompt progression from initial concept design to final deployment with glowing pipeline nodes.',
    icon: 'GitFork'
  },
  {
    id: '4',
    title: 'Prompt Library & History',
    description: 'Save frequently used prompt templates, copy templates, and track code generations in local storage.',
    icon: 'Bookmark'
  },
  {
    id: '5',
    title: 'Beautiful Code Preview',
    description: 'High-quality React components with structured Tailwind classes, instant copying, and interactive web mockups.',
    icon: 'Layers'
  },
  {
    id: '6',
    title: 'Responsive & Accessible',
    description: 'Fully responsive glassmorphism interface optimized for dark and light modes, accessible and mobile-ready.',
    icon: 'Smartphone'
  }
];

export const PROMPT_LIBRARY: PromptItem[] = [
  {
    id: 'login-page',
    title: 'Build a Login Page',
    prompt: 'Design a clean glassmorphic signup/login page with Google/GitHub social sign-in buttons, email & password validation, and micro-animations.',
    category: 'Authentication',
    icon: 'Lock'
  },
  {
    id: 'dashboard-ui',
    title: 'Create a Dashboard',
    prompt: 'Create a modern SaaS stats dashboard with KPI summary cards (sales, user growth, conversion rates), interactive data toggle tabs, and recent activity logs.',
    category: 'Dashboard',
    icon: 'LayoutDashboard'
  },
  {
    id: 'pricing-section',
    title: 'Generate Pricing Section',
    prompt: 'Build a responsive SaaS pricing grid with three tiers (Starter, Pro, Enterprise), a monthly/yearly toggle slider, and glowing badge for the recommended plan.',
    category: 'E-Commerce',
    icon: 'CreditCard'
  },
  {
    id: 'hero-section',
    title: 'Design Hero Section',
    prompt: 'Design a modern developer product landing page hero section with glowing text gradients, floating dashboard preview assets, and clean calls to action.',
    category: 'Landing Page',
    icon: 'Sparkles'
  },
  {
    id: 'portfolio-ui',
    title: 'Create Portfolio UI',
    prompt: 'Create a developer portfolio landing component displaying bio details, tech stack badges, contact form, and smooth grid filters for active projects.',
    category: 'Portfolio',
    icon: 'User'
  },
  {
    id: 'blog-ui',
    title: 'Build Blog UI',
    prompt: 'Build a grid of cards representing blog articles featuring categories, search filters, avatar author details, reading times, and an interactive newsletter signup.',
    category: 'Content',
    icon: 'FileText'
  }
];

export interface MockCodeSnippet {
  code: string;
  componentName: string;
}

export const MOCK_GENERATED_CODE: Record<string, MockCodeSnippet> = {
  'login-page': {
    componentName: 'LoginPage',
    code: `import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Github } from 'lucide-react';

export default function GlassLoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setMessage('Please fill in all fields.');
      return;
    }
    setLoading(true);
    setMessage('');
    setTimeout(() => {
      setLoading(false);
      setMessage('Successfully logged in! Redirecting...');
    }, 1500);
  };

  return (
    <div className="w-full max-w-md p-8 rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur-xl shadow-2xl relative overflow-hidden text-slate-100">
      {/* Decorative Gradient Glows */}
      <div className="absolute -top-24 -left-24 w-48 h-48 rounded-full bg-indigo-500/20 blur-3xl" />
      <div className="absolute -bottom-24 -right-24 w-48 h-48 rounded-full bg-pink-500/20 blur-3xl" />

      <div className="relative z-10 text-center mb-8">
        <h2 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          Welcome Back
        </h2>
        <p className="text-sm text-slate-400 mt-2">Enter details to enter your workspace</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">Email Address</label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="email"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-950/40 border border-white/10 rounded-xl focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition outline-none text-sm placeholder-slate-500"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">Password</label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-10 pr-10 py-3 bg-slate-950/40 border border-white/10 rounded-xl focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition outline-none text-sm placeholder-slate-500"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {message && (
          <p className={\`text-sm text-center \${message.includes('Success') ? 'text-emerald-400' : 'text-rose-400'}\`}>
            {message}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] transition font-medium rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              Sign In <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      <div className="relative z-10 flex items-center my-6">
        <div className="flex-grow border-t border-white/5" />
        <span className="mx-3 text-xs uppercase tracking-widest text-slate-500">Or continue with</span>
        <div className="flex-grow border-t border-white/5" />
      </div>

      <div className="relative z-10 grid grid-cols-2 gap-3">
        <button className="flex items-center justify-center gap-2 py-2.5 bg-slate-950/30 border border-white/5 rounded-xl hover:bg-slate-950/60 transition text-sm font-medium">
          <Github className="w-4 h-4" /> GitHub
        </button>
        <button className="flex items-center justify-center gap-2 py-2.5 bg-slate-950/30 border border-white/5 rounded-xl hover:bg-slate-950/60 transition text-sm font-medium">
          <span className="font-bold text-indigo-400">G</span> Google
        </button>
      </div>
    </div>
  );
}`
  },
  'dashboard-ui': {
    componentName: 'Dashboard',
    code: `import React, { useState } from 'react';
import { TrendingUp, Users, DollarSign, ArrowUpRight, ArrowDownRight, RefreshCw, Calendar } from 'lucide-react';

export default function AnalyticsDashboard() {
  const [timeRange, setTimeRange] = useState('7d');
  const [loading, setLoading] = useState(false);

  const stats = [
    { title: 'Total Revenue', value: '$45,231.89', change: '+20.1%', trend: 'up', icon: DollarSign, color: 'text-indigo-400 bg-indigo-500/10' },
    { title: 'Subscriptions', value: '+2,350', change: '+180.1%', trend: 'up', icon: Users, color: 'text-cyan-400 bg-cyan-500/10' },
    { title: 'Active Projects', value: '12,234', change: '-4.3%', trend: 'down', icon: TrendingUp, color: 'text-pink-400 bg-pink-500/10' }
  ];

  return (
    <div className="w-full max-w-4xl p-6 rounded-2xl border border-white/10 bg-slate-900/40 backdrop-blur-md text-slate-100">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            Workspace Analytics
          </h2>
          <p className="text-xs text-slate-400">Real-time developer activities and productivity logs</p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex bg-slate-950/50 p-1 border border-white/5 rounded-lg">
            {['7d', '30d', '90d'].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={\`px-3 py-1 text-xs font-semibold rounded-md transition \${timeRange === range ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}\`}
              >
                {range.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            onClick={() => {
              setLoading(true);
              setTimeout(() => setLoading(false), 800);
            }}
            className="p-2 bg-slate-950/30 border border-white/5 rounded-lg hover:bg-slate-950/60 transition text-slate-400 hover:text-slate-200"
          >
            <RefreshCw className={\`w-4 h-4 \${loading ? 'animate-spin' : ''}\`} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="p-5 rounded-xl border border-white/5 bg-slate-950/20 hover:border-white/10 transition group">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400">{stat.title}</span>
                <div className={\`p-2 rounded-lg \${stat.color} transition-transform group-hover:scale-110\`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3">
                <h3 className="text-2xl font-bold tracking-tight">{stat.value}</h3>
                <div className="flex items-center gap-1 mt-1 text-xs font-medium">
                  {stat.trend === 'up' ? (
                    <span className="text-emerald-400 flex items-center gap-0.5">
                      <ArrowUpRight className="w-3.5 h-3.5" /> {stat.change}
                    </span>
                  ) : (
                    <span className="text-rose-400 flex items-center gap-0.5">
                      <ArrowDownRight className="w-3.5 h-3.5" /> {stat.change}
                    </span>
                  )}
                  <span className="text-slate-500">from prev period</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-white/5 bg-slate-950/30 p-5">
        <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-indigo-400" /> Recent Deployments
        </h3>
        <div className="space-y-3.5">
          {[
            { tag: 'v2.4.1', repo: 'vibe-dashboard-web', date: '12 mins ago', status: 'Succeeded', statColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
            { tag: 'v2.4.0', repo: 'vibe-dashboard-web', date: '2 hours ago', status: 'Succeeded', statColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
            { tag: 'v2.3.9', repo: 'vibe-dashboard-web', date: 'Yesterday', status: 'Rollback', statColor: 'bg-rose-500/10 text-rose-400 border-rose-500/20' }
          ].map((item, index) => (
            <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-slate-900/60 border border-white/5 hover:border-white/10 transition">
              <div className="flex items-center gap-3">
                <span className="px-2 py-0.5 text-xs font-mono rounded bg-slate-800 text-indigo-300 border border-white/5">{item.tag}</span>
                <span className="text-sm font-medium text-slate-200">{item.repo}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs text-slate-500">{item.date}</span>
                <span className={\`px-2.5 py-0.5 text-[11px] font-semibold border rounded-full \${item.statColor}\`}>{item.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}`
  },
  'pricing-section': {
    componentName: 'PricingSection',
    code: `import React, { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';

export default function SaaSPriceGrid() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const tiers = [
    {
      name: 'Starter',
      price: billingCycle === 'monthly' ? '$15' : '$12',
      desc: 'Essential features for developer hobbyists.',
      features: ['5 Projects limit', '1 AI agent collaborator', 'Basic local history', 'Community support'],
      cta: 'Start Free Trial',
      popular: false
    },
    {
      name: 'Pro Plus',
      price: billingCycle === 'monthly' ? '$39' : '$30',
      desc: 'Unlimited power for creators and developers.',
      features: ['Unlimited Projects', '6 Collaborative Agents', 'Full Visual Workflows', 'Priority Cloud GPU support', 'Advanced Workspace Settings'],
      cta: 'Unlock Pro Power',
      popular: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      desc: 'Complete compliance and dedicated execution VMs.',
      features: ['SSO & Custom Auth Integration', 'Private Agent Fine-tuning', 'Unlimited history backups', '24/7 dedicated support SLA', 'Dedicated VPC deployment'],
      cta: 'Contact Sales',
      popular: false
    }
  ];

  return (
    <div className="w-full max-w-4xl p-6 rounded-2xl border border-white/10 bg-slate-900/40 backdrop-blur-md text-slate-100 flex flex-col items-center">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          Simple, Predictive Pricing
        </h2>
        <p className="text-sm text-slate-400 mt-2">Zero setup fee. Cancel or modify plans anytime.</p>
        
        {/* Toggle Slider */}
        <div className="flex items-center justify-center gap-3 mt-6">
          <span className={\`text-xs font-semibold \${billingCycle === 'monthly' ? 'text-white' : 'text-slate-500'}\`}>Monthly</span>
          <button
            onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
            className="w-12 h-6 bg-slate-950/80 rounded-full p-1 border border-white/10 relative transition-colors duration-300"
          >
            <div className={\`w-4 h-4 rounded-full bg-indigo-500 absolute top-1 transition-transform duration-300 \${billingCycle === 'yearly' ? 'translate-x-6' : 'translate-x-0'}\`} />
          </button>
          <span className={\`text-xs font-semibold flex items-center gap-1.5 \${billingCycle === 'yearly' ? 'text-emerald-400' : 'text-slate-500'}\`}>
            Yearly <span className="px-1.5 py-0.5 text-[10px] bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30 rounded">Save 20%</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-4">
        {tiers.map((tier, i) => (
          <div
            key={i}
            className={\`p-6 rounded-xl border relative flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] \${
              tier.popular 
                ? 'bg-slate-950/60 border-indigo-500 shadow-lg shadow-indigo-600/10' 
                : 'bg-slate-900/20 border-white/5 hover:border-white/10'
            }\`}
          >
            {tier.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-indigo-500 to-purple-600 text-[10px] font-bold uppercase rounded-full shadow text-white tracking-widest">
                RECOMMENDED
              </span>
            )}

            <div>
              <h3 className="text-lg font-bold text-white mb-1">{tier.name}</h3>
              <p className="text-xs text-slate-400 mb-4">{tier.desc}</p>
              
              <div className="flex items-baseline gap-1 my-4">
                <span className="text-3xl font-extrabold text-white">{tier.price}</span>
                {tier.price !== 'Custom' && <span className="text-xs text-slate-500">/{billingCycle === 'monthly' ? 'mo' : 'mo'}</span>}
              </div>

              <div className="border-t border-white/5 my-4" />

              <ul className="space-y-2.5">
                {tier.features.map((feat, index) => (
                  <li key={index} className="flex items-start gap-2 text-xs text-slate-300">
                    <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              className={\`w-full py-2.5 mt-8 px-4 rounded-lg font-semibold text-xs flex items-center justify-center gap-1.5 transition \${
                tier.popular 
                  ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow shadow-indigo-600/20' 
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/5'
              }\`}
            >
              {tier.cta} <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}`
  },
  'hero-section': {
    componentName: 'HeroSection',
    code: `import React from 'react';
import { ArrowUpRight, Sparkles, Terminal } from 'lucide-react';

export default function ProductHero() {
  return (
    <div className="w-full max-w-4xl p-10 rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-md relative overflow-hidden text-slate-100 flex flex-col items-center text-center">
      {/* Dynamic light circles */}
      <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[350px] h-[350px] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none" />
      
      <div className="relative z-10 inline-flex items-center gap-2 px-3.5 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition cursor-pointer mb-6">
        <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
        <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-200">Announcing Agentic Engine v2.0</span>
        <ArrowUpRight className="w-3 h-3 text-slate-500" />
      </div>

      <h1 className="relative z-10 text-4xl sm:text-5xl font-extrabold tracking-tight max-w-2xl leading-none">
        Build applications in{' '}
        <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          conversational seconds
        </span>
      </h1>

      <p className="relative z-10 text-sm sm:text-base text-slate-400 max-w-lg mt-4 leading-relaxed">
        Integrate advanced natural language coding agents directly into your CI pipeline. Describe tasks, run local previews, and ship with 99.9% testing coverage.
      </p>

      <div className="relative z-10 flex flex-wrap items-center justify-center gap-4 mt-8">
        <button className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-sm transition shadow-lg shadow-indigo-600/30 flex items-center gap-1.5 active:scale-[0.98]">
          Launch Dashboard <ArrowUpRight className="w-4 h-4" />
        </button>
        <button className="px-6 py-3 bg-slate-950/50 hover:bg-slate-950/80 border border-white/10 text-slate-300 font-semibold rounded-xl text-sm transition flex items-center gap-1.5">
          <Terminal className="w-4 h-4 text-slate-400" /> Run in terminal
        </button>
      </div>

      <div className="w-full mt-10 rounded-xl border border-white/5 bg-slate-950/40 p-1">
        <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/5 text-slate-500 font-mono text-[10px]">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
          <span className="ml-2">vibe-init-script.sh</span>
        </div>
        <div className="p-4 text-left font-mono text-xs text-indigo-300 bg-slate-950/80 rounded-b-xl overflow-x-auto whitespace-nowrap">
          <span className="text-slate-500">$</span> npx vibe-agent init my-awesome-app<br />
          <span className="text-emerald-400">✓ Scaffolding completed in 1.2s</span><br />
          <span className="text-slate-500">$</span> npm run vibe-dev<br />
          <span className="text-indigo-400">⚡ Starting coding agents on port 3000... Ready!</span>
        </div>
      </div>
    </div>
  );
}`
  },
  'portfolio-ui': {
    componentName: 'DeveloperPortfolio',
    code: `import React, { useState } from 'react';
import { ExternalLink, Github, Code, Send, User } from 'lucide-react';

export default function CompactPortfolio() {
  const [activeTab, setActiveTab] = useState('projects');
  
  const projects = [
    { title: 'DeFi Swap Exchange', tech: ['Solidity', 'React'], desc: 'Decentralized liquidity swapping with low slippage metrics.' },
    { title: 'Linear Clone App', tech: ['TypeScript', 'Next.js'], desc: 'A real-time workspace card organizer with keyboard controls.' }
  ];

  return (
    <div className="w-full max-w-md p-6 rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-md text-slate-100 shadow-xl">
      <div className="flex items-center gap-4 mb-6">
        <img 
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" 
          alt="Developer Profile"
          className="w-16 h-16 rounded-full object-cover border-2 border-indigo-500 shadow-md shadow-indigo-500/20"
        />
        <div>
          <h2 className="text-lg font-bold text-white">Alex Riviera</h2>
          <p className="text-xs text-indigo-400 font-mono">Full Stack Engineer & Agent Architect</p>
        </div>
      </div>

      <div className="flex border-b border-white/5 mb-5 font-mono text-xs">
        {['projects', 'about', 'contact'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={\`flex-1 pb-2 border-b-2 capitalize transition font-semibold \${
              activeTab === tab ? 'border-indigo-500 text-white' : 'border-transparent text-slate-500 hover:text-slate-300'
            }\`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'projects' && (
        <div className="space-y-4">
          {projects.map((proj, i) => (
            <div key={i} className="p-4 rounded-xl border border-white/5 bg-slate-950/20 hover:border-white/10 transition group">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white group-hover:text-indigo-400 transition">{proj.title}</h3>
                <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-300" />
              </div>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{proj.desc}</p>
              <div className="flex gap-2 mt-3">
                {proj.tech.map((t, idx) => (
                  <span key={idx} className="px-2 py-0.5 text-[10px] font-semibold font-mono rounded bg-slate-800 text-indigo-200 border border-white/5">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'about' && (
        <div className="text-xs leading-relaxed text-slate-300 space-y-3">
          <p>
            Hi! I am Alex. I specialize in crafting ultra-responsive web interfaces, leveraging visual engines, and training agentic developer frameworks.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-950/30 border border-white/5 hover:border-white/10 rounded-lg transition font-mono">
              <Github className="w-3.5 h-3.5 text-slate-400" /> GitHub
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-950/30 border border-white/5 hover:border-white/10 rounded-lg transition font-mono">
              <Code className="w-3.5 h-3.5 text-slate-400" /> CodePen
            </button>
          </div>
        </div>
      )}

      {activeTab === 'contact' && (
        <form onSubmit={(e) => e.preventDefault()} className="space-y-3 font-mono text-xs">
          <div className="space-y-1.5">
            <input
              type="text"
              placeholder="Name"
              className="w-full p-2.5 bg-slate-950/30 border border-white/5 rounded-lg focus:border-indigo-500 outline-none text-white placeholder-slate-600"
            />
          </div>
          <div className="space-y-1.5">
            <textarea
              placeholder="Message..."
              rows={3}
              className="w-full p-2.5 bg-slate-950/30 border border-white/5 rounded-lg focus:border-indigo-500 outline-none text-white placeholder-slate-600 resize-none"
            />
          </div>
          <button className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 transition font-bold rounded-lg flex items-center justify-center gap-1.5 text-white">
            Send Message <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      )}
    </div>
  );
}`
  },
  'blog-ui': {
    componentName: 'BlogGrid',
    code: `import React, { useState } from 'react';
import { Heart, MessageSquare, ArrowRight, User } from 'lucide-react';

export default function ArticleCardGrid() {
  const [likes, setLikes] = useState([12, 45]);
  const [liked, setLiked] = useState([false, false]);

  const posts = [
    {
      category: 'Design Systems',
      title: 'Glassmorphism in Modern SaaS Layouts',
      desc: 'Exploring color blend ratios, backdrop-filters, and border transparency practices in 2026 SaaS portals.',
      time: '6 min read',
      author: 'Julia Cruz',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80'
    },
    {
      category: 'AI Coding',
      title: 'Chaining Autonomous Agents via Prompts',
      desc: 'How task-breakdown agents cooperate with code review checkers to eliminate runtime front-end bugs.',
      time: '10 min read',
      author: 'Marcus Cole',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80'
    }
  ];

  const handleLike = (index: number) => {
    const newLiked = [...liked];
    const newLikes = [...likes];
    if (newLiked[index]) {
      newLikes[index]--;
      newLiked[index] = false;
    } else {
      newLikes[index]++;
      newLiked[index] = true;
    }
    setLikes(newLikes);
    setLiked(newLiked);
  };

  return (
    <div className="w-full max-w-2xl p-6 rounded-2xl border border-white/10 bg-slate-900/40 backdrop-blur-md text-slate-100">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
          Latest Publications
        </h2>
        <button className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition flex items-center gap-1">
          View All Articles <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {posts.map((post, i) => (
          <div key={i} className="flex flex-col justify-between p-5 rounded-xl border border-white/5 bg-slate-950/20 hover:border-white/10 transition duration-300 group">
            <div>
              <span className="text-[10px] font-extrabold uppercase font-mono tracking-widest text-indigo-400">{post.category}</span>
              <h3 className="text-sm font-bold text-white mt-2 group-hover:text-indigo-300 transition line-clamp-1">{post.title}</h3>
              <p className="text-xs text-slate-400 mt-2 line-clamp-3 leading-relaxed">{post.desc}</p>
            </div>

            <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img src={post.avatar} alt="Author" className="w-6 h-6 rounded-full object-cover border border-white/10" />
                <div>
                  <h4 className="text-[11px] font-semibold text-white">{post.author}</h4>
                  <span className="text-[10px] text-slate-500">{post.time}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 text-slate-500 font-mono text-[11px]">
                <button 
                  onClick={() => handleLike(i)} 
                  className={\`flex items-center gap-1 transition \${liked[i] ? 'text-pink-500' : 'hover:text-pink-400'}\`}
                >
                  <Heart className={\`w-3.5 h-3.5 \${liked[i] ? 'fill-current' : ''}\`} /> {likes[i]}
                </button>
                <span className="flex items-center gap-1">
                  <MessageSquare className="w-3.5 h-3.5" /> {3 + i * 2}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={(e) => e.preventDefault()} className="mt-6 p-4 rounded-xl bg-slate-950/40 border border-white/5 flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="text-center sm:text-left">
          <h4 className="text-xs font-bold text-white">Subscribe to our newsletter</h4>
          <p className="text-[10px] text-slate-500">Get notification on major engine releases</p>
        </div>
        <div className="flex w-full sm:w-auto gap-2">
          <input
            type="email"
            placeholder="dev@vibe.co"
            className="flex-grow sm:flex-grow-0 p-2 text-xs bg-slate-900 border border-white/5 rounded-lg outline-none focus:border-indigo-500 text-white placeholder-slate-600"
          />
          <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 transition text-xs font-bold rounded-lg text-white">
            Join
          </button>
        </div>
      </form>
    </div>
  );
}`
  }
};
