<script setup>
import { ref, onMounted } from 'vue'

const posts = ref([])
onMounted(() => {
	loadPosts()
})

async function loadPosts() {
	const res = await fetch('https://jsonplaceholder.typicode.com/posts')
	const data = await res.json()
	posts.value = data
}
</script>

<template>
	<div v-for="post in posts" :key="post.id">
		{{ post.title }}
		{{ post.body }}
	</div>
</template>

<style scoped></style>
