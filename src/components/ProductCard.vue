<script setup>
defineProps({ product: { type: Object, required: true } })
</script>

<template>
	<div class="card flex flex-col group">
		<div class="overflow-hidden h-40">
			<img :src="product.image" :alt="product.name" class="h-40 object-cover w-full transition-transform duration-500 group-hover:scale-110" />
		</div>
		<div class="p-4 flex-1 flex flex-col">
			<h3 class="font-medium mb-1 transition-colors group-hover:text-coffee-gold">{{ product.name }}</h3>
			<p class="muted text-xs mb-3">📍 {{ product.origin }}</p>
			<p class="text-sm flex-1">{{ product.desc }}</p>
			<div class="mt-4 flex items-center justify-between">
				<span class="font-semibold text-coffee-brown text-lg">${{ product.price }}</span>
				<button class="btn-primary text-xs btn-hover-lift">Details</button>
			</div>
		</div>
	</div>
</template>
