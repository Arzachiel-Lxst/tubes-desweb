<template>
  <section class="max-w-7xl mx-auto px-4 md:px-8 py-16">
    <h1 class="section-title text-center">Client Testimonials</h1>
    <p class="muted text-center max-w-2xl mx-auto mb-12">What our global partners say about Aroma Nusantara.</p>
    <div class="grid gap-6 md:grid-cols-3">
      <div v-for="t in testimonials" :key="t.author" class="card p-5 bg-white flex flex-col">
        <div class="flex items-center mb-2 text-yellow-500 text-sm">★★★★★ <span class="ml-auto text-xs text-coffee-brown/70">{{ t.date }}</span></div>
        <p class="text-sm flex-1 leading-relaxed">"{{ t.text }}"</p>
        <p class="mt-4 text-xs font-medium">{{ t.author }} • {{ t.location }}</p>
      </div>
    </div>
    <div class="mt-16 bg-[#3d220b] text-[#f5ebdd] rounded-xl p-10 text-center">
      <p class="text-5xl mb-4">❝</p>
      <p class="max-w-3xl mx-auto mb-6 leading-relaxed">"Aroma Nusantara has transformed our coffee menu. Their dedication to quality, sustainable sourcing, and exceptional customer service makes them the best Indonesian coffee exporter we have ever worked with."</p>
      <p class="font-medium">David Park – Executive Chef, Global Cuisines International</p>
      <div class="mt-8">
        <router-link to="/products" class="btn-primary">Start Your Partnership Today</router-link>
      </div>
    </div>
  </section>
</template>

<script>
export default { data(){ return { testimonials: [
  { author: 'Sarah Johnson', location: 'USA', date: 'Jan 2025', text: 'The beans deliver consistent top-tier flavor. Logistics are smooth and transparent.' },
  { author: 'Michael Chan', location: 'Singapore', date: 'Mar 2025', text: 'Outstanding quality and sustainable practices. Clients love the origin stories we can share.' },
  { author: 'Diane Thompson', location: 'UK', date: 'May 2025', text: 'Reliable partner with excellent communication and consistency. A pleasure to work with.' },
  { author: 'Tanya Patel', location: 'India', date: 'Oct 2025', text: 'Distinctive Indonesian profiles that stand out in our specialty lineup.' },
  { author: 'Leo Tanaka', location: 'Japan', date: 'Aug 2025', text: 'Freshness and aroma are always superb. Traceability gives customers confidence.' },
  { author: 'Carlos Ramirez', location: 'Spain', date: 'Apr 2025', text: 'Strong commitment to fair trade. Flavor clarity is excellent across lots.' }
] } } }
</script>
