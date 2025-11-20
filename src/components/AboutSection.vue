<template>
	<section class="max-w-6xl mx-auto px-4 md:px-8 py-20">
		<div class="grid md:grid-cols-2 gap-12 items-center">
			<div>
				<h2 class="section-title">About Us</h2>
				<p class="mb-4 leading-relaxed">Founded in 2010, Aroma Nusantara is committed to sharing the rich heritage of Indonesian coffee with the world. We collaborate directly with smallholder farmers across Sumatra, Java, Sulawesi and Bali to guarantee traceability and quality from cherry to cup.</p>
				<p class="leading-relaxed">Our mission is to provide sustainable and premium Indonesian coffee that respects local communities and elevates global appreciation for ethically sourced beans.</p>
			</div>
			<div class="rounded-lg shadow-soft overflow-hidden">
				<img src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=60" alt="Coffee cup" class="w-full h-80 object-cover" />
			</div>
		</div>
		<div class="mt-16 bg-[#f5ebdd] rounded-xl p-8 grid gap-6 md:grid-cols-4">
			<div v-for="v in values" :key="v.title" class="card p-4 text-center bg-white">
				<div class="text-2xl mb-2">{{ v.icon }}</div>
				<h3 class="font-medium">{{ v.title }}</h3>
				<p class="muted">{{ v.desc }}</p>
			</div>
		</div>
	</section>
</template>

<script setup>
const values = [
	{ icon: '🌱', title: 'Sustainability', desc: 'Environmentally conscious farming & processing methods' },
	{ icon: '🤝', title: 'Community', desc: 'Empowering local farming families' },
	{ icon: '✅', title: 'Quality', desc: 'Flavor & aroma selection at every stage' },
	{ icon: '📍', title: 'Origin', desc: 'Celebrating unique terroir of Indonesian regions' }
]
</script>
