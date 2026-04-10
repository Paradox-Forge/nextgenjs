# NextGenJS 🚀

Modern, minimalist ve ince taneli (fine-grained) reaktiviteye sahip JSX tabanlı meta-framework. NextGenJS, Virtual DOM (VDOM) kullanmadan, reaktif sinyalleri doğrudan DOM düğümlerine bağlayarak en yüksek performansı hedefler.

---

## 📦 Monorepo Paketleri

Bu depo, NextGenJS ekosistemini oluşturan birkaç ana paketten oluşur:

### 1. [nextgenjs](./packages/nextgenjs) (Core)
Çekirdek kütüphane; reaktivite motoru, JSX runtime ve temel render mantığını içerir.
- **Signals ($)**: Değerleri takip edilebilir hale getirir.
- **State Proxy**: Nesneleri ve dizileri derinlemesine izlenebilir kılar.
- **No VDOM**: Sadece değişen kısımlar güncellenir, tam sayfa veya bileşen yeniden çizimi yoktur.

### 2. [nextgenjs-ui](./packages/nextgenjs-ui) (UI Library)
NextGenJS için özel olarak tasarlanmış, sinyal tabanlı (signal-native) modern bir bileşen kütüphanesi.
- **Bileşenler**: `Button`, `Input`, `Card`, `Box`, `Flex`, `Grid`, `VStack`, `HStack`, `Badge`, `Spinner`.
- **Animasyonlar**: `FadeIn`, `SlideIn`, `BlurIn`, `ScaleIn`.
- **Magic Effects**: `BorderBeam`, `ShinyButton`, `Marquee`.
- **Theming**: CSS değişkenleri tabanlı, sıfır yapılandırmalı tema sistemi.

### 3. [nextgenjs-compiler](./packages/compiler)
JSX sözdizimini NextGenJS'in optimize edilmiş reaktif çağrılarına dönüştüren Babel tabanlı derleyici.

### 4. [create-nextgenjs](./packages/create-nextgenjs) (CLI)
Yeni NextGenJS projelerini saniyeler içinde başlatmanızı sağlayan komut satırı aracı.

---

## 🚀 Hızlı Başlangıç

Yeni bir projeye başlamanın en hızlı yolu CLI aracını kullanmaktır:

```bash
npx create-nextgenjs my-app
cd my-app
npm install
npm run dev
```

---

## 🛠 Temel API Kullanımı

### Reaktivite ve State Yönetimi

```tsx
import { $, derive, state } from "nextgenjs";

// Basit değer (Signal)
const count = $(0);
count(); // Okuma
count(v => v + 1); // Güncelleme

// Türetilmiş değer (Computed)
const double = derive(() => count() * 2);

// Karmaşık State (Proxy)
const appState = state({
  user: { name: "NextGen" },
  todos: []
});

// Doğrudan mutasyon reaktiftir!
appState.todos.push({ text: "Yeni görev" });
```

### NextGenUI ile Modern Arayüzler

NextGenUI bileşenleri, NextGenJS sinyalleriyle tam uyumlu çalışacak şekilde tasarlanmıştır.

```tsx
import { ThemeProvider, Button, VStack, SlideIn, ShinyButton, BorderBeam } from "nextgenjs-ui";

function WelcomeCard() {
  return (
    <ThemeProvider>
      <VStack spacing={6} align="center">
        <SlideIn direction="up">
          <div style="position: relative; padding: 2rem; background: white; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
            <BorderBeam size={100} duration={10} />
            <h1>NextGenUI'ya Hoş Geldiniz</h1>
            
            <ShinyButton variant="gradient" gradient="purple" onClick={() => alert('Başlatıldı!')}>
              Hemen Başla
            </ShinyButton>
          </div>
        </SlideIn>
      </VStack>
    </ThemeProvider>
  );
}
```

---

## 🏗 Mimari Yaklaşım

NextGenJS, "Less is More" felsefesini benimser:
1. **Zero VDOM**: DOM güncellemeleri, reaktif sinyallere doğrudan bağlıdır. Diffing maliyeti yoktur.
2. **Native Events**: `onClick` yerine `click` gibi saf HTML event isimleri kullanılır.
3. **Atomic Styling**: NextGenJS içindeki `css` etiketi, runtime'da stil çakışmalarını önleyen benzersiz sınıflar üretir.
4. **Signal-Driven UI**: UI kütüphanesindeki her bileşen, prop olarak sinyal alabilir ve sadece ilgili prop değiştiğinde DOM'un o küçük kısmını günceller.

---

## 🤝 Katkıda Bulunma

NextGenJS gelişim aşamasındadır. Hata bildirimleri ve özellik talepleri için issue açabilir veya pull request gönderebilirsiniz!

---

## 📄 Lisans

NextGenJS, [MIT](./LICENSE) lisansı altında sunulmaktadır.
