<script setup>
import { ref, computed, watch } from 'vue'
import TodoItem from './components/TodoItem.vue'

let id = 0
const currentFilter = ref('all')

const newTodo = ref('')
const todos = ref([])

const savedTodos = localStorage.getItem('todos')
if (savedTodos) {
}

watch(
	todos,
	newTodos => {
		localStorage.setItem('todos', JSON.stringify(newTodos))
	},
	{
		deep: true,
	},
)

function addTodo() {
	todos.value.push({ id: id++, text: newTodo.value, done: false })
	newTodo.value = ''
}

function removeTodo(todo) {
	todos.value = todos.value.filter(t => t.id !== todo.id)
}

const remainingTasks = computed(() => {
	return todos.value.filter(t => t.done === false).length
})

const filteredTodos = computed(() => {
	if (currentFilter.value === 'all') {
		return todos.value
	} else if (currentFilter.value === 'active') {
		return todos.value.filter(t => !t.done)
	} else {
		return todos.value.filter(t => t.done)
	}
})
</script>

<template>
	<form @submit.prevent="addTodo">
		<input v-model="newTodo" required placeholder="new todo" />
		<button>Добавить задачу</button>
	</form>
	<ul>
		<li v-for="todo in filteredTodos" :key="todo.id">
			<TodoItem @remove="removeTodo(todo)" :todo="todo" />
		</li>
	</ul>
	<p>Количество оставшихся задач:{{ remainingTasks }}</p>
	<button @click="currentFilter = 'all'">all</button>
	<button @click="currentFilter = 'active'">active</button>
	<button @click="currentFilter = 'completed'">completed</button>
</template>

<style scoped></style>
