export default function StatCards({ activeCount, completedCount }) {
  return (
    <div className="grid grid-cols-2 gap-4 mt-8">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 text-center">
        <div className="text-3xl font-black text-cyan-400">{activeCount}</div>
        <div className="text-gray-300 font-medium mt-1">Active</div>
      </div>
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 text-center">
        <div className="text-3xl font-black text-green-400">{completedCount}</div>
        <div className="text-gray-300 font-medium mt-1">Completed</div>
      </div>
    </div>
  );
}