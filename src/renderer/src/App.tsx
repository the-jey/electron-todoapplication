import { useState } from "react"

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

function App(): React.JSX.Element {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState('');

  const addTask = () => {
    if (input.trim()) {
      setTodos([...todos, {id: Date.now(), text: input, completed: false}]);
      setInput('');
    }
  }

  return (
    <div className="h-screen bg-slate-900 text-white p-8 overflow-hidden flex flex-col rounded-3xl">
      <header className="mb-8">
        <h1 className="text-3xl font-bold bg-linear-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Focus Board
        </h1>
      </header>

      <div className="flex gap-2 mb-6">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTask()}
          placeholder="What's the next task?"
          className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
        />
        <button
          onClick={addTask}
          className="bg-cyan-600 hover:bg-cyan-500 px-6 py-2 rounded-lg font-bold transition-colors"
        >
          Add
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pr-2">
        {todos.map((todo) => (
          <div key={todo.id} className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 flex items-center justify-between group">
            <span className="text-slate-200 truncate">{todo.text}</span>
            <button 
              onClick={() => setTodos(todos.filter((t) => t.id !== todo.id))}
              className="text-slate-500 border border-slate-500 hover:border-white hover:text-white bg-red-500/50 py-1 px-3 rounded-md hover:bg-red-500 opacity-0 group-hover:opacity-100 transition-all ml-2 cursor-pointer"
              >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
