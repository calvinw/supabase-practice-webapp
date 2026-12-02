import { useEffect, useState } from 'react'
import Header from '../components/Header.jsx'
import TodoItem from '../components/TodoItem.jsx'
import { listTodos, addTodo, updateTodo, deleteTodo } from '../lib/todos.js'
import { useUser } from '../lib/auth.jsx'

export default function TodosPage() {
  const user = useUser()
  const [todos, setTodos] = useState([])
  const [newTitle, setNewTitle] = useState('')
  const [error, setError] = useState('')

  // Load this person's list. It runs again whenever the signed-in person
  // changes, so nobody ever sees the previous person's todos.
  useEffect(() => {
    setTodos([])
    listTodos()
      .then(setTodos)
      .catch(() => setError('Your todos could not be loaded. Please reload the page.'))
  }, [user?.id])

  async function handleAdd(e) {
    e.preventDefault()
    const title = newTitle.trim()
    if (!title) return
    setError('')
    try {
      const todo = await addTodo(title)
      setTodos([...todos, todo])
      setNewTitle('')
    } catch {
      setError('That todo could not be saved. Please try again.')
    }
  }

  async function handleToggle(todo) {
    setError('')
    try {
      await updateTodo(todo.id, { done: !todo.done })
      setTodos(todos.map((t) => (t.id === todo.id ? { ...t, done: !t.done } : t)))
    } catch {
      setError('That change could not be saved. Please try again.')
    }
  }

  async function handleRename(todo, title) {
    setError('')
    try {
      await updateTodo(todo.id, { title })
      setTodos(todos.map((t) => (t.id === todo.id ? { ...t, title } : t)))
    } catch {
      setError('That change could not be saved. Please try again.')
    }
  }

  async function handleDelete(todo) {
    setError('')
    try {
      await deleteTodo(todo.id)
      setTodos(todos.filter((t) => t.id !== todo.id))
    } catch {
      setError('That todo could not be deleted. Please try again.')
    }
  }

  const left = todos.filter((t) => !t.done).length

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8">
      <div className="mx-auto max-w-md">
        <Header />

        <h1 className="mb-6 text-3xl font-bold text-slate-900">My Todos</h1>

        <form onSubmit={handleAdd} className="mb-4 flex gap-2">
          <input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="What needs doing?"
            className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2 focus:border-indigo-500 focus:outline-none"
          />
          <button className="rounded-lg bg-green-600 px-4 py-2 font-medium text-white hover:bg-green-700">
            Add
          </button>
        </form>

        {error && (
          <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
        )}

        {todos.length === 0 ? (
          <p className="rounded-lg bg-white px-4 py-8 text-center text-slate-500">
            Nothing to do yet. Add your first todo above.
          </p>
        ) : (
          <ul className="divide-y divide-slate-100 rounded-lg bg-white shadow-sm">
            {todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={handleToggle}
                onDelete={handleDelete}
                onRename={handleRename}
              />
            ))}
          </ul>
        )}

        {todos.length > 0 && (
          <p className="mt-3 text-sm text-slate-500">
            {left} {left === 1 ? 'thing' : 'things'} left to do
          </p>
        )}
      </div>
    </main>
  )
}
