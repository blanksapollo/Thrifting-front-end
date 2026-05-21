<template>
  <section class="hero-shell">
    <div class="hero-inner">
      <h1>NOIR.</h1>
      <p>Modern streetwear for the future.</p>
      <router-link class="hero-link" to="/shop">Shop the collection</router-link>
    </div>
  </section>
</template>

<script setup></script>

<style scoped>
.hero-shell {
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #000;
  color: #fff;
  padding: 3rem 1.5rem;
}

.hero-inner {
  max-width: 740px;
  width: 100%;
  text-align: center;
}

.hero-inner h1 {
  font-size: clamp(3rem, 6vw, 6rem);
  margin: 0;
  letter-spacing: 0.5em;
  text-transform: uppercase;
}

.hero-inner p {
  margin: 1.5rem 0 2rem;
  color: rgba(255, 255, 255, 0.75);
  line-height: 1.8;
}

.hero-link {
  display: inline-block;
  padding: 1rem 2rem;
  border-radius: 999px;
  background: #fff;
  color: #000;
  text-decoration: none;
  font-weight: 700;
}
</style>
