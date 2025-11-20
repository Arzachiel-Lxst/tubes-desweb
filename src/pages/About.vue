

<template>
	<!-- Hero Section -->
	<section class="relative bg-[#3d220b] text-white min-h-[40vh] flex items-center">
		<div class="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center"></div>
		<div class="relative max-w-6xl mx-auto px-4 md:px-8 py-16 text-center">
			<h1 class="text-4xl md:text-5xl font-bold mb-4 animate-fade-in">About Us</h1>
			<p class="text-xl text-[#c6a662] animate-fade-in-delay">Bringing Indonesia's Finest Coffee to the World</p>
		</div>
	</section>

	<!-- Our Story Section -->
	<section class="bg-white py-16">
		<div class="max-w-6xl mx-auto px-4 md:px-8">
			<div class="grid md:grid-cols-2 gap-12 items-center">
				<div class="animate-slide-up">
					<h2 class="text-3xl font-bold text-coffee-dark mb-4">Our Story</h2>
					<p class="mb-4 leading-relaxed text-gray-700">Founded in 2010, Aroma Nusantara has been committed to sharing the incredible heritage of Indonesian coffee with the world. We work directly with smallholder farmers across Sumatra, Java, Sulawesi, and Bali to ensure traceability and exceptional quality from cherry to cup.</p>
					<p class="leading-relaxed text-gray-700">Our mission is to promote sustainable coffee culture while preserving the unique terroirs and indigenous flavors that make Indonesian coffee truly special. We are dedicated to supporting local communities with a win-win partnership built on transparency and fair pricing.</p>
				</div>
				<div class="rounded-xl shadow-lg overflow-hidden animate-slide-up" style="animation-delay: 0.2s">
					<img src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80" alt="Coffee cup" class="w-full h-80 object-cover" />
				</div>
			</div>
		</div>
	</section>

	<!-- Values Section -->
	<section class="bg-[#f5ebdd] py-16">
		<div class="max-w-6xl mx-auto px-4 md:px-8">
			<h2 class="text-3xl font-bold text-center text-coffee-dark mb-3 animate-fade-in">Our Values</h2>
			<p class="text-center text-coffee-brown/70 mb-12 animate-fade-in-delay">The principles that guide everything we do</p>
			<div class="grid gap-8 md:grid-cols-4">
				<div v-for="(v, idx) in values" :key="v.title" class="bg-white rounded-lg p-6 text-center shadow-md hover:shadow-xl transition-all duration-300 animate-slide-up" :style="{ animationDelay: `${idx * 0.1}s` }">
					<div class="text-4xl mb-3">{{ v.icon }}</div>
					<h3 class="font-semibold text-lg text-coffee-dark mb-2">{{ v.title }}</h3>
					<p class="text-sm text-gray-600 leading-relaxed">{{ v.desc }}</p>
				</div>
			</div>
		</div>
	</section>

	<!-- Stats Section -->
	<section class="bg-[#3d220b] text-[#f5ebdd] py-16">
		<div class="max-w-6xl mx-auto px-4 md:px-8 grid md:grid-cols-4 gap-8 text-center">
			<div v-for="(s, idx) in stats" :key="s.label" class="animate-fade-in" :style="{ animationDelay: `${idx * 0.1}s` }">
				<p class="text-4xl font-bold text-coffee-gold mb-2">{{ s.value }}</p>
				<p class="text-sm tracking-wide">{{ s.label }}</p>
			</div>
		</div>
	</section>
</template>

<script>
export default { data(){ return { 
values: [
	{ icon: '👥', title: 'Community', desc: 'Supporting local farming communities and their families' },
	{ icon: '🌱', title: 'Sustainability', desc: 'Environmentally responsible farming and processing methods' },
	{ icon: '🎯', title: 'Quality', desc: 'Rigorous selection and quality control at every stage' },
	{ icon: '📍', title: 'Origin', desc: 'Celebrating the unique terroir of Indonesian regions' }
],
stats: [
	{ value: '15+', label: 'Years Experience' },
	{ value: '30+', label: 'Export Countries' },
	{ value: '500+', label: 'Partner Farmers' },
	{ value: '10K+', label: 'Tons Exported' }
] } } }
</script>
