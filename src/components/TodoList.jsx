import { Circle } from "lucide-react";
import TodoItem from "./TodoItem";  

export default function TodoList({ filteredTodos, filter, todos, toggleTodo, toggleProcessing, deleteTodo }) {
  return (
    <div className="max-h-[500px] overflow-y-auto">
            {filteredTodos.length === 0 ? (
              <div className="text-center py-20 text-gray-400">
                <Circle size={64} className="mx-auto mb-6 opacity-30" />
                <p className="text-2xl font-bold mb-2">
                  {filter === 'completed' && todos.length > 0
                    ? '🎉 No completed tasks yet'
                    : filter === 'active' && todos.length > 0
                    ? '✨ No active tasks'
                    : filter === 'processing' && todos.length > 0
                    ? '⚡ No tasks in processing'
                    : '🚀 Ready to conquer the day?'}
                </p>
                <p className="text-gray-500">Add your first task to get started!</p>
              </div>
            ) : (
              <ul className="divide-y divide-white/10">
                {filteredTodos.map(todo => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    toggleTodo={toggleTodo}
                    deleteTodo={deleteTodo}
                    toggleProcessing={toggleProcessing}
                  />
                ))}
              </ul>
            )}
          </div>
  )
}
 