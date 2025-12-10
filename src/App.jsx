import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import Header from "./components/Header";
import StatCards from "./components/StatCards";
import FilterTabs from "./components/FilterTabs";
import SearchBar from "./components/SearchBar";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import Footer from "./components/Footer";

export default function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [processing, setProcessing] = useState(false);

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white font-sans">
      <div className="container mx-auto max-w-4xl p-8">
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
        
        <p className="text-center text-gray-500 mt-8 text-sm">
          Built with ❤️ using React & TailwindCSS
        </p>
      </div>
    </div>
  );
}
