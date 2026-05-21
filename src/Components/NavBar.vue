<template>
  <nav class="top-nav">
    <div class="nav-left">
      <router-link to="/" class="brand">NOIR.</router-link>
    </div>

    <div class="nav-center">
      <router-link to="/drops" class="nav-link">Drops</router-link><br />
      <br />
      <router-link to="/about" class="nav-link">About</router-link>
      <router-link to="/jewelry" class="nav-link">Jewelry</router-link>
    </div>

    <div class="nav-right">
      <router-link to="/cart" class="cart-button">
        Cart (<span>{{ totalItems }}</span
        >)
      </router-link>
    </div>
  </nav>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useCartStore } from '@/stores/cart'
const cart = useCartStore()
const { totalItems } = storeToRefs(cart)
</script>

<style scoped>
.top-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 2rem;
  position: sticky;
  top: 0;
  background: rgba(0, 0, 0, 0.6);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  z-index: 50;
}
.brand {
  font-weight: 900;
  letter-spacing: 0.3em;
  color: #fff;
  text-decoration: none;
}
.nav-center {
  display: flex;
  gap: 1.5rem;
}
.nav-link {
  color: rgba(255, 255, 255, 0.75);
  text-decoration: none;
  text-transform: uppercase;
  font-size: 0.85rem;
  letter-spacing: 0.25em;
}
.cart-button {
  background: #fff;
  color: #000;
  padding: 0.5rem 1rem;
  border-radius: 999px;
  font-weight: 700;
  text-decoration: none;
}
</style>
