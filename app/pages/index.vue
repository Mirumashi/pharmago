<script setup lang="ts">
import { onMounted } from 'vue';
import { useAuth } from '../composables/useAuth';

const { currentUser, initAuth } = useAuth();

onMounted(async () => {
  initAuth();
  if (!currentUser.value) {
    await navigateTo('/login');
    return;
  }

  switch (currentUser.value.role) {
    case 'CUSTOMER':
      await navigateTo('/customer');
      break;
    case 'PHARMACIST':
      await navigateTo('/inventory');
      break;
    case 'RIDER':
      await navigateTo('/rider/jobs');
      break;
    case 'SUPER_ADMIN':
      await navigateTo('/admin/users');
      break;
    default:
      await navigateTo('/login');
  }
});
</script>

<template>
  <div class="flex items-center justify-center min-h-[60vh]">
    <div class="text-center space-y-3">
      <i class="pi pi-spin pi-spinner text-3xl text-blue-600"></i>
      <p class="text-sm font-mono text-slate-500">กำลังเข้าสู่ระบบ PharmaGo...</p>
    </div>
  </div>
</template>
