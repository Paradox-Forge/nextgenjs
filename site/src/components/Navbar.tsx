import React from 'react';
import { useTranslation } from 'react-i18next';
import { Github, Languages, Search, Menu } from 'lucide-react';

interface NavbarProps {
  onDocsClick: () => void;
  onExamplesClick: () => void;
  onHomeClick: () => void;
  onMenuClick?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onDocsClick, onExamplesClick, onHomeClick, onMenuClick }) => {
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'tr' : 'en');
  };

  return (
    <nav className="fixed top-0 w-full border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <button 
            onClick={onHomeClick}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-lg flex items-center justify-center font-bold text-zinc-950">
              N
            </div>
            <span className="font-bold text-xl tracking-tight hidden sm:inline-block">NextGenJS</span>
          </button>
          
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-400">
            <button onClick={onDocsClick} className="hover:text-emerald-400 transition-colors">{t('documentation')}</button>
            <button onClick={onExamplesClick} className="hover:text-emerald-400 transition-colors">{t('examples')}</button>
            <a href="#" className="hover:text-emerald-400 transition-colors">Guide</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">API</a>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-md text-zinc-500 text-sm w-64 cursor-pointer hover:border-zinc-700 transition-colors">
            <Search className="w-4 h-4" />
            <span>{t('search')}</span>
            <span className="ml-auto text-[10px] bg-zinc-800 px-1.5 py-0.5 rounded border border-zinc-700">⌘K</span>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={toggleLanguage}
              className="p-2 hover:bg-zinc-900 rounded-md text-zinc-400 transition-colors"
              title="Switch Language"
            >
              <Languages className="w-5 h-5" />
            </button>
            <a 
              href="https://github.com" 
              className="p-2 hover:bg-zinc-900 rounded-md text-zinc-400 transition-colors"
              target="_blank"
              rel="noreferrer"
            >
              <Github className="w-5 h-5" />
            </a>
            <button 
              onClick={onMenuClick}
              className="md:hidden p-2 hover:bg-zinc-900 rounded-md text-zinc-400 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
