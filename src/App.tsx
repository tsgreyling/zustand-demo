import { useState } from 'react'
import type { Task, Filter } from './types'
import { FilterBar } from './components/FilterBar'
import { TaskList }  from './components/TaskList'
import { AddTask }   from './components/AddTask'
import './App.css'

export default function App(): JSX.Element {
  // ── All state lives here — we'll move this to Zustand ──
  const [tasks,          setTasks]        = useState<Task[]>([
    { id: 1, title: 'Design new landing page',        done: true  },
    { id: 2, title: 'Review pull request #42',        done: false },
    { id: 3, title: 'Write unit tests for the store', done: false },
  ])
  const [filter,         setFilter]       = useState<Filter>('all')
  const [selectedTaskId, setSelectedTask] = useState<number | null>(null)
  const [isLoading,      setIsLoading]    = useState(false)

  // ── Async fetch — we'll replace this with a store action ──
  const fetchTasks = () => {
    if (isLoading) return
    setIsLoading(true)
    setTimeout(() => {
      setTasks([
        { id: Date.now() + 1, title: 'API task: Update README docs',     done: false },
        { id: Date.now() + 2, title: 'API task: Fix production bug #99', done: false },
        { id: Date.now() + 3, title: 'API task: Deploy to staging',      done: true  },
      ])
      setFilter('all')
      setSelectedTask(null)
      setIsLoading(false)
    }, 1400)
  }

  // ── Actions — these become store methods with Zustand ──
  const addTask = (title: string) => {
    setTasks((prev) => [
      ...prev,
      { id: Date.now(), title, done: false },
    ])
    setFilter('all')
  }

  const toggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    )
  }

  const deleteTask = (id: number) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  const selectTask = (id: number) => {
    setSelectedTask((prev) => (prev === id ? null : id))
  }

  // ── Computed — we'll do this with get() inside the store ──
  const filtered: Task[] =
    filter === 'active' ? tasks.filter((t) => !t.done) :
    filter === 'done'   ? tasks.filter((t) =>  t.done) :
    tasks

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header-left">
          <h1>Task Manager</h1>
          <span className="badge">{tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}</span>
        </div>
        <button className="btn-fetch" onClick={fetchTasks} disabled={isLoading}>
          {isLoading ? 'fetching…' : '▶ simulate fetchTasks()'}
        </button>
      </header>

      {/* All the props that Zustand will eliminate */}
      <FilterBar filter={filter} setFilter={setFilter} />

      <main>
        <TaskList
          tasks={filtered}
          selectedTaskId={selectedTaskId}
          isLoading={isLoading}
          onToggle={toggleTask}
          onSelect={selectTask}
          onDelete={deleteTask}
        />
      </main>

      <footer className="app-footer">
        <AddTask onAdd={addTask} />
      </footer>
    </div>
  )
}
