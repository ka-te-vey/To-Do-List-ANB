import { Search } from "lucide-react";

export default function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className="relative">
      <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-500" size={22} />
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search your tasks..."
        className="w-full pl-14 pr-12 py-4 bg-white/90 backdrop-blur-sm border-2 border-transparent rounded-2xl focus:outline-none focus:border-blue-400 focus:bg-white text-gray-800 placeholder-gray-500 font-medium shadow-lg transition-all"
      />
      {searchTerm && (
        <button
          onClick={() => setSearchTerm('')}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 bg-gray-200 hover:bg-gray-300 rounded-full w-7 h-7 flex items-center justify-center transition-all"
        >
          ×
        </button>
      )}
    </div>
  );
}