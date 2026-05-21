<template>
  <section class="about-shell">
    <div class="about-inner">
      <header class="about-hero">
        <h1>About Noir</h1>
        <p class="lead">
          We design limited-run apparel with a focus on texture, fit, and sustainability.
        </p>
      </header>

      <section class="mission">
        <h2>Our Mission</h2>
        <p>
          Noir exists to craft thoughtful garments from reclaimed and responsibly-sourced materials.
          We prioritize quality over quantity and release small collections to minimize waste.
        </p>
      </section>

      <section class="team">
        <h2>Meet the Team</h2>
        <div class="team-grid">
          <article v-for="m in team" :key="m.id" class="team-card">
            <div class="avatar" />
            <div class="meta">
              <h4>{{ m.name }}</h4>
              <p class="muted">{{ m.role }}</p>
            </div>
          </article>
        </div>
      </section>

      <section class="contact">
        <h2>Contact Us</h2>
        <p class="muted">Have a question or want to collaborate? Send us a message.</p>

        <form @submit.prevent="onSubmit" class="contact-form">
          <div class="row">
            <input v-model="form.name" placeholder="Your name" />
            <input v-model="form.email" placeholder="Email address" />
          </div>
          <textarea
            v-model="form.message"
            placeholder="Tell us what's on your mind"
            rows="5"
          ></textarea>

          <div class="form-actions">
            <button type="submit" class="button primary-button">Send Message</button>
            <p v-if="submitted" class="success">Thanks — we'll get back to you soon.</p>
          </div>
        </form>

        <div v-if="messages.length" class="recent">
          <h3>Recent Messages (local)</h3>
          <ul>
            <li v-for="(m, i) in messages" :key="i">{{ m.name }} — {{ m.message }}</li>
          </ul>
        </div>
      </section>
    </div>
  </section>
</template>

<script setup lang="ts">
import { reactive, ref, onMounted } from 'vue'

type Message = { name: string; email: string; message: string; ts: number }

const team = [
  { id: 't1', name: 'Alex Rivers', role: 'Founder & Designer' },
  { id: 't2', name: 'Maya Chen', role: 'Product Lead' },
  { id: 't3', name: 'Jon Park', role: 'Operations' },
]

const form = reactive({ name: '', email: '', message: '' })
const submitted = ref(false)
const messages = ref<Message[]>([])

function loadMessages() {
  try {
    const raw = localStorage.getItem('noir_messages')
    if (raw) messages.value = JSON.parse(raw)
  } catch (e) {
    messages.value = []
  }
}

function saveMessage(m: Message) {
  messages.value.unshift(m)
  localStorage.setItem('noir_messages', JSON.stringify(messages.value.slice(0, 20)))
}

function validate() {
  if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return false
  // simple email check
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) return false
  return true
}

function onSubmit() {
  if (!validate()) {
    alert('Please provide a valid name, email, and message.')
    return
  }

  const m: Message = {
    name: form.name.trim(),
    email: form.email.trim(),
    message: form.message.trim(),
    ts: Date.now(),
  }
  saveMessage(m)
  submitted.value = true
  form.name = ''
  form.email = ''
  form.message = ''
  setTimeout(() => (submitted.value = false), 4000)
}

onMounted(loadMessages)
</script>

<style scoped>
.about-shell {
  padding: 2rem;
  color: #fff;
}
.about-inner {
  max-width: 1000px;
  margin: 0 auto;
}
.about-hero h1 {
  margin: 0 0 0.25rem 0;
}
.lead {
  color: rgba(255, 255, 255, 0.8);
}
.mission {
  margin: 1.25rem 0;
}
.team {
  margin: 1.25rem 0;
}
.team-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
}
.team-card {
  position: relative;
  cursor: pointer;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
  display: flex;
  gap: 0.75rem;
  align-items: center;
  background: rgba(255, 255, 255, 0.02);
  padding: 0.75rem;
  border-radius: 10px;
}
.team-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
}
.team-card:active {
  transform: translateY(2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}
.avatar {
  width: 56px;
  height: 56px;
  border-radius: 8px;
  background: linear-gradient(180deg, #2b2b2b, #050505);
}
.muted {
  color: rgba(255, 255, 255, 0.6);
}
.contact {
  margin: 1.25rem 0;
}
.contact-form {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 0.5rem;
}
.contact-form .row {
  display: flex;
  gap: 0.5rem;
}
.contact-form input,
.contact-form textarea {
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.06);
  color: #fff;
  padding: 0.6rem;
  border-radius: 8px;
  width: 100%;
}
.form-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}
.success {
  color: #8adb7a;
  margin: 0;
}
.recent {
  margin-top: 1rem;
  color: rgba(255, 255, 255, 0.8);
}
.button {
  border: none;
  cursor: pointer;
  padding: 0.5rem 0.9rem;
  border-radius: 8px;
}
.primary-button {
  background: #fff;
  color: #000;
  font-weight: 700;
}
</style>
