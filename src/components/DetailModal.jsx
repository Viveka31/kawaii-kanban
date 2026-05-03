import { useState } from 'react'
import { PRIORITIES, COLUMNS } from '../utils/constants'

export default function DetailModal({ isOpen, task, onUpdate, onClose }) {
  const [editingField, setEditingField] = useState(null)
  const [value, setValue] = useState('')

  if (!isOpen || !task) return null

  const priority = PRIORITIES.find(p => p.value === task.priority) || PRIORITIES[1]
  const column = COLUMNS.find(c => c.id === task.status)

  const startEdit = (field, current) => {
    setEditingField(field)
    setValue(current)
  }

  const commitEdit = (field) => {
    if (value.trim()) onUpdate({ ...task, [field]: value.trim() })
    setEditingField(null)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(88,28,135,0.25)', backdropFilter: 'blur(6px)' }}
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl border-2 border-purple-200 overflow-hidden">
        {/* Header band */}
        <div className="px-6 py-4 flex items-center justify-between" style={{ background: 'linear-gradient(135deg, #E91E8C, #FF6EC7)' }}>
          <div className="flex items-center gap-2">
            <span className="text-2xl">{column?.emoji}</span>
            <span className="text-white font-black text-sm">{column?.label}</span>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white text-xl font-bold">✕</button>
        </div>

        <div className="p-6">
          {/* Title - inline editable */}
          <div className="mb-4">
            {editingField === 'title' ? (
              <input
                autoFocus
                className="w-full text-xl font-black text-pink-950 border-b-2 border-pink-400 outline-none pb-1 bg-transparent"
                value={value}
                onChange={e => setValue(e.target.value)}
                onBlur={() => commitEdit('title')}
                onKeyDown={e => e.key === 'Enter' && commitEdit('title')}
              />
            ) : (
              <h2
                className="text-xl font-black text-pink-950 cursor-pointer hover:text-pink-600 transition-colors border-b-2 border-transparent hover:border-pink-200 pb-1"
                onClick={() => startEdit('title', task.title)}
                title="Click to edit"
              >
                {task.title}
              </h2>
            )}
            <p className="text-[10px] font-bold text-pink-400 mt-0.5">Click title to edit inline</p>
          </div>

          {/* Description - inline editable */}
          <div className="mb-4">
            <label className="block text-xs font-black text-pink-600 uppercase tracking-wide mb-1">Description</label>
            {editingField === 'description' ? (
              <textarea
                autoFocus
                className="w-full text-sm font-semibold text-pink-900 border-2 border-pink-300 rounded-xl p-2 outline-none resize-none"
                rows={3}
                value={value}
                onChange={e => setValue(e.target.value)}
                onBlur={() => commitEdit('description')}
              />
            ) : (
              <p
                className="text-sm font-semibold text-pink-900/80 cursor-pointer hover:bg-pink-50 rounded-xl p-2 -ml-2 transition-colors"
                onClick={() => startEdit('description', task.description || '')}
              >
                {task.description || <span className="italic text-pink-300">Click to add description...</span>}
              </p>
            )}
          </div>

          {/* Meta grid */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-pink-50 rounded-2xl p-3">
              <p className="text-[10px] font-black text-pink-500 uppercase tracking-wide mb-1">Priority</p>
              <span className="text-xs font-black px-2 py-1 rounded-full" style={{ background: priority.bg, color: priority.text }}>
                {priority.label}
              </span>
            </div>
            <div className="bg-purple-50 rounded-2xl p-3">
              <p className="text-[10px] font-black text-purple-500 uppercase tracking-wide mb-1">Created</p>
              <p className="text-xs font-bold text-purple-900">
                {task.createdAt ? new Date(task.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Unknown'}
              </p>
            </div>
          </div>

          {/* Tags */}
          {task.tags && task.tags.length > 0 && (
            <div className="mb-4">
              <label className="block text-xs font-black text-pink-600 uppercase tracking-wide mb-2">Tags</label>
              <div className="flex flex-wrap gap-1.5">
                {task.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-black bg-pink-100 text-pink-700 px-2.5 py-1 rounded-full">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Move to buttons */}
          <div>
            <label className="block text-xs font-black text-pink-600 uppercase tracking-wide mb-2">Move to</label>
            <div className="flex gap-2">
              {COLUMNS.filter(c => c.id !== task.status).map(col => (
                <button
                  key={col.id}
                  onClick={() => { onUpdate({ ...task, status: col.id }); onClose() }}
                  className="flex-1 py-2 rounded-xl text-xs font-black border-2 transition-all hover:scale-105"
                  style={{ borderColor: col.border, color: col.color, background: col.bg }}
                >
                  {col.emoji} {col.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
