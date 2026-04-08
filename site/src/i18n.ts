import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "welcome": "Welcome to NextGenJS",
      "tagline": "Modern, Fast and Minimal Native Meta-Framework",
      "get_started": "Get Started",
      "documentation": "Documentation",
      "features": "Features",
      "installation": "Installation",
      "usage": "Usage",
      "examples": "Examples",
      "search": "Search documentation...",
      "hero_title": "Build Your Web Apps",
      "hero_subtitle": "In Seconds",
      "hero_description": "A simple, fast and reactive framework with modern JSX support and fine-grained reactivity.",
      "cli_tool": "CLI Tool",
      "cli_description": "Fast Project Setup with npx create-nextgenjs",
      "footer_text": "Built with NextGenJS. All rights reserved.",
      "intro_title": "Introduction",
      "reactivity_title": "Reactivity ($)",
      "styling_title": "Styling (CSS)",
      "state_title": "State Management",
      "routing_title": "Routing",
      "roadmap_title": "Roadmap",
      "no_vdom": "No Virtual DOM",
      "signals": "Built-in Signals",
      "intro_desc": "NextGenJS is a minimal, native meta-framework built for high performance. It uses fine-grained reactivity (signals) and a modern JSX compiler to deliver blazing fast updates without the overhead of a Virtual DOM.",
      "no_vdom_desc": "Updates are surgically precise, targeting only the DOM nodes that changed.",
      "signals_desc": "A simple and powerful reactive primitive ($) that manages state automatically.",
      "inst_desc": "Get started with NextGenJS quickly using our interactive CLI tool or manual setup.",
      "auto_setup": "Automatic Setup (Recommended)",
      "auto_setup_desc": "Run the following command in your terminal to create a new project:",
      "manual_inst": "Manual Installation",
      "manual_inst_desc": "Install the core package and compiler as dev dependencies:",
      "reactivity_desc": "NextGenJS uses signals (represented by the $ function) to manage state. When a signal's value changes, only the parts of the DOM that depend on it are updated.",
      "create_signal": "Creating a Signal",
      "create_signal_desc": "You can create a signal by passing an initial value to the $ function.",
      "reactive_render": "Reactive Rendering",
      "reactive_render_desc": "Signals can be used directly in your JSX. NextGenJS will automatically track the dependency.",
      "styling_desc": "NextGenJS provides a built-in css tag for scoped styling.",
      "use_css": "Using the CSS Tag",
      "global_styles": "Global Styles",
      "global_styles_desc": "Use globalCss for styles that should apply everywhere.",
      "state_desc": "NextGenJS includes a state function for creating deeply reactive global stores using Proxies.",
      "create_store": "Creating a Store",
      "create_store_desc": "Stores created with state() are automatically tracked when accessed in components.",
      "reactive_store": "Reactive Store Usage",
      "routing_desc": "NextGenJS comes with a lightweight router built-in.",
      "def_routes": "Defining Routes",
      "examples_desc": "Here are some common patterns and examples to help you build your next application.",
      "todo_example": "Todo List Example",
      "todo_example_desc": "A simple todo application demonstrating state, loops, and event handling."
    }
  },
  tr: {
    translation: {
      "welcome": "NextGenJS'e Hoş Geldiniz",
      "tagline": "Modern, Hızlı ve Minimal Yerel Meta-Framework",
      "get_started": "Başla",
      "documentation": "Dökümantasyon",
      "features": "Özellikler",
      "installation": "Kurulum",
      "usage": "Kullanım",
      "examples": "Örnekler",
      "search": "Dökümantasyonda ara...",
      "hero_title": "Web Uygulamalarınızı",
      "hero_subtitle": "Saniyeler İçinde Kurun",
      "hero_description": "Modern JSX desteği ve ince taneli reaktiviteye sahip basit, hızlı ve reaktif bir framework.",
      "cli_tool": "CLI Aracı",
      "cli_description": "npx create-nextgenjs ile Hızlı Proje Kurulumu",
      "footer_text": "NextGenJS ile oluşturuldu. Tüm hakları saklıdır.",
      "intro_title": "Giriş",
      "reactivity_title": "Reaktivite ($)",
      "styling_title": "Stil (CSS)",
      "state_title": "Durum Yönetimi",
      "routing_title": "Yönlendirme (Routing)",
      "roadmap_title": "Yol Haritası",
      "no_vdom": "Virtual DOM Yok",
      "signals": "Yerleşik Sinyaller",
      "intro_desc": "NextGenJS, yüksek performans için oluşturulmuş minimal, yerel bir meta-framework'tür. İnce taneli reaktivite (sinyaller) ve modern bir JSX derleyicisi kullanarak Virtual DOM yükü olmadan ışık hızında güncellemeler sunar.",
      "no_vdom_desc": "Güncellemeler cerrahi hassasiyettedir, yalnızca değişen DOM düğümlerini hedefler.",
      "signals_desc": "Durumu otomatik olarak yöneten basit ve güçlü bir reaktif ilkel ($).",
      "inst_desc": "Etkileşimli CLI aracımızı veya manuel kurulumu kullanarak NextGenJS'e hızlıca başlayın.",
      "auto_setup": "Otomatik Kurulum (Önerilen)",
      "auto_setup_desc": "Yeni bir proje oluşturmak için terminalinizde aşağıdaki komutu çalıştırın:",
      "manual_inst": "Manuel Kurulum",
      "manual_inst_desc": "Çekirdek paketi ve derleyiciyi geliştirme bağımlılığı olarak yükleyin:",
      "reactivity_desc": "NextGenJS, durumu yönetmek için sinyalleri ($ fonksiyonu ile temsil edilir) kullanır. Bir sinyalin değeri değiştiğinde, yalnızca ona bağlı olan DOM bölümleri güncellenir.",
      "create_signal": "Sinyal Oluşturma",
      "create_signal_desc": "$ fonksiyonuna başlangıç değeri vererek bir sinyal oluşturabilirsiniz.",
      "reactive_render": "Reaktif Render",
      "reactive_render_desc": "Sinyaller doğrudan JSX'inizde kullanılabilir. NextGenJS bağımlılığı otomatik olarak takip edecektir.",
      "styling_desc": "NextGenJS, kapsamlı (scoped) stil verme için yerleşik bir css etiketi sunar.",
      "use_css": "CSS Etiketini Kullanma",
      "global_styles": "Global Stiller",
      "global_styles_desc": "Her yerde geçerli olması gereken stiller için globalCss kullanın.",
      "state_desc": "NextGenJS, Proxy'leri kullanarak derinlemesine reaktif global depolar oluşturmak için bir state fonksiyonu içerir.",
      "create_store": "Depo Oluşturma",
      "create_store_desc": "state() ile oluşturulan depolar, bileşenlerde erişildiğinde otomatik olarak takip edilir.",
      "reactive_store": "Reaktif Depo Kullanımı",
      "routing_desc": "NextGenJS yerleşik, hafif bir yönlendirici (router) ile birlikte gelir.",
      "def_routes": "Rotaları Tanımlama",
      "examples_desc": "İşte bir sonraki uygulamanızı oluşturmanıza yardımcı olacak bazı yaygın kalıplar ve örnekler.",
      "todo_example": "Todo Listesi Örneği",
      "todo_example_desc": "Durum, döngüler ve olay yönetimini gösteren basit bir todo uygulaması."
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
