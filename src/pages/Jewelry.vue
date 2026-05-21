<template>
  <section class="jewelry-shell">
    <div class="jewelry-header">
      <h1>Jewelry Collection</h1>
      <p>Discover timeless pieces that add elegance to your style.</p>
    </div>

    <div class="jewelry-grid">
      <div v-for="item in jewelryItems" :key="item.id" class="jewelry-card">
        <div class="jewelry-image"></div>
        <div class="jewelry-info">
          <h2>{{ item.name }}</h2>
          <p>${{ item.price.toFixed(2) }}</p>
          <button class="button" @click="addToCart(item)">Add to Cart</button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useCartStore } from '@/stores/cart'

const cart = useCartStore()

const jewelryItems = ref([
  { id: 'j1', name: 'Gold Necklace', price: 120.0 },
  { id: 'j2', name: 'Silver Bracelet', price: 80.0 },
  { id: 'j3', name: 'Diamond Ring', price: 250.0 },
  { id: 'j4', name: 'Pearl Earrings', price: 95.0 },
])

function addToCart(item: { id: string; name: string; price: number }) {
  cart.addToCart(item)
}
</script>

<style scoped>
.jewelry-shell {
  padding: 2rem;
  color: #fff;
  max-width: 1100px;
  margin: 0 auto;
}
.jewelry-header {
  text-align: center;
  margin-bottom: 2rem;
}
.jewelry-header h1 {
  font-size: 2.5rem;
  margin: 0 0 0.5rem;
}
.jewelry-header p {
  color: rgba(255, 255, 255, 0.7);
  font-size: 1.1rem;
}
.jewelry-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 1.5rem;
}
.jewelry-card {
  position: relative;
  cursor: pointer;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1rem;
}
.jewelry-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
}
.jewelry-card:active {
  transform: translateY(2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}
.jewelry-image {
  width: 100%;
  height: 180px;
  background: linear-gradient(180deg, #2b2b2b, #050505);
  border-radius: 12px;
  margin-bottom: 1rem;
  transition: transform 0.3s ease;
}
.jewelry-card:hover .jewelry-image {
  transform: scale(1.05);
}
.jewelry-info h2 {
  margin: 0 0 0.5rem;
}
.jewelry-info p {
  margin: 0 0 1rem;
  color: rgba(255, 255, 255, 0.8);
}
.button {
  padding: 0.5rem 1rem;
  border-radius: 8px;
  border: none;
  background: #fff;
  color: #000;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s ease;
}
.button:hover {
  background: rgba(255, 255, 255, 0.9);
}
</style>
