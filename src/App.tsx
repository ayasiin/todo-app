import { useState, useMemo } from 'react'
import './App.css'
import { Todo, FilterType } from './types/todo'
import { AddTodo } from './components/AddTodo'
import { TodoList } from './components/TodoList'
import { TodoFilter } from './components/TodoFilter'
import { TodoStats } from './components/TodoStats'
import { ListTodo } from 'lucide-react'

function App() {
  const [todos, setTodos] = useState<Todo[]>([
    {
      id: 1,
      text: "Build a component-based Todo app",
      completed: false,
      createdAt: new Date()
    },
    {
      id: 2,
      text: "Use TypeScript for type safety",
      completed: true,
      createdAt: new Date()
    },
    {
      id: 3,
      text: "Style with Tailwind CSS",
      completed: false,
      createdAt: new Date()
    }
  ])
  const [filter, setFilter] = useState<FilterType>('all')

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      text,
      completed: false,
      createdAt: new Date()
    }
    setTodos([newTodo, ...todos])
  }

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.completed)
      case 'completed':
        return todos.filter(todo => todo.completed)
      default:
        return todos
    }
  }, [todos, filter])

  const stats = useMemo(() => ({
    total: todos.length,
    completed: todos.filter(todo => todo.completed).length,
    active: todos.filter(todo => !todo.completed).length
  }), [todos])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-indigo-600 rounded-xl shadow-lg">
              <ListTodo className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-5xl font-bold text-gray-800">
              Todo App
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            Built with React, TypeScript & Tailwind CSS
          </p>
        </div>

        {/* Stats */}
        <TodoStats
          total={stats.total}
          completed={stats.completed}
          active={stats.active}
        />

        {/* Add Todo */}
        <div className="mb-6">
          <AddTodo onAdd={addTodo} />
        </div>

        {/* Filter */}
        <div className="mb-6">
          <TodoFilter
            currentFilter={filter}
            onFilterChange={setFilter}
          />
        </div>

        {/* Todo List */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <TodoList
            todos={filteredTodos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
          />
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>Component-based architecture with separate files</p>
          <p className="mt-1">AddTodo • TodoList • TodoItem • TodoFilter • TodoStats</p>
        </div>
      </div>
    </div>
  )
}

export default App
