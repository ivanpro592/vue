<script setup>
import TodoItem from './components/TodoItem.vue'
import Posts from './components/Posts.vue'
import { useTodos } from './composables/useTodos'
const {
	todos,
	currentFilter,
	addTodo,
	removeTodo,
	newTodo,
	remainingTasks,
	filteredTodos,
} = useTodos()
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
	<Posts />
</template>

<style scoped></style>
