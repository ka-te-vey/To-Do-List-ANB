export default function FilterTabs({ filter, setFilter, todos, activeCount, completedCount, processingCount }) {
  return (
    <div className="flex bg-white/5 backdrop-blur-sm border-b border-white/10">
      <button
        onClick={() => setFilter('all')}
        className={`flex-1 px-6 py-5 font-bold transition-all relative ${
          filter === 'all'
            ? 'text-white bg-gradient-to-r from-blue-600/40 to-cyan-600/40'
            : 'text-gray-300 hover:text-white hover:bg-white/5'
        }`}
      >
        <span className="relative z-10">All</span>
        <span className="ml-2 text-sm bg-white/20 px-2 py-1 rounded-full">{todos.length}</span>
        {filter === 'all' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 to-cyan-400"></div>}
      </button>
      <button
        onClick={() => setFilter('active')}
        className={`flex-1 px-6 py-5 font-bold transition-all relative ${
          filter === 'active'
            ? 'text-white bg-blue-600/40'
            : 'text-gray-300 hover:text-white hover:bg-white/5'
        }`}
      >
        <span className="relative z-10">Active</span>
        <span className="ml-2 text-sm bg-white/20 px-2 py-1 rounded-full">{activeCount}</span>
        {filter === 'active' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-400"></div>}
      </button>
      <button
        onClick={() => setFilter('processing')}
        className={`flex-1 px-6 py-5 font-bold transition-all relative ${
          filter === 'processing'
            ? 'text-white bg-yellow-600/40'
            : 'text-gray-300 hover:text-white hover:bg-white/5'
        }`}
      >
        <span className="relative z-10">Processing</span>
        <span className="ml-2 text-sm bg-white/20 px-2 py-1 rounded-full">{processingCount}</span>
        {filter === 'processing' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-yellow-400"></div>}
      </button>
      <button
        onClick={() => setFilter('completed')}
        className={`flex-1 px-6 py-5 font-bold transition-all relative ${
          filter === 'completed'
            ? 'text-white bg-gradient-to-r from-green-600/40 to-emerald-600/40'
            : 'text-gray-300 hover:text-white hover:bg-white/5'
        }`}
      >
        <span className="relative z-10">Completed</span>
        <span className="ml-2 text-sm bg-white/20 px-2 py-1 rounded-full">{completedCount}</span>
        {filter === 'completed' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-green-400 to-emerald-400"></div>}
      </button>
    </div>
  );
}