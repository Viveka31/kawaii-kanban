import { useState, useEffect } from 'react'
import { PRIORITIES, PRESET_TAGS } from '../utils/constants'

export default function TaskModal({ isOpen, task, onSave, onClose }) {
  const [form, setForm] = useState({ title: '', description: '', status: 'todo', priority: 'med', tags: [] })
  const [tagInput, setTagInput] = useState('')
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (task) {
      setForm({ title: task.title || '', description: task.description || '', status: task.status || 'todo', priority: task.priority || 'med', tags: task.tags || [] })
    } else {
      setForm({ title: '', description: '', status: 'todo', priority: 'med', tags: [] })
    }
    setErrors({})
  }, [task, isOpen])

  if (!isOpen) return null

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const toggleTag = (tag) => {
    set('tags', form.tags.includes(tag) ? form.tags.filter(t => t !== tag) : [...form.tags, tag])
  }

  const addCustomTag = () => {
    const t = tagInput.trim().toLowerCase().replace(/\s+/g, '-')
    if (t && !form.tags.includes(t)) set('tags', [...form.tags, t])
    setTagInput('')
  }

  const validate = () => {
    const e = {}
    if (!form.title.trim()) e.title = 'Title is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSave = () => {
    if (!validate()) return
    onSave(task ? { ...task, ...form } : form)
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(157,23,77,0.25)', backdropFilter: 'blur(6px)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl border-2 border-pink-200 relative">
        {/* Decorations */}
        <span className="absolute top-4 right-12 text-2xl opacity-20">💖</span>
        <span className="absolute top-10 right-6 text-lg opacity-15">🌸</span>

        <h2 className="pacifico text-2xl text-center mb-5" style={{ fontFamily: 'Pacifico, cursive', color: '#E91E8C' }}>
          {task ? 'Edit Task 💅' : 'New Task 🌸'}
        </h2>

        {/* Title */}
        <div className="mb-3">
          <label className="block text-xs font-black text-pink-700 mb-1 uppercase tracking-wide">Task Title *</label>
          <input
            className="w-full border-2 rounded-xl px-3 py-2 text-sm font-semibold text-pink-950 outline-none transition-colors"
            style={{ borderColor: errors.title ? '#EF4444' : '#F9A8D4', background: '#FDF2F8' }}
            onFocus={e => e.target.style.borderColor = '#E91E8C'}
            onBlur={e => e.target.style.borderColor = errors.title ? '#EF4444' : '#F9A8D4'}
            placeholder="What needs to be done?"
            value={form.title}
            onChange={e => set('title', e.target.value)}
          />
          {errors.title && <p className="text-red-500 text-xs mt-1 font-bold">{errors.title}</p>}
        </div>

        {/* Description */}
        <div className="mb-3">
          <label className="block text-xs font-black text-pink-700 mb-1 uppercase tracking-wide">Description</label>
          <textarea
            className="w-full border-2 border-pink-200 rounded-xl px-3 py-2 text-sm font-semibold text-pink-950 outline-none resize-none transition-colors"
            style={{ background: '#FDF2F8' }}
            onFocus={e => e.target.style.borderColor = '#E91E8C'}
            onBlur={e => e.target.style.borderColor = '#F9A8D4'}
            placeholder="Add more details..."
            rows={3}
            value={form.description}
            onChange={e => set('description', e.target.value)}
          />
        </div>

        {/* Status & Priority */}
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div>
            <label className="block text-xs font-black text-pink-700 mb-1 uppercase tracking-wide">Status</label>
            <select
              className="w-full border-2 border-pink-200 rounded-xl px-3 py-2 text-sm font-bold text-pink-950 outline-none"
              style={{ background: '#FDF2F8' }}
              value={form.status}
              onChange={e => set('status', e.target.value)}
            >
              <option value="todo">📋 To Do</option>
              <option value="inprogress">🔥 In Progress</option>
              <option value="done">✅ Done</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-black text-pink-700 mb-1 uppercase tracking-wide">Priority</label>
            <select
              className="w-full border-2 border-pink-200 rounded-xl px-3 py-2 text-sm font-bold text-pink-950 outline-none"
              style={{ background: '#FDF2F8' }}
              value={form.priority}
              onChange={e => set('priority', e.target.value)}
            >
              {PRIORITIES.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
            </select>
          </div>
        </div>

        {/* Tags */}
        <div className="mb-5">
          <label className="block text-xs font-black text-pink-700 mb-1 uppercase tracking-wide">Tags</label>
          <div className="flex flex-wrap gap-1.5 mb-2">
            {PRESET_TAGS.map(tag => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className="text-[10px] font-black px-2 py-0.5 rounded-full border-2 transition-all"
                style={{
                  background: form.tags.includes(tag) ? '#E91E8C' : '#FDF2F8',
                  color: form.tags.includes(tag) ? 'white' : '#9D174D',
                  borderColor: form.tags.includes(tag) ? '#E91E8C' : '#F9A8D4',
                }}
              >
                #{tag}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              className="flex-1 border-2 border-pink-200 rounded-xl px-3 py-1.5 text-xs font-semibold outline-none"
              style={{ background: '#FDF2F8' }}
              placeholder="Custom tag..."
              value={tagInput}
              onChange={e => setTagInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && addCustomTag()}
            />
            <button
              onClick={addCustomTag}
              className="text-xs font-black px-3 py-1.5 rounded-xl text-white"
              style={{ background: '#E91E8C' }}
            >
              Add
            </button>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl text-sm font-black border-2 border-pink-200 text-pink-700 hover:bg-pink-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-2.5 rounded-xl text-sm font-black text-white transition-transform hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #E91E8C, #FF6EC7)', boxShadow: '0 4px 15px rgba(233,30,140,0.35)' }}
          >
            {task ? 'Update ✨' : 'Create 🌸'}
          </button>
        </div>
      </div>
    </div>
  )
}
