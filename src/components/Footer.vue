<template>
	<footer class="bg-[#3d220b] text-[#f5ebdd] mt-auto">
		<div class="max-w-7xl mx-auto px-4 md:px-8 py-12 grid gap-10 md:grid-cols-3">
			<div>
				<div class="flex items-center gap-2 mb-4">
					<span class="text-2xl">☕</span>
					<h3 class="font-bold text-lg">Aroma Nusantara</h3>
				</div>
				<p class="text-sm leading-relaxed text-coffee-cream/80">Premium Indonesian coffee exporter, bringing the world's finest specialty coffee, sourced from the archipelago to your cup.</p>
			</div>
			<div>
				<h3 class="font-semibold mb-4 text-[#c6a662]">Contact Us</h3>
				<ul class="space-y-2 text-sm text-coffee-cream/80">
					<li class="flex items-center gap-2">📍 Jakarta, Indonesia</li>
					<li class="flex items-center gap-2">📞 +62 812 0000 1234</li>
					<li class="flex items-center gap-2">✉️ aromanusantara@gmail.com</li>
				</ul>
			</div>
			<div>
				<h3 class="font-semibold mb-4 text-[#c6a662]">Quick Links</h3>
				<ul class="space-y-2 text-sm">
					<li><router-link to="/" class="hover:text-coffee-gold transition-colors">Home</router-link></li>
					<li><router-link to="/about" class="hover:text-coffee-gold transition-colors">About Us</router-link></li>
					<li><router-link to="/products" class="hover:text-coffee-gold transition-colors">Products</router-link></li>
					<li><router-link to="/testimonials" class="hover:text-coffee-gold transition-colors">Testimonials</router-link></li>
					<li><router-link to="/contact" class="hover:text-coffee-gold transition-colors">Contact</router-link></li>
				</ul>
			</div>
		</div>
		<div class="text-center border-t border-coffee-brown/40 py-5 text-sm text-coffee-cream/60">© 2025 Aroma Nusantara. All Rights Reserved.</div>
	</footer>
</template>
