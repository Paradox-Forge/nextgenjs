import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronRight, 
  Terminal, 
  BookOpen, 
  Box, 
  Zap, 
  Layers, 
  Copy, 
  Check, 
  ArrowLeft,
  ArrowRight,
  Rocket
} from 'lucide-react';

interface DocsPageProps {
  initialSection?: string;
  isMobileMenuOpen?: boolean;
  onCloseMobileMenu?: () => void;
}

const DocsPage: React.FC<DocsPageProps> = ({ 
  initialSection = 'introduction', 
  isMobileMenuOpen = false,
  onCloseMobileMenu 
}) => {
  const { t } = useTranslation();
  const [activeSection, setActiveSection] = useState(initialSection);
  const [copied, setCopied] = useState(false);

  // Sync state if initialSection changes from outside
  React.useEffect(() => {
    setActiveSection(initialSection);
  }, [initialSection]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sections = [
    { id: 'introduction', title: t('intro_title'), icon: <BookOpen className="w-4 h-4" /> },
    { id: 'installation', title: t('installation'), icon: <Terminal className="w-4 h-4" /> },
    { id: 'reactivity', title: t('reactivity_title'), icon: <Zap className="w-4 h-4" /> },
    { id: 'state', title: t('state_title'), icon: <Layers className="w-4 h-4" /> },
    { id: 'routing', title: t('routing_title'), icon: <Rocket className="w-4 h-4" /> },
    { id: 'ssr', title: t('ssr_title'), icon: <Box className="w-4 h-4" /> },
    { id: 'devtools', title: t('devtools_title'), icon: <Zap className="w-4 h-4" /> },
    { id: 'ui-library', title: t('ui_library_title'), icon: <Layers className="w-4 h-4" /> },
    { id: 'typescript', title: t('typescript_title'), icon: <Layers className="w-4 h-4" /> },
    { id: 'styling', title: t('styling_title'), icon: <Box className="w-4 h-4" /> },
    { id: 'roadmap', title: t('roadmap_title'), icon: <Rocket className="w-4 h-4" /> },
    { id: 'examples', title: t('examples'), icon: <Box className="w-4 h-4" /> },
  ];

  const CodeBlock = ({ code, language = 'javascript' }: { code: string, language?: string }) => {
    // Escape HTML characters to prevent breaking the layout with JSX tags
    const escapeHtml = (unsafe: string) => {
      return unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    };

    // Simple regex based highlighter for fallback
    const highlight = (code: string) => {
      const escaped = escapeHtml(code);
      
      // Use a single pass or careful ordering to prevent matching digits inside injected HTML tags
      // We'll use unique placeholders for numbers to avoid the "400" Tailwind class conflict
      return escaped
        .replace(/\/\/.*$/gm, '<span class="text-emerald-500/50 italic">$&</span>')
        .replace(/(&quot;.*?&quot;|&#039;.*?&#039;|\`.*?\`)/g, '<span class="text-orange-200">$&</span>')
        .replace(/\b(const|let|var|function|export|import|from|return|if|else|for|while|class|new|async|await|type|interface|default)\b/g, '<span class="text-emerald-400">$1</span>')
        .replace(/\b(\$|derive|watch|untrack|state|createRouter|RouterView|render|createApp|css)\b/g, '<span class="text-cyan-400">$1</span>')
        .replace(/\b(true|false|null|undefined)\b/g, '<span class="text-purple-400">$1</span>')
        .replace(/\b(\d+)\b/g, (match, p1, offset, fullString) => {
          // p1 is the captured group (\d+)
          // offset is the position
          // fullString is the entire string being replaced
          
          // If the parameters are shifted (some environments), handle gracefully
          const actualOffset = typeof p1 === 'number' ? p1 : offset;
          const actualString = typeof offset === 'string' ? offset : fullString;

          if (typeof actualString !== 'string') return match;

          // Check if this digit is likely part of an already injected HTML class (e.g., text-emerald-400)
          const context = actualString.substring(Math.max(0, actualOffset - 30), actualOffset);
          if (context.includes('class=') || context.includes('text-') || context.includes('bg-')) {
            return match;
          }
          return `<span class="text-orange-300">${match}</span>`;
        });
    };

    return (
      <div className="relative group my-6">
        <pre className="bg-zinc-900/80 p-6 rounded-xl border border-zinc-800 font-mono text-sm text-zinc-300 overflow-x-auto leading-relaxed shadow-2xl">
          <code dangerouslySetInnerHTML={{ __html: highlight(code) }} />
        </pre>
        <button 
          onClick={() => copyToClipboard(code)}
          className="absolute right-4 top-4 p-2 hover:bg-zinc-800 rounded-md text-zinc-500 hover:text-white transition-all opacity-0 group-hover:opacity-100"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>
    );
  };

  return (
    <div className="pt-16 min-h-screen flex bg-zinc-950">
      {/* Sidebar Overlay for Mobile */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCloseMobileMenu}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`w-64 border-r border-zinc-900 fixed left-0 top-16 bottom-0 overflow-y-auto px-4 py-8 bg-zinc-950 z-50 transition-transform lg:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} lg:block`}>
        <div className="space-y-6">
          <div>
            <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest px-3 mb-4 flex items-center gap-2">
              <ChevronRight className="w-3 h-3 text-emerald-500" />
              Getting Started
            </h4>
            <div className="space-y-1">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => {
                    setActiveSection(section.id);
                    onCloseMobileMenu?.();
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeSection === section.id 
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                  }`}
                >
                  {section.icon}
                  {section.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 lg:ml-64 px-4 sm:px-8 lg:px-12 py-12 max-w-5xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {activeSection === 'introduction' && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-4xl font-bold mb-4 tracking-tight">{t('intro_title')}</h1>
                  <p className="text-zinc-400 text-lg leading-relaxed">{t('intro_desc')}</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800">
                    <h3 className="font-bold text-emerald-400 mb-2">{t('no_vdom')}</h3>
                    <p className="text-sm text-zinc-500">{t('no_vdom_desc')}</p>
                  </div>
                  <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800">
                    <h3 className="font-bold text-emerald-400 mb-2">{t('signals')}</h3>
                    <p className="text-sm text-zinc-500">{t('signals_desc')}</p>
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'installation' && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-4xl font-bold mb-4 tracking-tight">{t('installation')}</h1>
                  <p className="text-zinc-400 text-lg leading-relaxed">{t('inst_desc')}</p>
                </div>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-emerald-400">{t('auto_setup')}</h2>
                  <p className="text-zinc-400">{t('auto_setup_desc')}</p>
                  <CodeBlock code="npx create-nextgenjs my-app" />
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-emerald-400">{t('manual_inst')}</h2>
                  <p className="text-zinc-400">{t('manual_inst_desc')}</p>
                  <CodeBlock code="npm install nextgenjs nextgenjs-compiler vite" />
                </section>
              </div>
            )}

            {activeSection === 'reactivity' && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-4xl font-bold mb-4 tracking-tight">{t('reactivity_title')}</h1>
                  <p className="text-zinc-400 text-lg leading-relaxed">{t('reactivity_desc')}</p>
                </div>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-emerald-400">{t('create_signal')}</h2>
                  <p className="text-zinc-400">{t('create_signal_desc')}</p>
                  <CodeBlock code={`import { $ } from "nextgenjs";\n\nconst count = $(0);\n\n// Get value\nconsole.log(count()); // 0\n\n// Set value\ncount(1);\n\n// Update with callback\ncount(prev => prev + 1);`} />
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-emerald-400">{t('reactive_render')}</h2>
                  <p className="text-zinc-400">{t('reactive_render_desc')}</p>
                  <CodeBlock code={`function Counter() {\n  const count = $(0);\n\n  return (\n    <button click={() => count(c => c + 1)}>\n      Count is: {count()}\n    </button>\n  );\n}`} />
                </section>
              </div>
            )}

            {activeSection === 'styling' && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-4xl font-bold mb-4 tracking-tight">{t('styling_title')}</h1>
                  <p className="text-zinc-400 text-lg leading-relaxed">{t('styling_desc')}</p>
                </div>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-emerald-400">{t('use_css')}</h2>
                  <CodeBlock code={`import { css } from "nextgenjs";\n\nconst buttonStyle = css\`\n  padding: 0.5rem 1rem;\n  background: #6366f1;\n  color: white;\n  border-radius: 4px;\n\`;\n\nfunction MyButton() {\n  return (\n    <button class={buttonStyle}>\n      Styled Button\n    </button>\n  );\n}`} />
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-emerald-400">{t('global_styles')}</h2>
                  <p className="text-zinc-400">{t('global_styles_desc')}</p>
                  <CodeBlock code={`import { globalCss } from "nextgenjs";\n\nglobalCss\`\n  body {\n    margin: 0;\n    font-family: sans-serif;\n  }\n\`;`} />
                </section>
              </div>
            )}

            {activeSection === 'state' && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-4xl font-bold mb-4 tracking-tight">{t('state_title')}</h1>
                  <p className="text-zinc-400 text-lg leading-relaxed">{t('state_desc')}</p>
                </div>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-emerald-400">{t('create_store')}</h2>
                  <p className="text-zinc-400">{t('create_store_desc')}</p>
                  <CodeBlock code={`import { state } from "nextgenjs";\n\nconst store = state({\n  user: {\n    name: "John",\n    settings: { theme: "dark" }\n  },\n  items: []\n});\n\n// Updates are simple assignments\nstore.user.name = "Jane";\nstore.items.push("New Item");`} />
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-emerald-400">{t('reactive_store')}</h2>
                  <CodeBlock code={`function UserProfile() {\n  return (\n    <div>\n      <h1>User: {store.user.name}</h1>\n      <button click={() => store.user.name = "Jane"}>\n        Change Name\n      </button>\n    </div>\n  );\n}`} />
                </section>
              </div>
            )}

            {activeSection === 'routing' && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-4xl font-bold mb-4 tracking-tight">{t('routing_title')}</h1>
                  <p className="text-zinc-400 text-lg leading-relaxed">
                    {t('routing_advanced_desc')}
                  </p>
                </div>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-emerald-400">{t('nested_routes')}</h2>
                  <p className="text-zinc-400">{t('nested_routes_desc')}</p>
                  <CodeBlock code={`const router = createRouter({\n  routes: [\n    {\n      path: "/admin",\n      component: AdminLayout,\n      children: [\n        { path: "/users", component: UserList },\n        { path: "/settings", component: Settings }\n      ]\n    }\n  ]\n});`} />
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-emerald-400">{t('middleware_guards')}</h2>
                  <p className="text-zinc-400">{t('middleware_guards_desc')}</p>
                  <CodeBlock code={`{\n  path: "/dashboard",\n  component: Dashboard,\n  beforeEnter: (to, from, next) => {\n    if (!isLoggedIn()) {\n      next("/login"); // Redirect\n    } else {\n      next(); // Continue\n    }\n  }\n}`} />
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-emerald-400">{t('dynamic_params')}</h2>
                  <CodeBlock code={`// Route: /user/:id\nfunction UserProfile({ params }) {\n  return <h1>User ID: {params.id}</h1>;\n}`} />
                </section>
              </div>
            )}

            {activeSection === 'ssr' && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-4xl font-bold mb-4 tracking-tight">{t('ssr_title')}</h1>
                  <p className="text-zinc-400 text-lg leading-relaxed">
                    {t('ssr_desc')}
                  </p>
                </div>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-emerald-400">{t('ssr_how_it_works')}</h2>
                  <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800">
                    <pre className="text-sm text-zinc-300 whitespace-pre-line leading-relaxed">
                      {t('ssr_how_it_works_desc')}
                    </pre>
                  </div>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-emerald-400">{t('ssr_example_server')}</h2>
                  <p className="text-zinc-400">{t('render_to_string_desc')}</p>
                  <CodeBlock code={`import express from "express";\nimport { renderToString } from "nextgenjs/server";\nimport { App } from "./src/App";\n\nconst server = express();\n\nserver.get("*", async (req, res) => {\n  const appHtml = await renderToString(<App />);\n  \n  res.send(\`\n    <html>\n      <head><title>NextGenJS SSR</title></head>\n      <body>\n        <div id="root">\${appHtml}</div>\n        <script src="/client.js"></script>\n      </body>\n    </html>\n  \`);\n});\n\nserver.listen(3000);`} />
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-emerald-400">{t('ssr_example_client')}</h2>
                  <p className="text-zinc-400">{t('hydration_desc')}</p>
                  <CodeBlock code={`import { hydrate } from "nextgenjs";\nimport { App } from "./App";\n\n// hydrate, mevcut HTML'i tarar ve sinyalleri bağlar\nhydrate(<App />, document.getElementById("root"));`} />
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-emerald-400">{t('ssr_full_example')}</h2>
                  <p className="text-zinc-400">SSR ile reaktif bir sayacı nasıl render ederiz?</p>
                  <CodeBlock code={`// src/App.tsx\nexport function App() {\n  const count = $(0);\n  return (\n    <button click={() => count(c => c + 1)}>\n      Count: {count()}\n    </button>\n  );\n}\n\n// Sunucuda üretilen HTML: <button>Count: 0</button>\n// İstemcide hydrate sonrası: Buton tıklanabilir ve reaktif hale gelir.`} />
                </section>
              </div>
            )}

            {activeSection === 'devtools' && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-4xl font-bold mb-4 tracking-tight">{t('devtools_title')}</h1>
                  <p className="text-zinc-400 text-lg leading-relaxed">
                    {t('devtools_desc')}
                  </p>
                </div>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-emerald-400">{t('state_tracking')}</h2>
                  <p className="text-zinc-400">{t('state_tracking_desc')}</p>
                  <CodeBlock code={`window.addEventListener("nextgen:state:update", (e) => {\n  console.log("State Changed:", e.detail);\n});`} />
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-emerald-400">{t('signal_monitoring')}</h2>
                  <p className="text-zinc-400">{t('signal_monitoring_desc')}</p>
                  <CodeBlock code={`window.addEventListener("nextgen:signal:update", (e) => {\n  console.log("Signal Update:", e.detail.id, e.detail.value);\n});`} />
                </section>
              </div>
            )}

            {activeSection === 'ui-library' && (
               <div className="space-y-8">
                 <div>
                   <h1 className="text-4xl font-bold mb-4 tracking-tight">{t('ui_library_title')}</h1>
                   <p className="text-zinc-400 text-lg leading-relaxed">
                     {t('ui_library_desc')}
                   </p>
                 </div>
 
                 <section className="space-y-6">
                   <h2 className="text-2xl font-bold text-emerald-400">{t('ui_library_features')}</h2>
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                     <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800">
                       <h4 className="font-bold text-zinc-200 mb-2">{t('ui_library_feature1')}</h4>
                     </div>
                     <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800">
                       <h4 className="font-bold text-zinc-200 mb-2">{t('ui_library_feature2')}</h4>
                     </div>
                     <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800">
                       <h4 className="font-bold text-zinc-200 mb-2">{t('ui_library_feature3')}</h4>
                     </div>
                   </div>
                 </section>
 
                 <section className="space-y-4">
                   <h2 className="text-2xl font-bold text-emerald-400">Example Usage</h2>
                   <CodeBlock code={`import { Button, Dialog } from "nextgenjs-ui";\n\nfunction App() {\n  const isOpen = $(false);\n\n  return (\n    <div>\n      <Button click={() => isOpen(true)}>Open Modal</Button>\n      \n      <Dialog open={isOpen()} onClose={() => isOpen(false)}>\n        <h1>Welcome to NextGenUI</h1>\n      </Dialog>\n    </div>\n  );\n}`} />
                 </section>
               </div>
             )}

            {activeSection === 'typescript' && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-4xl font-bold mb-4 tracking-tight">{t('typescript_title')}</h1>
                  <p className="text-zinc-400 text-lg leading-relaxed">
                    {t('typescript_desc')}
                  </p>
                </div>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-emerald-400">{t('typescript_jsx')}</h2>
                  <p className="text-zinc-400">{t('typescript_jsx_desc')}</p>
                  <CodeBlock code={`declare global {\n  namespace JSX {\n    type Element = Renderable;\n    interface IntrinsicElements {\n      [elementName: string]: any;\n    }\n  }\n}`} />
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-emerald-400">{t('typescript_setup')}</h2>
                  <p className="text-zinc-400">{t('typescript_setup_desc')}</p>
                  <CodeBlock code={`{\n  "compilerOptions": {\n    "jsx": "preserve",\n    "jsxImportSource": "nextgenjs",\n    "module": "ESNext",\n    "target": "ESNext"\n  }\n}`} />
                </section>
              </div>
            )}

            {activeSection === 'roadmap' && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-4xl font-bold mb-4 tracking-tight">{t('roadmap_title')}</h1>
                  <p className="text-zinc-400 text-lg leading-relaxed">
                    {t('roadmap_desc')}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-8 rounded-2xl bg-zinc-900/30 border border-zinc-800">
                    <h3 className="text-xl font-bold mb-4 text-emerald-400">{t('roadmap_geajs_title')}</h3>
                    <ul className="space-y-3 text-sm text-zinc-400">
                      <li>• <strong className="text-zinc-200">Zero Concepts:</strong> {t('roadmap_geajs_item1')}</li>
                      <li>• <strong className="text-zinc-200">Built-in UI:</strong> {t('roadmap_geajs_item2')}</li>
                      <li>• <strong className="text-zinc-200">Mobile Primitives:</strong> {t('roadmap_geajs_item3')}</li>
                    </ul>
                  </div>

                  <div className="p-8 rounded-2xl bg-zinc-900/30 border border-zinc-800">
                    <h3 className="text-xl font-bold mb-4 text-orange-400">{t('roadmap_svelte_title')}</h3>
                    <ul className="space-y-3 text-sm text-zinc-400">
                      <li>• <strong className="text-zinc-200">Transition Engine:</strong> {t('roadmap_svelte_item1')}</li>
                      <li>• <strong className="text-zinc-200">Syntax Simplicity:</strong> {t('roadmap_svelte_item2')}</li>
                    </ul>
                  </div>

                  <div className="p-8 rounded-2xl bg-zinc-900/30 border border-zinc-800">
                    <h3 className="text-xl font-bold mb-4 text-blue-400">{t('roadmap_solid_title')}</h3>
                    <ul className="space-y-3 text-sm text-zinc-400">
                      <li>• <strong className="text-zinc-200">Resource Management:</strong> {t('roadmap_solid_item1')}</li>
                      <li>• <strong className="text-zinc-200">Fine-grained Arrays:</strong> {t('roadmap_solid_item2')}</li>
                    </ul>
                  </div>

                  <div className="p-8 rounded-2xl bg-zinc-900/30 border border-zinc-800">
                    <h3 className="text-xl font-bold mb-4 text-emerald-500">{t('roadmap_vue_react_title')}</h3>
                    <ul className="space-y-3 text-sm text-zinc-400">
                      <li>• <strong className="text-zinc-200">Developer Experience (DX):</strong> {t('roadmap_vue_react_item1')}</li>
                      <li>• <strong className="text-zinc-200">Ecosystem:</strong> {t('roadmap_vue_react_item2')}</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'examples' && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-4xl font-bold mb-4 tracking-tight">{t('examples')}</h1>
                  <p className="text-zinc-400 text-lg leading-relaxed">{t('examples_desc')}</p>
                </div>

                <section className="space-y-6">
                  <h2 className="text-2xl font-bold text-emerald-400">{t('todo_example')}</h2>
                  <p className="text-zinc-400">{t('todo_example_desc')}</p>
                  <CodeBlock code={`import { $, render } from "nextgenjs";\n\nfunction TodoApp() {\n  const input = $("");\n  const todos = $(["Learn NextGenJS", "Build something cool"]);\n\n  const addTodo = () => {\n    if (input()) {\n      todos(prev => [...prev, input()]);\n      input("");\n    }\n  };\n\n  return (\n    <div>\n      <input \n        value={input()} \n        input={(e) => input(e.target.value)} \n      />\n      <button click={addTodo}>Add</button>\n      <ul>\n        {todos().map(todo => (\n          <li>{todo}</li>\n        ))}\n      </ul>\n    </div>\n  );\n}\n\nrender(<TodoApp />, document.getElementById("app"));`} />
                </section>
              </div>
            )}

            {/* Common Footer for all sections */}
            <div className="flex items-center justify-between pt-12 mt-12 border-t border-zinc-900">
              <button 
                onClick={() => {
                  const currentIndex = sections.findIndex(s => s.id === activeSection);
                  if (currentIndex > 0) setActiveSection(sections[currentIndex - 1].id);
                }}
                className={`flex items-center gap-2 text-zinc-500 hover:text-white transition-colors ${activeSection === sections[0].id ? 'invisible' : ''}`}
              >
                <ArrowLeft className="w-4 h-4" /> {t('previous')}
              </button>
              <button 
                onClick={() => {
                  const currentIndex = sections.findIndex(s => s.id === activeSection);
                  if (currentIndex < sections.length - 1) setActiveSection(sections[currentIndex + 1].id);
                }}
                className={`flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors ${activeSection === sections[sections.length - 1].id ? 'invisible' : ''}`}
              >
                {t('next')} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Right Sidebar (On this page) */}
      <aside className="w-64 hidden xl:block fixed right-0 top-16 bottom-0 px-6 py-12">
        <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4">{t('on_this_page')}</h4>
        <ul className="space-y-3 text-sm font-medium">
          <li><a href="#" className="text-emerald-400">{t('play_online')}</a></li>
          <li><a href="#" className="text-zinc-500 hover:text-zinc-300 transition-colors">{t('new_project')}</a></li>
          <li><a href="#" className="text-zinc-500 hover:text-zinc-300 transition-colors">{t('prerequisites')}</a></li>
          <li><a href="#" className="text-zinc-500 hover:text-zinc-300 transition-colors">{t('dev_server')}</a></li>
          <li><a href="#" className="text-zinc-500 hover:text-zinc-300 transition-colors">{t('next_steps')}</a></li>
        </ul>
      </aside>
    </div>
  );
};

export default DocsPage;
