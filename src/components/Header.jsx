import { useKanban } from '../context/KanbanContext'

const FLOATIES = ['🍭','🧁','🌸','💖','🎀','🍬','✨','🩷','🌺','🎊','🍩','💕']

export default function Header({ onAddTask }) {
  const { tasks } = useKanban()
  const done = tasks.filter(t => t.status === 'done').length
  const total = tasks.length
  const pct = total ? Math.round((done / total) * 100) : 0

  return (
    <header className="text-center py-10 px-4 relative overflow-hidden">
      {/* Floating candy decorations */}
      {FLOATIES.map((f, i) => (
        <span
          key={i}
          className="absolute pointer-events-none select-none"
          style={{
            left: `${(i * 8.5) % 95}%`,
            top: `${10 + (i % 4) * 20}%`,
            fontSize: `${14 + (i % 3) * 6}px`,
            opacity: 0.15 + (i % 3) * 0.05,
            transform: `rotate(${(i * 23) % 60 - 30}deg)`,
            animation: `float${i % 3} ${3 + i % 3}s ease-in-out infinite`,
          }}
        >{f}</span>
      ))}

      <div className="relative z-10">
        <div className="inline-block mb-1">
          <span className="text-4xl">🌸</span>
        </div>
        <h1
          className="text-4xl md:text-5xl mb-2 block"
          style={{ fontFamily: 'Pacifico, cursive', color: '#E91E8C', textShadow: '3px 3px 0 #FBCFE8, -1px -1px 0 #FDF2F8' }}
        >
          Kawaii Kanban
        </h1>
        <p className="text-sm font-bold text-pink-400 mb-6">
          🎀 Your adorable task manager — drag, drop & get things done! 🎀
        </p>

        {/* Stats row */}
        <div className="flex justify-center gap-4 mb-6">
          {[
            { label: 'Total', val: total, color: '#E91E8C', bg: '#FFF0F9', border: '#FBCFE8' },
            { label: 'Done', val: done, color: '#059669', bg: '#ECFDF5', border: '#A7F3D0' },
            { label: 'Left', val: total - done, color: '#7C3AED', bg: '#F5F3FF', border: '#DDD6FE' },
          ].map(s => (
            <div key={s.label} className="rounded-2xl px-4 py-2 border-2 text-center" style={{ background: s.bg, borderColor: s.border }}>
              <div className="text-2xl font-black" style={{ color: s.color }}>{s.val}</div>
              <div className="text-[10px] font-black uppercase tracking-widest" style={{ color: s.color }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Progress */}
        {total > 0 && (
          <div className="max-w-sm mx-auto mb-6">
            <div className="flex justify-between text-xs font-black text-pink-500 mb-1.5">
              <span>✨ Progress</span>
              <span>{pct}% complete</span>
            </div>
            <div className="h-3 rounded-full overflow-hidden" style={{ background: '#FCE7F3' }}>
              <div
                className="h-full rounded-full transition-all duration-700 relative"
                style={{ width: `${pct}%`, background: 'linear-gradient(90deg, #E91E8C, #FF6EC7, #F472B6)' }}
              >
                <div className="absolute right-0 top-0 h-full w-3 rounded-full" style={{ background: 'rgba(255,255,255,0.4)' }} />
              </div>
            </div>
          </div>
        )}

        <button
          onClick={onAddTask}
          className="font-black text-sm text-white px-8 py-3 rounded-full transition-all hover:scale-105 hover:-translate-y-0.5"
          style={{
            background: 'linear-gradient(135deg, #E91E8C, #FF6EC7)',
            boxShadow: '0 4px 20px rgba(233,30,140,0.4), 0 1px 0 rgba(255,255,255,0.3) inset',
          }}
        >
          🌸 Add New Task
        </button>
      </div>

      <style>{`
        @keyframes float0 { 0%,100%{transform:translateY(0) rotate(-15deg)} 50%{transform:translateY(-8px) rotate(-10deg)} }
        @keyframes float1 { 0%,100%{transform:translateY(0) rotate(20deg)} 50%{transform:translateY(-6px) rotate(25deg)} }
        @keyframes float2 { 0%,100%{transform:translateY(0) rotate(-5deg)} 50%{transform:translateY(-10px) rotate(0deg)} }
      `}</style>
    </header>
  )
}
