import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import About from '../pages/About.vue'
import Products from '../pages/Products.vue'
import Testimonials from '../pages/Testimonials.vue'
import Contact from '../pages/Contact.vue'
import ExportProcess from '../pages/ExportProcess.vue'

const routes = [
	{ path: '/', name: 'home', component: Home },
	{ path: '/about', name: 'about', component: About },
	{ path: '/products', name: 'products', component: Products },
	{ path: '/testimonials', name: 'testimonials', component: Testimonials },
	{ path: '/export-process', name: 'export-process', component: ExportProcess },
	{ path: '/contact', name: 'contact', component: Contact }
]

const router = createRouter({
	history: createWebHistory(),
	routes,
	scrollBehavior() {
		return { top: 0 }
	}
})

export default router
