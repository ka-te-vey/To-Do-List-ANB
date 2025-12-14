export default function Footer({ todos, activeCount, completedCount, clearCompleted }) {
  if (todos.length === 0) return null;

  return (
    <div className="p-6 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 backdrop-blur-sm flex items-center justify-between border-t border-white/10">
      <span className="text-gray-300 font-bold text-lg">
        🎯 {activeCount} {activeCount === 1 ? 'task' : 'tasks'} to complete
      </span>
      {completedCount > 0 && (
        <button
          onClick={clearCompleted}
          className="text-red-400 hover:text-red-300 font-bold bg-red-500/20 hover:bg-red-500/30 px-6 py-2 rounded-xl transition-all transform hover:scale-105"
        >
          🗑️ Clear completed
        </button>
      )}
    </div>
  );
}