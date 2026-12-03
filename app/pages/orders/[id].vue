<script setup lang="ts">
import { useRoute } from 'vue-router';
import OrderTrackingView from '../../components/OrderTrackingView.vue';

const route = useRoute();
const orderId = computed(() => (route.params.id as string) || 'ord-1730105000000');

async function handleBack() {
  await navigateTo('/customer');
}
</script>

<template>
  <OrderTrackingView
    :order-id="orderId"
    @back="handleBack"
  />
</template>
