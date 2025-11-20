<template>
	<section class="max-w-6xl mx-auto px-4 md:px-8 py-16">
		<h1 class="section-title">Our Export Process</h1>
		<p class="muted max-w-2xl mb-10">Traceability and quality assurance are at the heart of our export journey. Each batch is meticulously handled to preserve origin character.</p>
		<ol class="space-y-6">
			<li v-for="(step,i) in steps" :key="i" class="card p-6 flex gap-6 items-start bg-white">
				<div class="w-10 h-10 flex items-center justify-center rounded-full bg-[#c6a662] text-[#3d220b] font-semibold">{{ i+1 }}</div>
				<div>
					<h3 class="font-medium mb-1">{{ step.title }}</h3>
					<p class="text-sm leading-relaxed">{{ step.desc }}</p>
				</div>
			</li>
		</ol>
	</section>
</template>

<script>
export default { data(){ return { steps: [
	{ title: 'Farm Partner Selection', desc: 'We collaborate with certified smallholder farms committed to sustainable and ethical practices.' },
	{ title: 'Selective Harvesting', desc: 'Only ripe cherries are hand-picked to preserve sweetness and reduce defects.' },
	{ title: 'Processing & Drying', desc: 'Wet-hulled, washed, honey, or natural methods applied based on origin profile.' },
	{ title: 'Quality Grading', desc: 'Multiple rounds of sorting, moisture analysis, and cupping to ensure export grade.' },
	{ title: 'Packaging & Traceability', desc: 'Each lot sealed with origin ID and QR traceability code for clients.' },
	{ title: 'Logistics & Shipping', desc: 'Coordinated freight scheduling, documentation & customs clearance for timely global delivery.' }
] } } }
</script>
