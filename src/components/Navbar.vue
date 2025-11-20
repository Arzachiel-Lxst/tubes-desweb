<script setup>
import { ref } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
const open = ref(false)
const route = useRoute()
const links = [
	{ to: '/', label: 'Home' },
	{ to: '/about', label: 'About' },
	{ to: '/products', label: 'Products' },
	{ to: '/testimonials', label: 'Testimonials' },
	{ to: '/contact', label: 'Contact' }
]
</script>

<template>
	<header class="bg-[#3d220b] text-[#f5ebdd] sticky top-0 z-40 shadow-lg border-b-2 border-[#c6a662]">
		<nav class="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
			<RouterLink to="/" class="font-bold text-xl flex items-center gap-2 text-[#f5ebdd] hover:text-[#c6a662] transition-colors">
				☕ Aroma Nusantara
			</RouterLink>
			<button @click="open=!open" class="md:hidden text-coffee-gold focus:outline-none text-2xl" aria-label="Menu">☰</button>
			<ul :class="['md:flex md:gap-1 md:static absolute left-0 right-0 top-full bg-[#3d220b] md:bg-transparent px-4 md:px-0 space-y-2 md:space-y-0 py-4 md:py-0', open?'block':'hidden md:flex']">
				<li v-for="l in links" :key="l.to">
					<RouterLink :to="l.to" class="block px-4 py-2 rounded-md transition-all duration-200" :class="route.path===l.to?'bg-[#c6a662] text-[#3d220b] font-semibold':'hover:bg-[#5c3a17] hover:text-[#c6a662]'">{{ l.label }}</RouterLink>
				</li>
			</ul>
		</nav>
	</header>
</template>
