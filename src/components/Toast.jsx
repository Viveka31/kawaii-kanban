export default function Toast({ toasts }) {
  if (!toasts.length) return null
  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2">
      {toasts.map(t => (
        <div
          key={t.id}
          className="px-4 py-2.5 rounded-2xl text-sm font-black text-white shadow-lg"
          style={{
            background: 'linear-gradient(135deg, #E91E8C, #FF6EC7)',
            boxShadow: '0 4px 20px rgba(233,30,140,0.4)',
            animation: 'slideUp 0.3s ease',
          }}
        >
          {t.message}
        </div>
      ))}
      <style>{`@keyframes slideUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }`}</style>
    </div>
  )
}
