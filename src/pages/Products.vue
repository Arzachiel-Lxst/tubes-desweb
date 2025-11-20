<script setup>
import ProductCard from '../components/ProductCard.vue'
const products = [
	{ name: 'Sumatra Mandheling', origin: 'Sumatra', price: 6.5, desc: 'Earthy, chocolatey, full-bodied profile from West Sumatra.', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=60' },
	{ name: 'Java Arabica', origin: 'Java', price: 6.2, desc: 'Smooth body with nutty sweetness and mild acidity.', image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=600&q=60' },
	{ name: 'Bali Kintamani', origin: 'Bali', price: 6.8, desc: 'Citrus brightness balanced with floral aroma and clean finish.', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80' },
	{ name: 'Toraja Kalosi', origin: 'Sulawesi', price: 7.0, desc: 'Complex herbal notes with deep sweetness & low acidity.', image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=600&q=80' },
	{ name: 'Aceh Gayo', origin: 'Aceh', price: 6.9, desc: 'Rich aroma, syrupy body, subtle spiciness.', image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80' },
	{ name: 'Papua Wamena', origin: 'Papua', price: 7.2, desc: 'Floral fragrance & smooth body with clean finish.', image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=80' }
]
</script>

<template>
	<!-- Hero Section -->
	<section class="bg-[#5c3a17] text-white py-12">
		<div class="max-w-7xl mx-auto px-4 md:px-8 text-center">
			<h1 class="text-4xl md:text-5xl font-bold mb-4 animate-fade-in">Our Premium Coffee Collection</h1>
			<p class="text-lg text-coffee-cream/90 animate-fade-in-delay">Explore our carefully curated selection of the finest Indonesian coffee beans.</p>
		</div>
	</section>

	<!-- Products Grid -->
	<section class="bg-[#f5ebdd] py-16">
		<div class="max-w-7xl mx-auto px-4 md:px-8">
			<div class="grid gap-8 md:grid-cols-3">
				<div v-for="(p, idx) in products" :key="p.name" class="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 animate-slide-up" :style="{ animationDelay: `${idx * 0.1}s` }">
					<div class="overflow-hidden h-56">
						<img :src="p.image" :alt="p.name" class="w-full h-56 object-cover transition-transform duration-500 hover:scale-110" />
					</div>
					<div class="p-6">
						<h3 class="text-xl font-semibold text-coffee-dark mb-2">{{ p.name }}</h3>
						<p class="text-sm text-coffee-gold mb-3">Origin: {{ p.origin }}</p>
						<p class="text-sm text-gray-600 mb-4 leading-relaxed">{{ p.desc }}</p>
						<div class="flex justify-between items-center">
							<span class="text-2xl font-bold text-coffee-brown">${{ p.price }}/kg</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- CTA Section -->
	<section class="bg-white py-12">
		<div class="max-w-4xl mx-auto px-4 md:px-8 text-center">
			<h2 class="text-2xl font-bold text-coffee-dark mb-3">Interested in Bulk Orders?</h2>
			<p class="text-gray-600 mb-6 leading-relaxed">We offer competitive pricing on wholesale, long-term supply, and custom roasting. Contact us to discuss partnership opportunities with our export team.</p>
			<router-link to="/contact" class="inline-block bg-[#c6a662] text-[#3d220b] px-8 py-3 rounded-md hover:bg-[#b8954f] transition-colors duration-300 font-semibold btn-hover-lift">Contact Us Today</router-link>
		</div>
	</section>
</template>
