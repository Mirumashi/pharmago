<script setup lang="ts">
import { useAuth } from '../../composables/useAuth';
import SuperAdminView from '../../components/SuperAdminView.vue';

const { logout } = useAuth();

async function handleGoToUsers() {
  await navigateTo('/admin/users');
}
</script>

<template>
  <SuperAdminView
    @go-to-users="handleGoToUsers"
    @logout="logout"
  />
</template>
