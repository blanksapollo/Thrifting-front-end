<template>
  <section class="cart-shell">
    <div class="cart-inner">
      <h1 class="cart-title">Your Cart</h1>

      <div v-if="!items.length" class="empty">
        <p>Your cart is empty. Browse the shop to add items.</p>
      </div>

      <ul v-else class="cart-list">
        <li v-for="it in items" :key="it.id" class="cart-row">
          <div class="item-meta">
            <div class="item-thumb"></div>
            <div>
              <h4 class="item-name">{{ it.name }}</h4>
              <p class="item-qty">Quantity: {{ it.qty }}</p>
            </div>
          </div>
          <div class="item-actions">
            <p class="item-price">${{ (it.price * it.qty).toFixed(2) }}</p>
            <button class="button ghost" @click="remove(it.id)">Remove</button>
          </div>
        </li>
      </ul>

      <div class="cart-footer" v-if="items.length">
        <div class="totals">
          <p class="total-label">Total</p>
          <p class="total-amount">${{ totalPrice.toFixed(2) }}</p>
        </div>
        <div class="actions">
          <button class="button" @click="clear">Clear Cart</button>
          <router-link to="/checkout" class="button primary-button"> Checkout </router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useCartStore } from '@/stores/cart'

const cart = useCartStore()
const { items, totalPrice } = storeToRefs(cart)

function remove(id: string) {
  cart.removeFromCart(id)
}

function clear() {
  cart.clearCart()
}
</script>

<style scoped>
.cart-shell {
  padding: 2rem;
  color: #fff;
}
.cart-inner {
  max-width: 900px;
  margin: 0 auto;
}
.cart-title {
  margin: 0 0 1rem 0;
}
.empty {
  background: rgba(255, 255, 255, 0.02);
  padding: 1.5rem;
  border-radius: 12px;
}
.cart-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 1rem;
}
.cart-row {
  position: relative;
  cursor: pointer;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(255, 255, 255, 0.02);
  padding: 1rem;
  border-radius: 10px;
}
.cart-row:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
}
.cart-row:active {
  transform: translateY(2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}
.item-meta {
  display: flex;
  gap: 1rem;
  align-items: center;
}
.item-thumb {
  width: 64px;
  height: 64px;
  background: linear-gradient(180deg, #2b2b2b, #050505);
  border-radius: 8px;
}
.item-name {
  margin: 0;
}
.item-qty {
  margin: 0;
  color: rgba(255, 255, 255, 0.6);
}
.item-actions {
  display: flex;
  gap: 1rem;
  align-items: center;
}
.item-price {
  font-weight: 700;
}
.cart-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1.25rem;
}
.totals {
  text-align: left;
}
.total-label {
  margin: 0;
  color: rgba(255, 255, 255, 0.6);
}
.total-amount {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 800;
}
.actions {
  display: flex;
  gap: 0.75rem;
}
.button {
  padding: 0.5rem 0.9rem;
  border-radius: 10px;
  border: none;
  cursor: pointer;
}
.primary-button {
  background: #fff;
  color: #000;
  font-weight: 700;
}
.ghost {
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.06);
  color: #fff;
}
</style>
