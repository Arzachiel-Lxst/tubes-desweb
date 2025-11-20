<template>
	<form @submit.prevent="submit" class="space-y-5">
		<div class="grid md:grid-cols-2 gap-4">
			<div>
				<label class="block text-sm font-semibold mb-2 text-coffee-brown">Full Name</label>
				<input v-model="form.name" type="text" required placeholder="John Doe" class="w-full rounded-lg border-2 border-coffee-cream bg-white px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-coffee-gold focus:border-transparent transition-all duration-200" />
			</div>
			<div>
				<label class="block text-sm font-semibold mb-2 text-coffee-brown">Email Address</label>
				<input v-model="form.email" type="email" required placeholder="john@example.com" class="w-full rounded-lg border-2 border-coffee-cream bg-white px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-coffee-gold focus:border-transparent transition-all duration-200" />
			</div>
		</div>
		<div>
			<label class="block text-sm font-semibold mb-2 text-coffee-brown">Message</label>
			<textarea v-model="form.message" rows="5" required placeholder="Tell us about your inquiry..." class="w-full rounded-lg border-2 border-coffee-cream bg-white px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-coffee-gold focus:border-transparent transition-all duration-200 resize-none"></textarea>
		</div>
		<button type="submit" class="btn-primary w-full py-3 text-base font-semibold btn-hover-lift">
			<span v-if="!submitted">📨 Send Message</span>
			<span v-else>✅ Message Sent!</span>
		</button>
		<transition name="fade">
			<div v-if="submitted" class="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm flex items-center gap-2">
				<span>✅</span>
				<span>Thank you! We'll get back to you within 24 hours.</span>
			</div>
		</transition>
	</form>
</template>

<script setup>
import { reactive, ref } from 'vue'
const form = reactive({ name: '', email: '', message: '' })
const submitted = ref(false)
const submit = () => { submitted.value = true }
</script>
