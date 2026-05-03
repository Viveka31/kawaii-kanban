import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import TaskCard from './TaskCard'

const COL_STYLES = {
  todo: {
    headerBg: 'linear-gradient(135deg, #FFE4F0, #FFF0F9)',
    countBg: 'linear-gradient(135deg, #E91E8C, #FF6EC7)',
    emptyColor: '#F9A8D4',
    columnBg: 'rgba(255,240,249,0.6)',
    columnBorder: '#FBCFE8',
    columnOver: 'rgba(252,231,243,0.95)',
  },
  inprogress: {
    headerBg: 'linear-gradient(135deg, #EDE9FE, #F5F3FF)',
    countBg: 'linear-gradient(135deg, #7C3AED, #A78BFA)',
    emptyColor: '#C4B5FD',
    columnBg: 'rgba(245,243,255,0.6)',
    columnBorder: '#DDD6FE',
    columnOver: 'rgba(237,233,254,0.95)',
  },
  done: {
    headerBg: 'linear-gradient(135deg, #DCFCE7, #ECFDF5)',
    countBg: 'linear-gradient(135deg, #059669, #34D399)',
    emptyColor: '#86EFAC',
    columnBg: 'rgba(240,253,244,0.6)',
    columnBorder: '#BBF7D0',
    columnOver: 'rgba(220,252,231,0.95)',
  },
}

export default function Column({ column, tasks, onEdit, onDelete, onView }) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id })
  const s = COL_STYLES[column.id]

  return (
    <div
      className="flex flex-col rounded-3xl overflow-hidden min-h-[520px] transition-all duration-300"
      style={{
        background: isOver ? s.columnOver : s.columnBg,
        border: `2px solid ${isOver ? column.color : s.columnBorder}`,
        boxShadow: isOver
          ? `0 12px 40px ${column.color}30`
          : '0 4px 24px rgba(233,30,140,0.07)',
        backdropFilter: 'blur(8px)',
        transform: isOver ? 'scale(1.01)' : 'scale(1)',
      }}
    >
      {/* Column Header */}
      <div className="px-4 pt-4 pb-3" style={{ background: s.headerBg }}>
        <div className="flex items-center gap-2.5">
          <span className="text-2xl drop-shadow-sm">{column.emoji}</span>
          <h2 className="font-black text-base tracking-tight" style={{ color: column.color }}>
            {column.label}
          </h2>
          <span
            className="ml-auto text-xs font-black px-3 py-1 rounded-full text-white shadow-sm"
            style={{ background: s.countBg }}
          >
            {tasks.length}
          </span>
        </div>
        {/* Candy divider */}
        <div className="mt-3 h-0.5 rounded-full opacity-40" style={{ background: s.countBg }} />
      </div>

      {/* Cards area */}
      <div ref={setNodeRef} className="flex-1 p-3">
        <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.map(task => (
            <TaskCard key={task.id} task={task} onEdit={onEdit} onDelete={onDelete} onView={onView} />
          ))}
        </SortableContext>

        {tasks.length === 0 && (
          <div className="flex flex-col items-center justify-center h-36 text-center">
            <span className="text-5xl mb-2 opacity-25" style={{ filter: 'grayscale(0.3)' }}>🍭</span>
            <p className="text-xs font-bold" style={{ color: s.emptyColor }}>Drop something sweet here!</p>
          </div>
        )}
      </div>
    </div>
  )
}
