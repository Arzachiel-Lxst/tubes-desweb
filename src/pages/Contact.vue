<script setup>
import ContactForm from '../components/ContactForm.vue'
</script>

<template>
	<section class="max-w-6xl mx-auto px-4 md:px-8 py-16">
		<div class="text-center mb-12">
			<h1 class="section-title animate-fade-in">Get In Touch</h1>
			<p class="muted animate-fade-in-delay">We'd love to hear from you. Let's discuss how we can serve your coffee needs.</p>
		</div>
		<div class="grid md:grid-cols-2 gap-12">
			<div class="space-y-6">
				<div class="card p-6 animate-slide-up hover:shadow-lg transition-shadow duration-300" style="animation-delay: 0.1s">
					<h3 class="font-semibold text-lg mb-4 flex items-center gap-2">
						<span class="text-coffee-gold text-xl">📞</span>
						Contact Information
					</h3>
					<ul class="space-y-4 text-sm">
						<li class="flex items-start gap-3 hover:translate-x-1 transition-transform duration-200">
							<span class="text-coffee-gold mt-0.5">🏢</span>
							<div>
								<div class="font-semibold text-coffee-brown">Head Office</div>
								<div class="text-gray-600">Jakarta, Indonesia</div>
							</div>
						</li>
						<li class="flex items-start gap-3 hover:translate-x-1 transition-transform duration-200">
							<span class="text-coffee-gold mt-0.5">📱</span>
							<div>
								<div class="font-semibold text-coffee-brown">Phone</div>
								<div class="text-gray-600">+62 812 0000 1234</div>
							</div>
						</li>
						<li class="flex items-start gap-3 hover:translate-x-1 transition-transform duration-200">
							<span class="text-coffee-gold mt-0.5">✉️</span>
							<div>
								<div class="font-semibold text-coffee-brown">Email</div>
								<div class="text-gray-600">hello@aromanusantara.com</div>
							</div>
						</li>
					</ul>
				</div>
				<div class="card p-6 animate-slide-up hover:shadow-lg transition-shadow duration-300" style="animation-delay: 0.2s">
					<h3 class="font-semibold text-lg mb-4 flex items-center gap-2">
						<span class="text-coffee-gold text-xl">🕒</span>
						Business Hours
					</h3>
					<ul class="space-y-3 text-sm">
						<li class="flex justify-between items-center py-2 border-b border-coffee-cream/30">
							<span class="font-medium text-coffee-brown">Monday - Friday</span>
							<span class="text-gray-600">08:30 - 17:30</span>
						</li>
						<li class="flex justify-between items-center py-2 border-b border-coffee-cream/30">
							<span class="font-medium text-coffee-brown">Saturday</span>
							<span class="text-gray-600">09:00 - 14:00</span>
						</li>
						<li class="flex justify-between items-center py-2">
							<span class="font-medium text-coffee-brown">Sunday</span>
							<span class="text-red-600">Closed</span>
						</li>
					</ul>
				</div>
			</div>
			<div class="card p-8 bg-gradient-to-br from-[#f5ebdd] to-[#fdf8f3] animate-slide-up" style="animation-delay: 0.3s">
				<h3 class="font-semibold text-lg mb-6 text-coffee-dark">Send us a Message</h3>
				<ContactForm />
			</div>
		</div>
	</section>
</template>
