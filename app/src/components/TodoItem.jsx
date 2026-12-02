import { useState } from 'react'

export default function TodoItem({ todo, onToggle, onDelete, onRename }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(todo.title)

  function startEditing() {
    setDraft(todo.title)
    setEditing(true)
  }

  async function handleSave(e) {
    e.preventDefault()
    const title = draft.trim()
    if (!title) return
    await onRename(todo, title)
    setEditing(false)
  }

  if (editing) {
    return (
      <li className="px-4 py-3">
        <form onSubmit={handleSave} className="flex items-center gap-2">
          <input
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setEditing(false)
            }}
            aria-label="Todo title"
            className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 focus:border-indigo-500 focus:outline-none"
          />
          <button className="text-sm font-medium text-indigo-600 hover:underline">Save</button>
          <button
            type="button"
            onClick={() => setEditing(false)}
            className="text-sm text-slate-500 hover:underline"
          >
            Cancel
          </button>
        </form>
      </li>
    )
  }

  return (
    <li className="flex items-center gap-3 px-4 py-3">
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo)}
        className="size-5 accent-indigo-600"
      />
      <span className={`flex-1 ${todo.done ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
        {todo.title}
      </span>
      <button
        onClick={startEditing}
        className="text-sm text-slate-400 hover:text-indigo-600"
        aria-label={`Edit ${todo.title}`}
      >
        Edit
      </button>
      <button
        onClick={() => onDelete(todo)}
        className="text-sm text-slate-400 hover:text-red-600"
        aria-label={`Delete ${todo.title}`}
      >
        Delete
      </button>
    </li>
  )
}
