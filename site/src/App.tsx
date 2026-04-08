import { useState } from 'react'
import Navbar from './components/Navbar'
import LandingPage from './components/LandingPage'
import DocsPage from './components/DocsPage'

function App() {
  const [view, setView] = useState<'home' | 'docs'>('home');
  const [initialDocSection, setInitialDocSection] = useState('introduction');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigateToDocs = (section = 'introduction') => {
    setInitialDocSection(section);
    setView('docs');
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      <Navbar 
        onDocsClick={() => navigateToDocs('introduction')} 
        onExamplesClick={() => navigateToDocs('examples')}
        onHomeClick={() => setView('home')} 
        onMenuClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      />
      
      {view === 'home' ? (
        <LandingPage onGetStarted={() => navigateToDocs('installation')} />
      ) : (
        <DocsPage 
          initialSection={initialDocSection} 
          isMobileMenuOpen={isMobileMenuOpen}
          onCloseMobileMenu={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  )
}

export default App
