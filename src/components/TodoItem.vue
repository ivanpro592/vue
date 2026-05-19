<script setup>
const props = defineProps(['todo'])
const emit = defineEmits(['remove'])
</script>

<template>
	<input type="checkbox" v-model="props.todo.done" />
	<span :class="{ done: props.todo.done }">{{ props.todo.text }}</span>
	<button @click="emit('remove')">X</button>
</template>

<style>
.done {
	text-decoration: line-through;
}
</style>
