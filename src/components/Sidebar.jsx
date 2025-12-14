import React from 'react';
import { Sparkles, Home, ListTodo, Calendar, BarChart3, ChevronDown, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export default function Sidebar({ 
  sidebarOpen, 
  activeSection, 
  setActiveSection, 
  todos, 
  activeCount, 
  processingCount, 
  completedCount,
  getTodayTasks 
}) {
  const [expandedGroups, setExpandedGroups] = useState({
    active: true,
    processing: true,
    completed: false
  });

  const toggleGroup = (group) => {
    setExpandedGroups(prev => ({
      ...prev,
      [group]: !prev[group]
    }));
  };

  const activeTasks = todos.filter(todo => !todo.completed && !todo.processing);
  const processingTasks = todos.filter(todo => todo.processing);
  const completedTasks = todos.filter(todo => todo.completed);

  return (
    <div className={`${sidebarOpen ? 'w-72' : 'w-0'} transition-all duration-300 bg-white/10 backdrop-blur-xl border-r border-white/20 overflow-hidden flex flex-col h-screen`}>
      <div className="p-6 flex-shrink-0">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-gray-700 rounded-xl flex items-center justify-center flex-shrink-0">
            <Sparkles className="text-white" size={24} />
          </div>
          <h2 className="text-white font-black text-2xl">TaskFlow</h2>
        </div>

        {/* Navigation */}
        <nav className="space-y-2 mb-8">
          <button
            onClick={() => setActiveSection('tasks')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeSection === 'tasks'
                ? 'bg-gray-700 text-white shadow-lg'
                : 'text-gray-300 hover:bg-white/5 hover:text-white'
            }`}
          >
            <Home size={20} />
            <span className="font-medium">Dashboard</span>
          </button>
          
          <button
            onClick={() => setActiveSection('all-tasks')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeSection === 'all-tasks'
                ? 'bg-gray-700 text-white shadow-lg'
                : 'text-gray-300 hover:bg-white/5 hover:text-white'
            }`}
          >
            <ListTodo size={20} />
            <span className="font-medium">All Tasks</span>
            <span className="ml-auto bg-white/20 px-2 py-1 rounded-full text-xs">{todos.length}</span>
          </button>
          
          <button
            onClick={() => setActiveSection('today')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeSection === 'today'
                ? 'bg-gray-700 text-white shadow-lg'
                : 'text-gray-300 hover:bg-white/5 hover:text-white'
            }`}
          >
            <Calendar size={20} />
            <span className="font-medium">Today</span>
            <span className="ml-auto bg-white/20 px-2 py-1 rounded-full text-xs">{getTodayTasks().length}</span>
          </button>
          
          <button
            onClick={() => setActiveSection('analytics')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeSection === 'analytics'
                ? 'bg-gray-700 text-white shadow-lg'
                : 'text-gray-300 hover:bg-white/5 hover:text-white'
            }`}
          >
            <BarChart3 size={20} />
            <span className="font-medium">Analytics</span>
          </button>
        </nav>
      </div>

      {/* Scrollable Task Groups */}
      <div className="flex-1 overflow-y-auto px-6 pb-6">
        <h3 className="text-white font-bold mb-3 text-sm uppercase tracking-wide">Task Groups</h3>
        
        {/* Active Tasks Group */}
        <div className="mb-4">
          <button
            onClick={() => toggleGroup('active')}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/5 transition-all text-blue-400 font-medium"
          >
            <div className="flex items-center gap-2">
              {expandedGroups.active ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              <span>Active</span>
            </div>
            <span className="bg-blue-500/20 px-2 py-1 rounded-full text-xs">{activeCount}</span>
          </button>
          {expandedGroups.active && activeTasks.length > 0 && (
            <div className="mt-2 space-y-1 pl-6">
              {activeTasks.slice(0, 5).map(todo => (
                <div key={todo.id} className="text-gray-300 text-sm py-1 px-2 hover:bg-white/5 rounded truncate">
                  {todo.text}
                </div>
              ))}
              {activeTasks.length > 5 && (
                <div className="text-gray-500 text-xs py-1 px-2">
                  +{activeTasks.length - 5} more
                </div>
              )}
            </div>
          )}
        </div>

        {/* Processing Tasks Group */}
        <div className="mb-4">
          <button
            onClick={() => toggleGroup('processing')}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/5 transition-all text-orange-400 font-medium"
          >
            <div className="flex items-center gap-2">
              {expandedGroups.processing ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              <span>Processing</span>
            </div>
            <span className="bg-orange-500/20 px-2 py-1 rounded-full text-xs">{processingCount}</span>
          </button>
          {expandedGroups.processing && processingTasks.length > 0 && (
            <div className="mt-2 space-y-1 pl-6">
              {processingTasks.slice(0, 5).map(todo => (
                <div key={todo.id} className="text-gray-300 text-sm py-1 px-2 hover:bg-white/5 rounded truncate">
                  {todo.text}
                </div>
              ))}
              {processingTasks.length > 5 && (
                <div className="text-gray-500 text-xs py-1 px-2">
                  +{processingTasks.length - 5} more
                </div>
              )}
            </div>
          )}
        </div>

        {/* Completed Tasks Group */}
        <div className="mb-4">
          <button
            onClick={() => toggleGroup('completed')}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/5 transition-all text-green-400 font-medium"
          >
            <div className="flex items-center gap-2">
              {expandedGroups.completed ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              <span>Completed</span>
            </div>
            <span className="bg-green-500/20 px-2 py-1 rounded-full text-xs">{completedCount}</span>
          </button>
          {expandedGroups.completed && completedTasks.length > 0 && (
            <div className="mt-2 space-y-1 pl-6">
              {completedTasks.slice(0, 5).map(todo => (
                <div key={todo.id} className="text-gray-500 text-sm py-1 px-2 hover:bg-white/5 rounded truncate line-through">
                  {todo.text}
                </div>
              ))}
              {completedTasks.length > 5 && (
                <div className="text-gray-500 text-xs py-1 px-2">
                  +{completedTasks.length - 5} more
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}