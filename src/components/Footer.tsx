import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Zap, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const navigate = useNavigate();

  const handleNavClick = (sectionId: string) => {
    navigate(`/#${sectionId}`);
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <footer className="bg-slate-100 dark:bg-[#080d1a] border-t border-slate-200 dark:border-white/5 relative overflow-hidden z-10">
      {/* Glow highlight */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-36 bg-vibeAccent/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Col */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 group cursor-pointer text-slate-800 dark:text-slate-100">
              <div className="p-1.5 rounded-lg bg-gradient-to-tr from-vibeAccent to-vibePurple text-white">
                <Zap className="w-5 h-5 fill-current" />
              </div>
              <span className="font-extrabold tracking-tight text-lg text-slate-800 dark:text-white">
                Vibe Coding
              </span>
            </Link>
            <p className="text-xs text-slate-500 leading-relaxed max-w-xs">
              Experience the future of Vibe Coding where multiple autonomous agents cooperate to build, design, review, and ship frontend applications instantly.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3 pt-2">
              {[
                { 
                  name: 'GitHub', 
                  href: 'https://github.com', 
                  svg: (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                    </svg>
                  ) 
                },
                { 
                  name: 'Twitter', 
                  href: 'https://x.com', 
                  svg: (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  )
                },
                { 
                  name: 'LinkedIn', 
                  href: 'https://linkedin.com', 
                  svg: (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                  )
                }
              ].map((social, idx) => (
                <motion.a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  title={social.name}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition duration-200"
                >
                  {social.svg}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Product links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-4">Workspace</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => navigate('/workspace')} className="text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 transition">
                  AI Playground
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('workflow')} className="text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 transition">
                  Visualizer
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('agents')} className="text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 transition">
                  Agent Roster
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('prompts')} className="text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 transition">
                  Prompt Library
                </button>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-4">Platform</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => handleNavClick('features')} className="text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 transition">
                  Core Features
                </button>
              </li>
              <li>
                <span className="text-slate-500 flex items-center gap-1">
                  API Docs <span className="px-1.5 py-0.2 bg-slate-200 dark:bg-white/5 text-[9px] rounded font-bold">Beta</span>
                </span>
              </li>
              <li>
                <span className="text-slate-500 flex items-center gap-1">
                  Agent Registry <ExternalLink className="w-2.5 h-2.5" />
                </span>
              </li>
              <li>
                <span className="text-slate-500">Changelog</span>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-4">Company</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => handleNavClick('about')} className="text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 transition">
                  About Us
                </button>
              </li>
              <li>
                <span className="text-slate-500">Security Specs</span>
              </li>
              <li>
                <span className="text-slate-500">Privacy Policy</span>
              </li>
              <li>
                <span className="text-slate-500">Terms of Service</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Vibe Coding Playground. Built for futuristic developers.</p>
          <div className="flex gap-4">
            <span className="hover:text-slate-300 cursor-pointer">Status: Operational</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer">v1.2.0-beta</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
