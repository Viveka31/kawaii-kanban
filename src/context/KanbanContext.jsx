import { createContext, useContext, useReducer, useEffect } from 'react'

const KanbanContext = createContext(null)
const STORAGE_KEY = 'kawaii_kanban_v2'

function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36)
}

const initialTasks = [
  // ── DONE ──
  { id: uid(), title: 'Watch Barbie (2023)', description: 'Margot Robbie is iconic. Full pink aesthetic inspo — 10/10 would rewatch! 💖', status: 'done', priority: 'high', tags: ['movies', 'fav'], createdAt: new Date().toISOString() },
  { id: uid(), title: 'Rewatch Mean Girls', description: 'On Wednesdays we watch pink movies 🩷 Classic forever.', status: 'done', priority: 'high', tags: ['movies', 'comedy'], createdAt: new Date().toISOString() },
  { id: uid(), title: 'Finish Bridgerton S3', description: 'Penelope and Colin finally!! The pastel sets are everything 🌸', status: 'done', priority: 'high', tags: ['series', 'romance'], createdAt: new Date().toISOString() },

  // ── IN PROGRESS ──
  { id: uid(), title: 'Re-watch Amélie (2001)', description: 'For whimsical UI vibes — pastel colors, playful interactions ✨', status: 'inprogress', priority: 'med', tags: ['movies', 'review'], createdAt: new Date().toISOString() },
  { id: uid(), title: 'Emily in Paris S4', description: 'The fashion! The drama! The Paris streets! Cannot stop watching 🗼', status: 'inprogress', priority: 'high', tags: ['series', 'fashion'], createdAt: new Date().toISOString() },

  // ── TO DO ──
  { id: uid(), title: 'Add Crazy Rich Asians to watchlist', description: 'Stunning cinematography + fashion = total design inspo overload 👗', status: 'todo', priority: 'low', tags: ['movies', 'watchlist'], createdAt: new Date().toISOString() },
  { id: uid(), title: 'The Grand Budapest Hotel', description: 'Wes Anderson color palette — perfect symmetry and pastel perfection 🎨', status: 'todo', priority: 'low', tags: ['movies', 'review'], createdAt: new Date().toISOString() },
  { id: uid(), title: 'Watch La La Land again', description: 'That ending gets me every time. The colors, the jazz, the heartbreak 🎷', status: 'todo', priority: 'med', tags: ['movies', 'musical'], createdAt: new Date().toISOString() },
  { id: uid(), title: 'Start Gilmore Girls rewatch', description: 'Fall cozy vibes incoming. Stars Hollow forever 🍂☕', status: 'todo', priority: 'med', tags: ['series', 'cozy'], createdAt: new Date().toISOString() },
  { id: uid(), title: 'Watch Legally Blonde', description: 'Elle Woods is the blueprint. Pink, smart, unstoppable 💅', status: 'todo', priority: 'low', tags: ['movies', 'fav'], createdAt: new Date().toISOString() },
  { id: uid(), title: 'Catch up on The Bear S3', description: 'Stressful but so good?? Every episode is a masterpiece 🍽️', status: 'todo', priority: 'high', tags: ['series', 'drama'], createdAt: new Date().toISOString() },
]

function loadFromStorage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : initialTasks
  } catch {
    return initialTasks
  }
}

function kanbanReducer(state, action) {
  switch (action.type) {
    case 'ADD_TASK':
      return [...state, { ...action.payload, id: uid(), createdAt: new Date().toISOString() }]
    case 'UPDATE_TASK':
      return state.map(t => t.id === action.payload.id ? { ...t, ...action.payload } : t)
    case 'DELETE_TASK':
      return state.filter(t => t.id !== action.id)
    case 'MOVE_TASK':
      return state.map(t => t.id === action.id ? { ...t, status: action.status } : t)
    default:
      return state
  }
}

export function KanbanProvider({ children }) {
  const [tasks, dispatch] = useReducer(kanbanReducer, null, loadFromStorage)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const addTask = (data) => dispatch({ type: 'ADD_TASK', payload: data })
  const updateTask = (data) => dispatch({ type: 'UPDATE_TASK', payload: data })
  const deleteTask = (id) => dispatch({ type: 'DELETE_TASK', id })
  const moveTask = (id, status) => dispatch({ type: 'MOVE_TASK', id, status })
  const getTasksByStatus = (status) => tasks.filter(t => t.status === status)

  return (
    <KanbanContext.Provider value={{ tasks, addTask, updateTask, deleteTask, moveTask, getTasksByStatus }}>
      {children}
    </KanbanContext.Provider>
  )
}

export function useKanban() {
  const ctx = useContext(KanbanContext)
  if (!ctx) throw new Error('useKanban must be inside KanbanProvider')
  return ctx
}
