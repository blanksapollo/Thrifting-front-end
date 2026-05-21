<template>
  <section class="checkout-shell">
    <div class="checkout-header">
      <div class="checkout-intro">
        <p class="eyebrow">Checkout</p>
        <h1>Secure your order with style</h1>
        <p>
          Review your items, confirm payment details, and enjoy a smooth animated checkout
          experience.
        </p>
      </div>

      <div class="summary-card" v-if="hasItems">
        <p class="summary-label">Order summary</p>
        <p class="summary-price">${{ totalPrice.toFixed(2) }}</p>
        <p class="summary-sub">{{ totalItems }} items ready to ship</p>
      </div>
    </div>

    <transition-group name="checkout-step" tag="div" class="checkout-grid">
      <div key="step-1" class="checkout-card">
        <span class="step-pill">1</span>
        <h2>Review items</h2>
        <p>Make sure your cart is perfect before you confirm payment.</p>
      </div>
      <div key="step-2" class="checkout-card">
        <span class="step-pill">2</span>
        <h2>Confirm shipping</h2>
        <p>Enter shipping details and delivery preferences in one place.</p>
      </div>
      <div key="step-3" class="checkout-card">
        <span class="step-pill">3</span>
        <h2>Complete payment</h2>
        <p>Secure checkout with a seamless experience and instant confirmation.</p>
      </div>
    </transition-group>

    <div class="checkout-body">
      <div class="checkout-panel" v-if="hasItems">
        <div class="checkout-section order-details">
          <h2>Order details</h2>
          <ul class="order-list">
            <li v-for="item in items" :key="item.id" class="order-item">
              <div>
                <strong>{{ item.name }}</strong>
                <p>{{ item.qty }} × ${{ item.price.toFixed(2) }}</p>
              </div>
              <p class="item-total">${{ (item.qty * item.price).toFixed(2) }}</p>
            </li>
          </ul>
        </div>

        <div class="checkout-section payment-form">
          <div class="payment-header">
            <h2>Payment details</h2>
            <div class="payment-methods">
              <button
                type="button"
                class="method"
                :class="{ active: paymentMethod === 'Card' }"
                @click="setPaymentMethod('Card')"
              >
                Card
              </button>
              <button
                type="button"
                class="method"
                :class="{ active: paymentMethod === 'PayPal' }"
                @click="setPaymentMethod('PayPal')"
              >
                PayPal
              </button>
              <button
                type="button"
                class="method"
                :class="{ active: paymentMethod === 'Apple Pay' }"
                @click="setPaymentMethod('Apple Pay')"
              >
                Apple Pay
              </button>
            </div>
          </div>

          <form @submit.prevent="submitOrder">
            <label>
              Cardholder name
              <input v-model="form.name" required placeholder="Jane Doe" />
            </label>
            <label>
              Card number
              <input v-model="form.card" maxlength="19" placeholder="1234 5678 9012 3456" />
            </label>
            <div class="small-group">
              <label>
                Expiry
                <input v-model="form.expiry" maxlength="5" placeholder="MM/YY" />
              </label>
              <label>
                CVC
                <input v-model="form.cvc" maxlength="3" placeholder="123" />
              </label>
            </div>

            <button type="submit" class="button primary-button">Complete purchase</button>
          </form>
        </div>
      </div>

      <div class="empty-state" v-else>
        <h2>Your bag is empty</h2>
        <p>Head back to the shop and add a few pieces before checking out.</p>
        <router-link to="/shop" class="button">Browse shop</router-link>
      </div>

      <div class="success-panel" v-if="submitted">
        <div class="success-badge">✓</div>
        <h2>Order confirmed</h2>
        <p>Thanks for your purchase. Your order is being prepared and will ship soon.</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useCartStore } from '@/stores/cart'
import { useRouter } from 'vue-router'

const router = useRouter()
const cart = useCartStore()
const { items, totalPrice, totalItems } = storeToRefs(cart)
const submitted = ref(false)
const paymentMethod = ref('Card')

const hasItems = computed(() => items.value.length > 0)

const form = ref({
  name: '',
  card: '',
  expiry: '',
  cvc: '',
})

function setPaymentMethod(method: string) {
  paymentMethod.value = method
}

function submitOrder() {
  if (!hasItems.value) return
  submitted.value = true
  cart.clearCart()
  setTimeout(() => {
    router.push('/')
  }, 2200)
}
</script>

<style scoped>
.checkout-shell {
  padding: 2rem 2rem 3rem;
  color: #fff;
  max-width: 1100px;
  margin: 0 auto;
}
.checkout-header {
  display: grid;
  gap: 1.5rem;
  grid-template-columns: 1fr auto;
  align-items: center;
  margin-bottom: 2rem;
}
.checkout-intro {
  max-width: 620px;
}
.eyebrow {
  margin: 0 0 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.35em;
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.75rem;
}
.checkout-intro h1 {
  margin: 0 0 0.9rem;
  font-size: clamp(2.1rem, 3vw, 3rem);
}
.checkout-intro p {
  max-width: 620px;
  line-height: 1.8;
  color: rgba(255, 255, 255, 0.78);
}
.summary-card {
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.08);
  padding: 1.6rem;
  border-radius: 24px;
  min-width: 240px;
}
.summary-label {
  margin: 0 0 0.5rem;
  color: rgba(255, 255, 255, 0.7);
  text-transform: uppercase;
  letter-spacing: 0.18em;
  font-size: 0.75rem;
}
.summary-price {
  margin: 0;
  font-size: 2rem;
  font-weight: 800;
}
.summary-sub {
  margin: 0.75rem 0 0;
  color: rgba(255, 255, 255, 0.72);
}
.checkout-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}
.checkout-card {
  position: relative;
  padding: 1.5rem;
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
  overflow: hidden;
}
.step-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 999px;
  background: #fff;
  color: #000;
  font-weight: 800;
  margin-bottom: 1rem;
}
.checkout-card h2 {
  margin: 0 0 0.65rem;
}
.checkout-card p {
  margin: 0;
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.75;
}
.checkout-body {
  display: grid;
  gap: 1.5rem;
}
.checkout-panel {
  display: grid;
  gap: 1.5rem;
}
.checkout-section {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 24px;
  padding: 1.75rem;
}
.order-details,
.payment-form {
  animation: slideIn 0.75s ease both;
}
.payment-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.25rem;
}
.payment-methods {
  display: inline-flex;
  gap: 0.55rem;
  flex-wrap: wrap;
}
.method {
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.05);
  color: rgba(255, 255, 255, 0.82);
  border-radius: 999px;
  padding: 0.55rem 0.95rem;
  cursor: pointer;
  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease;
}
.method.active,
.method:hover {
  background: rgba(255, 255, 255, 0.18);
  border-color: rgba(255, 255, 255, 0.4);
  color: #fff;
}
.order-details h2,
.payment-form h2 {
  margin: 0 0 0.5rem;
}
.order-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 1rem;
}
.order-item {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.03);
}
.order-item strong {
  display: block;
  margin-bottom: 0.4rem;
}
.order-item p {
  margin: 0;
  color: rgba(255, 255, 255, 0.72);
}
.item-total {
  font-weight: 700;
  align-self: center;
}
.payment-form form {
  display: grid;
  gap: 1rem;
}
label {
  display: grid;
  gap: 0.5rem;
  color: rgba(255, 255, 255, 0.85);
  font-weight: 500;
}
input {
  width: 100%;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.04);
  color: #fff;
  padding: 0.95rem 1rem;
}
input::placeholder {
  color: rgba(255, 255, 255, 0.42);
}
.small-group {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}
.button {
  padding: 0.9rem 1rem;
  border-radius: 14px;
  border: none;
  cursor: pointer;
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
  transition:
    transform 0.2s ease,
    background 0.2s ease;
}
.button:hover {
  transform: translateY(-1px);
  background: rgba(255, 255, 255, 0.14);
}
.primary-button {
  background: #fff;
  color: #000;
  font-weight: 700;
}
.empty-state,
.success-panel {
  border-radius: 24px;
  padding: 2rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
  text-align: center;
}
.empty-state h2,
.success-panel h2 {
  margin-top: 0;
}
.success-badge {
  width: 72px;
  height: 72px;
  border-radius: 999px;
  margin: 0 auto 1rem;
  display: grid;
  place-content: center;
  background: #fff;
  color: #000;
  font-size: 2rem;
}
.checkout-step-enter-from,
.checkout-step-leave-to {
  opacity: 0;
  transform: translateY(18px);
}
.checkout-step-enter-active,
.checkout-step-leave-active {
  transition:
    opacity 0.65s ease,
    transform 0.65s ease;
}
.checkout-step-enter-active:nth-child(1) {
  transition-delay: 0.05s;
}
.checkout-step-enter-active:nth-child(2) {
  transition-delay: 0.15s;
}
.checkout-step-enter-active:nth-child(3) {
  transition-delay: 0.25s;
}
@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@media (max-width: 900px) {
  .checkout-header,
  .checkout-grid,
  .checkout-panel {
    grid-template-columns: 1fr;
  }
  .checkout-grid {
    gap: 1rem;
  }
  .small-group {
    grid-template-columns: 1fr;
  }
}
</style>
