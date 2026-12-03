<script setup lang="ts">
import { useAuth } from '../composables/useAuth';
import PharmacyPortalView from '../components/PharmacyPortalView.vue';

const { logout } = useAuth();

async function handleGoToInventory() {
  await navigateTo('/inventory');
}
</script>

<template>
  <PharmacyPortalView
    @go-to-inventory="handleGoToInventory"
    @logout="logout"
  />
</template>
