<script setup>
import Navbar from './Components/Navbar.vue';
import Hero from './Components/Hero.vue';
import Features from './Components/Features.vue';
import KitchenDisplay from './Components/KitchenDisplay.vue';
import Pricing from './Components/Pricing.vue';
import Footer from './Components/Footer.vue';
import { useScrollReveal } from './composables/useScrollReveal';

useScrollReveal();
</script>

<template>
  <div class="min-h-screen bg-coffee-bg">
    <Navbar />
    <main>
      <Hero />
      <Features />
      <KitchenDisplay />
      <Pricing />
    </main>
    <Footer />
  </div>
</template>
