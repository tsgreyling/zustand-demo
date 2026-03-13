import { useRef } from 'react'

interface Props {
  onAdd: (title: string) => void
}

// With Zustand, onAdd becomes: const addTask = useTaskStore(s => s.addTask)
// The Props interface disappears entirely.
export function AddTask({ onAdd }: Props): JSX.Element {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleSubmit = () => {
    const title = inputRef.current?.value.trim()
    if (!title) return
    onAdd(title)
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <div className="add-task">
      <input
        ref={inputRef}
        type="text"
        className="add-task-input"
        placeholder="Add a task…"
        maxLength={60}
        onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
      />
      <button className="add-task-btn" onClick={handleSubmit}>+</button>
    </div>
  )
}
