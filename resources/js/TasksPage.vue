<script setup>
import { ref, onMounted } from 'vue'
import { useTasksStore } from './stores/tasks'

const store = useTasksStore()
const title = ref('')
onMounted(() => store.load())
async function submit() {
  const value = title.value.trim()
  if (value && await store.add(value)) title.value = ''
}
</script>

<template>
  <section>
    <h1>Tasks</h1>
    <p>A small full-stack workspace powered by Laravel and Vue.</p>
    <form @submit.prevent="submit">
      <label for="title">New task</label>
      <div class="row">
        <input id="title" v-model="title" maxlength="200" required placeholder="What needs doing?">
        <button :disabled="store.busy || !title.trim()">Add</button>
      </div>
    </form>
    <p v-if="store.error" role="alert">{{ store.error }} <button @click="store.load()">Reload</button></p>
    <p v-if="!store.tasks.length && !store.busy">No tasks yet.</p>
    <ul>
      <li v-for="task in store.tasks" :key="task.id" class="row">
        <label class="task">
          <input type="checkbox" :checked="task.completed" :disabled="store.busy" @change="store.toggle(task)">
          <span :class="{ done: task.completed }">{{ task.title }}</span>
        </label>
        <button type="button" :disabled="store.busy" @click="store.remove(task)">Delete</button>
      </li>
    </ul>
  </section>
</template>
