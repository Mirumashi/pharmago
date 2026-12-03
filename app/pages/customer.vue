<script setup lang="ts">
import { useAuth } from '../composables/useAuth';
import CustomerView from '../components/CustomerView.vue';

const { activeTrackingOrderId, cartCount, logout } = useAuth();

async function handleOpenOrderTracking(orderId: string) {
  activeTrackingOrderId.value = orderId;
  await navigateTo(`/orders/${orderId}`);
}

function handleUpdateCartCount(count: number) {
  cartCount.value = count;
}
</script>

<template>
  <CustomerView
    :active-tracking-order-id="activeTrackingOrderId"
    @open-order-tracking="handleOpenOrderTracking"
    @update-cart-count="handleUpdateCartCount"
    @logout="logout"
  />
</template>
