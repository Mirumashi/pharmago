<script setup lang="ts">
import { useAuth } from '../../composables/useAuth';
import RiderJobsView from '../../components/RiderJobsView.vue';

const { logout } = useAuth();

async function handleGoToConsole() {
  await navigateTo('/rider/delivery');
}

async function handleJobAccepted(orderId: string) {
  await navigateTo('/rider/delivery');
}
</script>

<template>
  <RiderJobsView
    @go-to-console="handleGoToConsole"
    @job-accepted="handleJobAccepted"
    @logout="logout"
  />
</template>
