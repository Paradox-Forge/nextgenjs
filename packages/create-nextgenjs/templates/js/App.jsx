import { $, css } from "nextgenjs";

export default function App() {
  const count = $(0);

  return (
    <div class={css`padding: 2rem; text-align: center; font-family: sans-serif;`}>
      <h1>Hello NextGenJS (JS)!</h1>
      <p>Fine-grained reactivity is here.</p>
      <button 
        click={() => count(c => c + 1)}
        class={css`padding: 0.5rem 1rem; cursor: pointer; background: #6366f1; color: white; border: 0; border-radius: 4px;`}
      >
        Count is: {count()}
      </button>
    </div>
  );
}
