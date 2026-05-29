import { ref, computed, watch, onMounted } from 'vue'

export function useTodos() {
	onMounted(() => {
		const savedTodos = localStorage.getItem('todos')
		if (savedTodos) {
			todos.value = JSON.parse(savedTodos)
		}
	})
	const newTodo = ref('')
	const currentFilter = ref('all')
	const todos = ref([])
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
	function addTodo() {
		if (newTodo.value.trim() === '') {
			return
		}
		todos.value.push({ id: Date.now(), text: newTodo.value, done: false })
		newTodo.value = ''
	}
	function removeTodo(todo) {
		todos.value = todos.value.filter(t => t.id !== todo.id)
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
	// watchEffect(() => {
	// 	localStorage.setItem('todos', JSON.stringify(todos.value))
	// })
	return {
		todos,
		currentFilter,
		addTodo,
		removeTodo,
		newTodo,
		remainingTasks,
		filteredTodos,
	}
}
