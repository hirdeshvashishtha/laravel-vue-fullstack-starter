import { defineStore } from 'pinia'
import { ref } from 'vue'

async function request(path = '', options = {}) {
  const response = await fetch('/api/tasks' + path, {
    ...options,
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
  })
  if (!response.ok) {
    const body = await response.json().catch(() => ({}))
    throw new Error(body.message || 'Request failed (' + response.status + ')')
  }
  return response.status === 204 ? null : response.json()
}

export const useTasksStore = defineStore('tasks', () => {
  const tasks = ref([])
  const busy = ref(false)
  const error = ref('')

  async function run(action) {
    if (busy.value) return false
    busy.value = true
    error.value = ''
    try {
      await action()
      return true
    } catch (e) {
      error.value = e.message
      return false
    } finally {
      busy.value = false
    }
  }

  const load = () => run(async () => { tasks.value = await request() })
  const add = title => run(async () => {
    const task = await request('', { method: 'POST', body: JSON.stringify({ title }) })
    tasks.value.unshift(task)
  })
  const toggle = task => run(async () => {
    const updated = await request('/' + task.id, {
      method: 'PATCH', body: JSON.stringify({ completed: !task.completed }),
    })
    tasks.value = tasks.value.map(t => t.id === task.id ? updated : t)
  })
  const remove = task => run(async () => {
    await request('/' + task.id, { method: 'DELETE' })
    tasks.value = tasks.value.filter(t => t.id !== task.id)
  })
  return { tasks, busy, error, load, add, toggle, remove }
})
