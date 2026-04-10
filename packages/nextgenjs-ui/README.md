# nextgenjs-ui 🎨

NextGenJS için özel olarak tasarlanmış, sinyal tabanlı (signal-native) modern bir bileşen kütüphanesi. Harici hiçbir ağır bağımlılık kullanmadan tamamen native olarak geliştirilmiştir.

## Özellikler

- **Signal-Native**: Tüm bileşenler, prop olarak sinyal alabilir ve reaktif olarak güncellenir.
- **Modern UI**: `Box`, `Flex`, `Grid`, `VStack`, `HStack` gibi güçlü düzen bileşenleri.
- **Animasyonlar**: `FadeIn`, `SlideIn`, `BlurIn`, `ScaleIn` ile pürüzsüz geçişler.
- **Magic Effects**: `BorderBeam`, `ShinyButton`, `Marquee` gibi modern efektler.
- **Theming**: CSS değişkenleri tabanlı, özelleştirilebilir tema sistemi.

## Kurulum

```bash
npm install nextgenjs-ui
```

## Bileşenler ve Kullanım

### Tema Sağlayıcı (ThemeProvider)

Tüm uygulamayı `ThemeProvider` ile sarmalayarak CSS değişkenlerinin ve varsayılan temanın aktif olmasını sağlayın.

```tsx
import { ThemeProvider } from "nextgenjs-ui";

function App() {
  return (
    <ThemeProvider>
      <YourApp />
    </ThemeProvider>
  );
}
```

### Düzen Bileşenleri (Layout)

```tsx
import { Box, Flex, VStack, HStack, Grid } from "nextgenjs-ui";

// VStack: Dikey Yığın
<VStack spacing={4} align="center">
  <Box bg="blue" padding={4} borderRadius="md">Kutu 1</Box>
  <Box bg="red" padding={4}>Kutu 2</Box>
</VStack>

// Flex: Esnek Düzen
<Flex justify="space-between" align="center" gap={2}>
  <span>Sol</span>
  <span>Sağ</span>
</Flex>
```

### Animasyonlar

```tsx
import { FadeIn, SlideIn, BlurIn, ScaleIn } from "nextgenjs-ui";

<FadeIn duration={1}>Görünür Ol</FadeIn>
<SlideIn direction="up" delay={0.5}>Yukarı Kayarak Gel</SlideIn>
<BlurIn blur="20px">Netleşerek Gel</BlurIn>
<ScaleIn initialScale={0.5}>Büyüyerek Gel</ScaleIn>
```

### Magic Effects

```tsx
import { BorderBeam, ShinyButton, Marquee } from "nextgenjs-ui";

// BorderBeam: Dönen ışıklı kenarlık
<Box position="relative" padding={10} borderRadius="lg">
  <BorderBeam size={100} duration={15} />
  İçerik
</Box>

// ShinyButton: Parlayan buton
<ShinyButton variant="gradient" gradient="ocean">
  Tıkla ve Parla
</ShinyButton>

// Marquee: Sonsuz kayan içerik
<Marquee speed={30}>
  <span>Kayan Yazı 1</span>
  <span>Kayan Yazı 2</span>
</Marquee>
```

### Veri Girişi ve Gösterimi

```tsx
import { Input, Card, Badge, Spinner } from "nextgenjs-ui";

<Input label="Adınız" placeholder="Yazın..." variant="outline" />
<Card shadow="lg">Kart İçeriği</Card>
<Badge colorScheme="success">Tamamlandı</Badge>
<Spinner size="lg" color="primary" />
```

## Tema Özelleştirme

`ThemeProvider` üzerinden kendi tema objenizi geçerek renkleri ve boşlukları değiştirebilirsiniz.

```tsx
const customTheme = {
  colors: {
    primary: { 500: '#ff0000' }
  }
};

<ThemeProvider theme={customTheme}>...</ThemeProvider>
```
