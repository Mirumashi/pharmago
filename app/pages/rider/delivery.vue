<script setup lang="ts">
import { useAuth } from '../../composables/useAuth';
import RiderAppView from '../../components/RiderAppView.vue';

const { logout } = useAuth();
</script>

<template>
  <div class="space-y-4">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
      <Button
        severity="secondary"
        variant="outlined"
        size="small"
        icon="pi pi-arrow-left"
        label="กลับสู่กระดานรับงาน (Jobs Radar)"
        @click="navigateTo('/rider/jobs')"
      />
    </div>

    <RiderAppView @logout="logout" />
  </div>
</template>
