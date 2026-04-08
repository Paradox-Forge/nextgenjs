import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Rocket, Zap, Layers, Box, Terminal, ArrowRight } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  const { t } = useTranslation();

  return (
    <div className="pt-24 pb-32">
      {/* Hero Section */}
      <section className="relative px-4 pt-12 pb-24 text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            NextGenJS v1.2.1 is now live!
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white via-zinc-200 to-zinc-500">
            {t('hero_title')} <br />
            <span className="text-emerald-400">{t('hero_subtitle')}</span>
          </h1>

          <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            {t('hero_description')}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button 
              onClick={onGetStarted}
              className="w-full sm:w-auto px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold rounded-xl transition-all hover:scale-105 flex items-center justify-center gap-2 group shadow-[0_0_20px_rgba(16,185,129,0.3)]"
            >
              {t('get_started')}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <div className="w-full sm:w-auto flex items-center gap-2 px-4 py-3.5 bg-zinc-900/50 border border-zinc-800 rounded-xl font-mono text-sm text-zinc-300">
              <Terminal className="w-4 h-4 text-emerald-500" />
              <span>npx create-nextgenjs my-app</span>
              <button className="ml-2 p-1.5 hover:bg-zinc-800 rounded-md transition-colors" title="Copy">
                <Box className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 py-24 border-t border-zinc-900">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureCard 
            icon={<Zap className="w-6 h-6 text-yellow-400" />}
            title="Fine-grained Reactivity"
            description="Built with native signals for maximum performance. No Virtual DOM overhead, only surgically precise updates."
          />
          <FeatureCard 
            icon={<Rocket className="w-6 h-6 text-cyan-400" />}
            title="Modern JSX Support"
            description="Use the syntax you love. Fully compatible with standard JSX tools and familiar component architecture."
          />
          <FeatureCard 
            icon={<Layers className="w-6 h-6 text-emerald-400" />}
            title="Native Meta-Framework"
            description="Everything you need out of the box. Routing, SSR, state management, and optimized asset loading."
          />
          <FeatureCard 
            icon={<Box className="w-6 h-6 text-purple-400" />}
            title="Type-Safe by Default"
            description="First-class TypeScript support throughout the entire ecosystem. Catch errors before they reach production."
          />
          <FeatureCard 
            icon={<Terminal className="w-6 h-6 text-orange-400" />}
            title="Powerful CLI"
            description="Scaffold projects in seconds with interactive templates. Supports both JavaScript and TypeScript."
          />
          <FeatureCard 
            icon={<ArrowRight className="w-6 h-6 text-pink-400" />}
            title="Lightning Fast"
            description="Built on top of Vite for the fastest development experience and highly optimized production builds."
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 py-12 border-t border-zinc-900 text-center text-zinc-500 text-sm">
        <p>© 2026 NextGenJS. {t('footer_text')}</p>
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="p-8 rounded-2xl bg-zinc-900/30 border border-zinc-800 hover:border-emerald-500/30 hover:bg-zinc-900/50 transition-all group"
  >
    <div className="w-12 h-12 rounded-xl bg-zinc-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3 text-zinc-100">{title}</h3>
    <p className="text-zinc-400 leading-relaxed text-sm">
      {description}
    </p>
  </motion.div>
);

export default LandingPage;
