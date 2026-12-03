<template>
  <div class="min-h-screen bg-[#F8FAFC] flex flex-col font-sans">
    <!-- Navbar (Header) -->
    <Header
      v-if="route.path !== '/login'"
      :current-user="currentUser"
      :cart-count="cartCount"
      @logout="logout"
      @open-cart="handleOpenCart"
    />

    <!-- Main Content Slot -->
    <main class="flex-1">
      <slot />
    </main>

    <!-- Footer -->
    <footer
      v-if="route.path !== '/login'"
      class="py-4 border-t border-slate-200 bg-white/80 text-center text-xs font-mono text-slate-500"
    >
      PharmaGo Healthcare • Kh.Yor.1 Accredited • SLA 45 Mins Guaranteed
    </footer>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useAuth } from '../composables/useAuth';
import Header from '../components/Header.vue';

const route = useRoute();
const { currentUser, cartCount, initAuth, logout } = useAuth();

onMounted(() => {
  initAuth();
});

function handleOpenCart() {
  // If a cart drawer event or routing is triggered from the header
  const event = new CustomEvent('open-pharmago-cart');
  window.dispatchEvent(event);
}
</script>
