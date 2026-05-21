<template>
  <section class="shop-section">
    <div class="section-inner">
      <header class="section-header">
        <div>
          <p class="eyebrow muted">Trending Pieces</p>
          <h2 class="section-title">Featured Collection</h2>
        </div>
      </header>

      <div class="product-grid">
        <article v-for="(item, i) in products" :key="i" class="product-card">
          <div class="product-image-shell">
            <div class="product-image"></div>
          </div>
          <div class="product-meta">
            <div>
              <h4>{{ item.name }}</h4>
              <p class="product-subtitle">{{ item.subtitle }}</p>
            </div>
            <div class="product-price">
              <p>{{ item.price }}</p>
            </div>
          </div>
          <button class="button primary-button full-width" @click="add(item)">Add to Cart</button>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useCartStore } from '@/stores/cart'
const cart = useCartStore()

const products = [
  { id: 'shadow-hoodie', name: 'Shadow Hoodie', price: '$89', subtitle: 'Premium streetwear' },
  { id: 'cyber-tee', name: 'Cyber Tee', price: '$49', subtitle: 'Lightweight cotton' },
  {
    id: 'phantom-jacket',
    name: 'Phantom Jacket',
    price: '$140',
    subtitle: 'Water-resistant shell',
  },
  { id: 'echo-pants', name: 'Echo Pants', price: '$79', subtitle: 'Relaxed fit' },
  { id: 'glitch-cap', name: 'Glitch Cap', price: '$29', subtitle: 'One size fits all' },
  { id: 'nebula-socks', name: 'Nebula Socks', price: '$12', subtitle: 'Comfort blend' },
]

function add(item) {
  cart.addToCart(item)
}
</script>

<style scoped>
.shop-section {
  padding: 2rem;
  background: #050505;
  color: #fff;
}
.section-inner {
  max-width: 1120px;
  margin: 0 auto;
}
.section-header {
  display: flex;
  align-items: end;
  justify-content: space-between;
  margin-bottom: 1.5rem;
}
.eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.35em;
  color: rgba(255, 255, 255, 0.6);
  margin: 0 0 0.5rem 0;
}
.section-title {
  margin: 0;
  font-size: 2rem;
}
.product-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
}
.product-card {
  position: relative;
  cursor: pointer;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.06);
  padding: 1rem;
  border-radius: 1rem;
  display: flex;
  flex-direction: column;
}
.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
}
.product-card:active {
  transform: translateY(2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}
.product-image-shell {
  height: 180px;
  border-radius: 12px;
  background: linear-gradient(180deg, #2a2a2a, #050505);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
}
.product-image {
  width: 120px;
  height: 150px;
  border-radius: 12px;
  background: linear-gradient(180deg, #2b2b2b, #050505);
  box-shadow: 0 0 30px rgba(255, 255, 255, 0.08);
  transform: rotate(-8deg);
}
.product-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}
.product-meta h4 {
  margin: 0;
  font-size: 1.1rem;
}
.product-subtitle {
  margin: 0;
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.85rem;
}
.product-price p {
  margin: 0;
  font-weight: 700;
}
.full-width {
  width: 100%;
  margin-top: 1rem;
}
.button {
  border: none;
  cursor: pointer;
}
.primary-button {
  background: #fff;
  color: #000;
  padding: 0.6rem 1rem;
  border-radius: 999px;
  font-weight: 700;
}

@media (min-width: 768px) {
  .product-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (min-width: 1280px) {
  .product-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
