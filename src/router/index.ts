import { createRouter, createWebHistory } from 'vue-router'

import Home from '../pages/Home.vue'
import Shop from '../pages/Shop.vue'
import Product from '../pages/Product.vue'
import Cart from '../pages/Cart.vue'
import Drops from '../pages/Drops.vue'
import About from '../pages/About.vue'
import Checkout from '../pages/Checkout.vue'
import Jewelry from '../pages/Jewelry.vue'

const routes = [
  {
    path: '/',
    component: Home,
  },
  {
    path: '/shop',
    component: Shop,
  },
  {
    path: '/drops',
    component: Drops,
  },
  {
    path: '/product',
    component: Product,
  },
  {
    path: '/cart',
    component: Cart,
  },
  {
    path: '/checkout',
    component: Checkout,
  },
  {
    path: '/about',
    component: About,
  },
  {
    path: '/jewelry',
    component: Jewelry,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
