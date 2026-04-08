import { state, watch, cleanup } from "nextgenjs";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export function TodoList() {
  const data = state({
    todos: [] as Todo[],
    input: ""
  });

  // watch() lifecycle (useEffect gibi)
  watch(() => {
    console.log("Todos changed:", data.todos.length);
  });

  // cleanup() lifecycle (onUnmount gibi)
  cleanup(() => {
    console.log("TodoList unmounted");
  });

  const addTodo = () => {
    if (!data.input.trim()) return;
    data.todos.push({
      id: Date.now(),
      text: data.input,
      completed: false
    });
    data.input = "";
  };

  const toggleTodo = (todo: Todo) => {
    todo.completed = !todo.completed;
  };

  return (
    <div style={{ padding: '1rem', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <h3>Todo List (State Proxy)</h3>
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        <input 
          value={() => data.input} 
          oninput={(e: any) => data.input = e.target.value}
          placeholder="New todo..."
          style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ddd' }}
        />
        <button click={addTodo} style={{ padding: '0.5rem 1rem', background: '#3b82f6', color: 'white', border: '0', borderRadius: '4px' }}>
          Add
        </button>
      </div>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {() => data.todos.map(todo => (
          <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.25rem 0' }}>
            <input 
              type="checkbox" 
              checked={() => todo.completed} 
              change={() => toggleTodo(todo)} 
            />
            <span style={() => ({ textDecoration: todo.completed ? 'line-through' : 'none', color: todo.completed ? '#888' : '#000' })}>
              {todo.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
