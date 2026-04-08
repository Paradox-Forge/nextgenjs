# NextGenJS 🚀

Modern, minimalist ve ince taneli reaktiviteye sahip JSX tabanlı meta-framework.

## Temel Özellikler

- **Fine-grained Reactivity**: Sadece değişen kısımlar güncellenir, VDOM diffing yoktur.
- **JSX Support**: Bildiğiniz JSX sözdizimi ile native DOM performansı.
- **Atomic State**: `$(initial)` ile basit sinyaller.
- **State Proxy**: `state(object)` ile karmaşık nesneleri ve dizileri izlenebilir hale getirin.
- **No-Magic**: Gereksiz soyutlamalar içermez, her şey saf JavaScript ve DOM elementleridir.

## API Kullanımı

### Reaktivite

```tsx
import { $, derive, state } from "nextgenjs";

// Basit değerler (Signals)
const count = $(0);
count(); // Getter
count(5); // Setter
count(v => v + 1); // Updater

// Türetilmiş değerler
const double = derive(() => count() * 2);

// Nesneler ve Diziler (Proxy)
const data = state({
  todos: [],
  user: { name: "NextGen" }
});
// Doğrudan mutasyon reaktiftir!
data.todos.push({ text: "Yeni görev" });
data.user.name = "Güncellendi";
```

### Lifecycle (Yaşam Döngüsü)

NextGenJS'de `watch` fonksiyonu reaktif bağımlılıkları takip eder ve her değişimde çalışır (useEffect gibi).

```tsx
import { watch, cleanup } from "nextgenjs";

function MyComponent() {
  const count = $(0);

  // useEffect gibi çalışır
  watch(() => {
    console.log("Değişen değer:", count());
  });

  // onUnmount gibi çalışır
  cleanup(() => {
    console.log("Bileşen yok edildi");
  });

  return <div click={() => count(v => v + 1)}>{count()}</div>;
}
```

### Event Handling (Olay Yönetimi)

NextGenJS'de eventler saf isimleri ile kullanılır (onClick yerine click).

```tsx
<button click={() => console.log("Tıklandı")}>Tıkla</button>
<input input={(e) => console.log(e.target.value)} />
<form submit={(e) => e.preventDefault()}>...</form>
```

## Örnek Proje

Daha detaylı örnekler için `example/` klasörüne göz atabilirsiniz.
