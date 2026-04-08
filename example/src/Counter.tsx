import { $, css, watch, cleanup } from "nextgenjs";

const counterClass = css`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 2rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
  font-family: system-ui, sans-serif;
`;

const btnClass = css`
  padding: 0.75rem 1.5rem;
  background: #10b981;
  color: white;
  border: 0;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: background 0.2s;
  &:hover { background: #059669; }
`;

export function Counter() {
  const count = $(0);

  // useEffect gibi davranan watch()
  watch(() => {
    console.log(`Count updated to: ${count()}`);
  });

  // onUnmount gibi davranan cleanup()
  cleanup(() => {
    console.log("Counter component unmounted");
  });

  return (
    <div class={counterClass}>
      <h2 style={{ margin: 0 }}>Counter (Signal-based)</h2>
      <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
        {count()}
      </div>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button click={() => count(v => v - 1)} class={btnClass} style={{ background: '#ef4444' }}>
          Decrement
        </button>
        <button click={() => count(v => v + 1)} class={btnClass}>
          Increment
        </button>
      </div>
    </div>
  );
}
