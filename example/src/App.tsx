import { $, css } from "nextgenjs";
import { Counter } from "./Counter";
import { TodoList } from "./TodoList";

const containerClass = css`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  gap: 2rem;
  background: #f3f4f6;
  padding: 2rem;
`;

const toggleBtnClass = css`
  padding: 0.5rem 1rem;
  background: #6366f1;
  color: white;
  border: 0;
  border-radius: 6px;
  cursor: pointer;
  margin-bottom: 1rem;
  &:hover { background: #4f46e5; }
`;

function App() {
  const showCounter = $(true);

  return (
    <div class={containerClass}>
      <h1 style={{ fontFamily: 'sans-serif', color: '#1f2937', marginBottom: '2rem' }}>
        NextGenJS Kitchen Sink Example
      </h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <button 
          click={() => showCounter(!showCounter())} 
          class={toggleBtnClass}
        >
          {() => showCounter() ? "Hide Counter" : "Show Counter"}
        </button>
        
        {() => showCounter() ? <Counter /> : null}
      </div>

      <div style={{ width: '100%', maxWidth: '400px' }}>
        <TodoList />
      </div>
    </div>
  );
}

export default App;
