import { Plus } from "lucide-react";

export default function TodoForm({ input, setInput, addTodo }) {
  return (
    <div className="flex gap-3 mb-6">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyPress={(e) => e.key === 'Enter' && addTodo()}
        placeholder="What's on your mind today?"
        className="flex-1 px-6 py-4 bg-white/90 backdrop-blur-sm border-2 border-transparent rounded-2xl focus:outline-none focus:border-blue-400 focus:bg-white text-gray-800 placeholder-gray-500 text-lg font-medium shadow-lg transition-all"
      />
      <button
        onClick={addTodo}
        className="bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white px-8 py-4 rounded-2xl font-bold transition-all flex items-center gap-3 shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95"
      >
        <Plus size={24} />
        Add
      </button>
    </div>
  );
}