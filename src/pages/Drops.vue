<template>
  <section class="drops-shell">
    <div class="drops-inner">
      <header class="drops-header">
        <p class="eyebrow muted">Limited Releases</p>
        <h1 class="drops-title">Upcoming Drops</h1>
        <p class="drops-sub">Sign up to be notified when these pieces drop.</p>
      </header>

      <div class="drops-grid">
        <article class="drop-card" v-for="d in drops" :key="d.id">
          <div class="drop-art"></div>
          <div class="drop-meta">
            <h3>{{ d.name }}</h3>
            <p class="muted">Release: {{ d.date }}</p>
          </div>
          <button class="button primary-button" @click="notify(d.id)">Notify Me</button>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const drops = [
  { id: 'drop-1', name: 'Midnight Moto', date: 'June 5' },
  { id: 'drop-2', name: 'Neon Slip', date: 'June 19' },
  { id: 'drop-3', name: 'Static Knit', date: 'July 3' },
]

function notify(id: string) {
  // placeholder — could open modal or integrate email capture
  alert('You will be notified for ' + id)
}
</script>

<style scoped>
.drops-shell {
  padding: 2rem;
  color: #fff;
}
.drops-inner {
  max-width: 1100px;
  margin: 0 auto;
}
.drops-header {
  margin-bottom: 1.25rem;
}
.eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.35em;
  color: rgba(255, 255, 255, 0.6);
  margin: 0;
}
.drops-title {
  margin: 0.25rem 0 0;
}
.drops-sub {
  color: rgba(255, 255, 255, 0.65);
}
.drops-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 1rem;
}
.drop-card {
  position: relative;
  cursor: pointer;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
  background: rgba(255, 255, 255, 0.03);
  padding: 1rem;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.drop-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
}
.drop-card:active {
  transform: translateY(2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}
.drop-art {
  height: 140px;
  border-radius: 8px;
  background: linear-gradient(180deg, #2b2b2b, #050505);
}
.drop-meta h3 {
  margin: 0;
}
.muted {
  color: rgba(255, 255, 255, 0.6);
}
.button {
  border: none;
  cursor: pointer;
}
.primary-button {
  background: #fff;
  color: #000;
  padding: 0.5rem 0.9rem;
  border-radius: 999px;
  font-weight: 700;
}
</style>
