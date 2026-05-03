import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { PRIORITIES, CARD_DECOS, CARD_CANDY_GRADIENTS } from '../utils/constants'

export default function TaskCard({ task, onEdit, onDelete, onView }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: task.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
    cursor: isDragging ? 'grabbing' : 'grab',
  }

  const priority = PRIORITIES.find(p => p.value === task.priority) || PRIORITIES[1]
  const deco = CARD_DECOS[task.id.charCodeAt(0) % CARD_DECOS.length]
  const candy = CARD_CANDY_GRADIENTS[task.id.charCodeAt(1) % CARD_CANDY_GRADIENTS.length]

  return (
    <div
      ref={setNodeRef}
      style={{ ...style, background: candy.bg, borderColor: candy.border }}
      {...attributes}
      {...listeners}
      className="rounded-2xl p-3.5 mb-2.5 border-2 hover:shadow-lg transition-all duration-200 select-none relative group"
      onMouseEnter={e => e.currentTarget.style.boxShadow = `0 8px 24px ${candy.shadow}`}
      onMouseLeave={e => e.currentTarget.style.boxShadow = ''}
    >
      {/* Candy shine strip */}
      <div className="absolute top-0 left-3 right-3 h-0.5 rounded-full opacity-60" style={{ background: candy.shine }} />

      {/* Deco */}
      <span className="absolute top-2.5 right-3 text-xl opacity-30 group-hover:opacity-60 group-hover:scale-110 transition-all duration-300">{deco}</span>

      {/* Title */}
      <h3
        className="font-black text-sm mb-1 pr-7 cursor-pointer transition-colors leading-tight"
        style={{ color: candy.titleColor }}
        onClick={(e) => { e.stopPropagation(); onView(task) }}
      >
        {task.title}
      </h3>

      {/* Description */}
      {task.description && (
        <p className="text-xs font-semibold leading-relaxed mb-2 line-clamp-2" style={{ color: candy.textColor }}>
          {task.description}
        </p>
      )}

      {/* Tags */}
      {task.tags && task.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-2">
          {task.tags.slice(0, 3).map(tag => (
            <span key={tag} className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: candy.tagBg, color: candy.tagText }}>
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center gap-2 mt-1">
        <span
          className="text-[10px] font-black px-2 py-0.5 rounded-full"
          style={{ background: priority.bg, color: priority.text }}
        >
          {priority.label}
        </span>

        {/* Actions - only show on hover */}
        <div className="ml-auto flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onPointerDown={e => e.stopPropagation()}
            onClick={(e) => { e.stopPropagation(); onView(task) }}
            className="text-xs p-1 rounded-lg hover:bg-purple-50 transition-colors"
            title="View details"
          >
            👁️
          </button>
          <button
            onPointerDown={e => e.stopPropagation()}
            onClick={(e) => { e.stopPropagation(); onEdit(task) }}
            className="text-xs p-1 rounded-lg hover:bg-pink-50 transition-colors"
            title="Edit"
          >
            ✏️
          </button>
          <button
            onPointerDown={e => e.stopPropagation()}
            onClick={(e) => { e.stopPropagation(); onDelete(task.id) }}
            className="text-xs p-1 rounded-lg hover:bg-red-50 transition-colors"
            title="Delete"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  )
}
