<script setup>
import HeroSection from '../components/HeroSection.vue'
import ProductCard from '../components/ProductCard.vue'
import { computed } from 'vue'
const products = [
	{ name: 'Sumatra Mandheling', origin: 'Sumatra', price: 6.5, desc: 'Earthy, chocolatey, full-bodied profile from West Sumatra.', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80' },
	{ name: 'Java Robusta', origin: 'Java', price: 6.2, desc: 'Smooth body with nutty sweetness and mild acidity.', image: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=600&q=80' },
	{ name: 'Bali Kintamani', origin: 'Bali', price: 6.8, desc: 'Citrus brightness balanced with floral aroma and clean finish.', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80' }
]
const featured = computed(() => products)
</script>

<template>
	<div>
		<HeroSection />
		<section class="bg-white py-16">
			<div class="max-w-7xl mx-auto px-4 md:px-8">
				<h2 class="text-3xl font-bold text-center text-coffee-dark mb-3 animate-fade-in">Our Featured Coffees</h2>
				<p class="text-center text-coffee-brown/70 max-w-2xl mx-auto mb-12 animate-fade-in-delay">Experience the authentic taste of Indonesia with our carefully selected coffee varieties.</p>
				<div class="grid gap-8 md:grid-cols-3">
					<div v-for="(p, idx) in featured" :key="p.name" class="animate-slide-up" :style="{ animationDelay: `${idx * 0.1}s` }">
						<div class="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group">
							<div class="overflow-hidden h-56">
								<img :src="p.image" :alt="p.name" class="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110" />
							</div>
							<div class="p-6 text-center">
								<h3 class="text-xl font-semibold text-coffee-dark mb-1">{{ p.name }}</h3>
								<p class="text-coffee-gold text-sm mb-2">{{ p.origin }}</p>
							</div>
						</div>
					</div>
				</div>
				<div class="text-center mt-12">
					<router-link to="/products" class="inline-block bg-[#5c3a17] text-white px-8 py-3 rounded-md hover:bg-[#3d220b] transition-colors duration-300 font-medium btn-hover-lift">View All Products</router-link>
				</div>
			</div>
		</section>
	</div>
</template>
