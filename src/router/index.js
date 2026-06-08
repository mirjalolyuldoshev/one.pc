import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Page from '../views/Page.vue'
import Cart from '../views/Cart.vue'
import CheckOut from '@/views/CheckOut.vue'
import End from '@/views/End.vue'
import NotFound from '@/views/NotFound.vue'


const routes = [
  { path: '/', name: 'Home', component: Home }, 
  { path: '/page', name: 'Page', component: Page },
  { path: '/cart', name: 'Cart', component: Cart },
  { path: '/checkout', component: CheckOut },
  { path: '/end', component: End },
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router