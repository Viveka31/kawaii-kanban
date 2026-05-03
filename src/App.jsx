import { useState } from 'react'
import {
  DndContext,
  DragOverlay,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import { arrayMove } from '@dnd-kit/sortable'

import { KanbanProvider, useKanban } from './context/KanbanContext'
import { useModal } from './hooks/useModal'
import { useToast } from './hooks/useToast'
import { COLUMNS } from './utils/constants'

import Header from './components/Header'
import Column from './components/Column'
import TaskCard from './components/TaskCard'
import TaskModal from './components/TaskModal'
import DetailModal from './components/DetailModal'
import Toast from './components/Toast'

function Board() {
  const { tasks, addTask, updateTask, deleteTask, moveTask, getTasksByStatus } = useKanban()
  const addModal = useModal()
  const detailModal = useModal()
  const { toasts, addToast } = useToast()
  const [activeTask, setActiveTask] = useState(null)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  )

  const handleDragStart = ({ active }) => {
    setActiveTask(tasks.find(t => t.id === active.id) || null)
  }

  const handleDragEnd = ({ active, over }) => {
    setActiveTask(null)
    if (!over) return

    const activeTask = tasks.find(t => t.id === active.id)
    if (!activeTask) return

    // Dropped on a column droppable
    const targetColumn = COLUMNS.find(c => c.id === over.id)
    if (targetColumn && activeTask.status !== targetColumn.id) {
      moveTask(activeTask.id, targetColumn.id)
      addToast(`Moved to ${targetColumn.label} ${targetColumn.emoji}`)
    }

    // Dropped on another card
    const overTask = tasks.find(t => t.id === over.id)
    if (overTask && overTask.id !== activeTask.id) {
      if (activeTask.status !== overTask.status) {
        moveTask(activeTask.id, overTask.status)
        addToast(`Moved to ${COLUMNS.find(c => c.id === overTask.status)?.label}!`)
      }
    }
  }

  const handleSaveTask = (data) => {
    if (data.id) {
      updateTask(data)
      addToast('Task updated! ✨')
    } else {
      addTask(data)
      addToast('New task added! 🌸')
    }
  }

  const handleDelete = (id) => {
    deleteTask(id)
    addToast('Task deleted 🗑️')
  }

  return (
    <>
      <Header onAddTask={addModal.open} />

      <main className="px-4 pb-10 max-w-6xl mx-auto">
        <DndContext sensors={sensors} collisionDetection={closestCorners} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {COLUMNS.map(col => (
              <Column
                key={col.id}
                column={col}
                tasks={getTasksByStatus(col.id)}
                onEdit={addModal.open}
                onDelete={handleDelete}
                onView={detailModal.open}
              />
            ))}
          </div>

          <DragOverlay>
            {activeTask && (
              <div style={{ transform: 'rotate(3deg)', opacity: 0.95 }}>
                <TaskCard
                  task={activeTask}
                  onEdit={() => {}}
                  onDelete={() => {}}
                  onView={() => {}}
                />
              </div>
            )}
          </DragOverlay>
        </DndContext>
      </main>

      <TaskModal
        isOpen={addModal.isOpen}
        task={addModal.data}
        onSave={handleSaveTask}
        onClose={addModal.close}
      />

      <DetailModal
        isOpen={detailModal.isOpen}
        task={detailModal.data}
        onUpdate={(updated) => { updateTask(updated); addToast('Saved! ✨') }}
        onClose={detailModal.close}
      />

      <Toast toasts={toasts} />
    </>
  )
}

export default function App() {
  return (
    <KanbanProvider>
      <Board />
    </KanbanProvider>
  )
}
