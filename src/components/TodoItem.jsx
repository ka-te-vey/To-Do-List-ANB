import { Check, Trash2, Play, Pause } from "lucide-react";

export default function TodoItem({ todo, toggleTodo, deleteTodo, toggleProcessing }) {
  return (
    <li className="p-6 hover:bg-white/5 transition-all group backdrop-blur-sm">
      <div className="flex items-center gap-4">
        <button
          onClick={() => toggleTodo(todo.id)}
          className={`flex-shrink-0 w-8 h-8 rounded-xl border-2 flex items-center justify-center transition-all transform hover:scale-110 ${
            todo.completed
              ? 'bg-gradient-to-r from-green-500 to-emerald-500 border-green-400 shadow-lg shadow-green-500/50'
              : 'border-gray-400 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/30'
          }`}
        >
          {todo.completed && <Check size={20} className="text-white" />}
        </button>
        <span
          className={`flex-1 transition-all text-lg ${
            todo.completed
              ? 'text-gray-500 line-through'
              : todo.processing
              ? 'text-yellow-400 font-medium'
              : 'text-white font-medium'
          }`}
        >
          {todo.text} {todo.processing && "(In Progress)"}
        </span>
        <button
          onClick={() => toggleProcessing(todo.id)}
          className={`text-blue-400 hover:text-blue-300 opacity-0 group-hover:opacity-100 transition-all transform hover:scale-110 ${
            todo.processing ? 'bg-yellow-500/20 hover:bg-yellow-500/30' : 'bg-blue-500/20 hover:bg-blue-500/30'
          } p-2 rounded-xl`}
        >
          {todo.processing ? <Pause size={20} /> : <Play size={20} />}
        </button>
        <button
          onClick={() => deleteTodo(todo.id)}
          className="text-red-400 hover:text-red-300 opacity-0 group-hover:opacity-100 transition-all transform hover:scale-110 bg-red-500/20 hover:bg-red-500/30 p-2 rounded-xl"
        >
          <Trash2 size={20} />
        </button>
      </div>
    </li>
  );
}