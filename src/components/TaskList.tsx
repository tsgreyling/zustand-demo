import type { Task } from '../types'

interface Props {
  tasks:          Task[]
  selectedTaskId: number | null
  isLoading:      boolean
  onToggle:       (id: number) => void
  onSelect:       (id: number) => void
  onDelete:       (id: number) => void
}

// With Zustand, every prop disappears. The component reads
// directly from the store with narrow selectors.
export function TaskList({
  tasks, selectedTaskId, isLoading, onToggle, onSelect, onDelete,
}: Props): JSX.Element {
  if (isLoading) return <p className="status-msg">Loading...</p>
  if (!tasks.length) return <p className="status-msg">No tasks here yet.</p>

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li
          key={task.id}
          className={[
            'task-item',
            task.done                    ? 'done'     : '',
            task.id === selectedTaskId   ? 'selected' : '',
          ].join(' ')}
          onClick={() => onSelect(task.id)}
        >
          <input
            type="checkbox"
            className="task-checkbox"
            checked={task.done}
            onChange={() => onToggle(task.id)}
            onClick={(e) => e.stopPropagation()}
          />
          <span className="task-title">{task.title}</span>
          <button
            className="task-delete"
            onClick={(e) => { e.stopPropagation(); onDelete(task.id) }}
            title="delete"
          >
            ×
          </button>
        </li>
      ))}
    </ul>
  )
}
