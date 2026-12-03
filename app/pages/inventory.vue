<script setup lang="ts">
import { useAuth } from '../composables/useAuth';
import PharmacyInventoryView from '../components/PharmacyInventoryView.vue';

const { logout } = useAuth();

async function handleGoToPortal() {
  await navigateTo('/portal');
}
</script>

<template>
  <PharmacyInventoryView
    @go-to-portal="handleGoToPortal"
    @logout="logout"
  />
</template>
