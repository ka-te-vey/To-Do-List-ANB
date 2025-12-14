import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import { Menu, X } from 'lucide-react';
import Header from "./components/Header";
import StatCards from "./components/StatCards";
import FilterTabs from "./components/FilterTabs";
import SearchBar from "./components/SearchBar";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import Footer from "./components/Footer";
import Sidebar from './components/Sidebar';

export default function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [processing, setProcessing] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeSection, setActiveSection] = useState('tasks');

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (input.trim()) {
      setTodos([
        ...todos,
        { id: uuidv4(), text: input, completed: false, processing: false, timestamp: new Date() },
      ]);
      setInput("");
    }
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const toggleProcessing = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, processing: !todo.processing } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed));
  };

  const activeCount = todos.filter((todo) => !todo.completed && !todo.processing).length;
  const completedCount = todos.filter((todo) => todo.completed).length;
  const processingCount = todos.filter((todo) => todo.processing).length;

  const filteredTodos = todos
    .filter((todo) => {
      if (filter === "active") return !todo.completed && !todo.processing;
      if (filter === "completed") return todo.completed;
      if (filter === "processing") return todo.processing;
      return true;
    })
    .filter((todo) =>
      todo.text.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const getTodayTasks = () => {
    const today = new Date().toDateString();
    return todos.filter(todo => new Date(todo.timestamp).toDateString() === today);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white font-sans flex">
      {/* Sidebar */}
      <Sidebar 
        sidebarOpen={sidebarOpen}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        todos={todos}
        activeCount={activeCount}
        processingCount={processingCount}
        completedCount={completedCount}
        getTodayTasks={getTodayTasks}
      />

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="container mx-auto max-w-4xl p-8">
          {/* Header with Sidebar Toggle Button on Left */}
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-white bg-white/10 hover:bg-white/20 p-3 rounded-xl backdrop-blur-sm transition-all"
            >
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <h1 className="text-2xl font-bold">
              {activeSection === 'today' ? 'Today\'s Tasks' : 
               activeSection === 'analytics' ? 'Analytics' : 
               activeSection === 'all-tasks' ? 'All Tasks' : 'Dashboard'}
            </h1>
          </div>

          {activeSection === 'analytics' ? (
            /* Analytics View */
            <div>
              <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 text-center">
                  <div className="text-5xl font-black text-blue-400 mb-2">{activeCount}</div>
                  <div className="text-gray-300 font-medium">Active Tasks</div>
                </div>
                <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 text-center">
                  <div className="text-5xl font-black text-orange-400 mb-2">{processingCount}</div>
                  <div className="text-gray-300 font-medium">In Progress</div>
                </div>
                <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 text-center">
                  <div className="text-5xl font-black text-green-400 mb-2">{completedCount}</div>
                  <div className="text-gray-300 font-medium">Completed</div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20">
                <h2 className="text-white text-2xl font-bold mb-6">Productivity Overview</h2>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-white mb-2">
                      <span>Completion Rate</span>
                      <span className="font-bold">{todos.length > 0 ? Math.round((completedCount / todos.length) * 100) : 0}%</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-green-500 to-emerald-500 h-3 rounded-full transition-all"
                        style={{width: `${todos.length > 0 ? (completedCount / todos.length) * 100 : 0}%`}}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-white mb-2">
                      <span>Active Progress</span>
                      <span className="font-bold">{todos.length > 0 ? Math.round((activeCount / todos.length) * 100) : 0}%</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-cyan-500 h-3 rounded-full transition-all"
                        style={{width: `${todos.length > 0 ? (activeCount / todos.length) * 100 : 0}%`}}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Tasks View */
            <>
              <Header />
              <StatCards
                activeCount={activeCount}
                completedCount={completedCount}
              />
              
              <div className="mt-8 bg-white/5 backdrop-blur-sm rounded-2xl shadow-lg border border-white/10 overflow-hidden">
                <div className="p-6 border-b border-white/10">
                  <TodoForm input={input} setInput={setInput} addTodo={addTodo} />
                  <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
                </div>
                <FilterTabs
                  filter={filter}
                  setFilter={setFilter}
                  todos={todos}
                  activeCount={activeCount}
                  completedCount={completedCount}
                  processingCount={processingCount}
                />
                <TodoList
                  filteredTodos={filteredTodos}
                  filter={filter}
                  todos={todos}
                  toggleTodo={toggleTodo}
                  deleteTodo={deleteTodo}
                  processing={processing}
                  toggleProcessing={toggleProcessing}
                />
                <Footer
                  todos={todos}
                  activeCount={activeCount}
                  completedCount={completedCount}
                  clearCompleted={clearCompleted}
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}