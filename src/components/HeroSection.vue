<template>
	<section class="relative bg-[#3d220b] text-white min-h-[70vh] flex items-center">
		<div class="absolute inset-0 opacity-25 bg-[url('https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center"></div>
		<div class="relative max-w-6xl mx-auto px-4 md:px-8 py-20 w-full">
			<div class="max-w-xl">
				<h1 class="text-4xl md:text-5xl font-bold mb-6 leading-tight animate-fade-in">Aroma Nusantara</h1>
				<p class="text-xl md:text-2xl text-[#c6a662] mb-6 animate-fade-in-delay">Premium Indonesian Coffee Export</p>
				<p class="text-base text-coffee-cream/90 mb-8 leading-relaxed animate-fade-in-delay">Discover the rich flavors of Indonesia's coffee beans. Sourced directly from sustainable farms and delivered to the world.</p>
				<router-link to="/products" class="btn-primary btn-hover-lift animate-fade-in-up text-base px-6 py-3">Explore Now</router-link>
			</div>
		</div>
	</section>
	<section class="bg-[#f5ebdd] py-12">
		<div class="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
			<div v-for="(f, idx) in features" :key="f.title" class="animate-slide-up" :style="{ animationDelay: `${idx * 0.1}s` }">
				<div class="text-coffee-gold text-4xl mb-3 transition-transform hover:scale-110 duration-300">{{ f.icon }}</div>
				<p class="text-sm font-semibold text-coffee-dark mb-1">{{ f.title }}</p>
				<p class="text-xs text-coffee-brown/70 leading-relaxed">{{ f.desc }}</p>
			</div>
		</div>
	</section>
</template>

<script setup>
const features = [
	{ icon: '☕', title: 'Premium Quality', desc: '100% Arabica and Robusta beans from the best Indonesian producers' },
	{ icon: '🏆', title: 'Award Winning', desc: 'International recognition for quality and sustainability' },
	{ icon: '🌍', title: 'Global Export', desc: 'Delivering to over 30 countries worldwide' },
	{ icon: '🤝', title: 'Fair Trade', desc: 'Supporting local farmers with fair pricing' }
]
</script>
