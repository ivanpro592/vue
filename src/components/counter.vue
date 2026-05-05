<script setup>
import { ref, computed } from 'vue'
let count = ref(0)

const a = () => {
	count.value++
}
const b = () => {
	count.value--
}
const dis = computed(() => {
	return count.value == 0
})
</script>

<template>
	<div class="btn">
		<p>{{ count }}</p>
		<button class="btn-plus" @click="a">Plus</button>
		<button :disabled="dis" class="btn-minus" @click="b">Minus</button>
	</div>
</template>

<style scoped>
.btn {
	display: flex;
	justify-content: center;
}
</style>
