<script setup lang="ts">
import { useAuth } from '../../composables/useAuth';
import AdminUserManagementView from '../../components/AdminUserManagementView.vue';

const { logout } = useAuth();

async function handleGoToAudit() {
  await navigateTo('/admin/audit');
}
</script>

<template>
  <AdminUserManagementView
    @go-to-audit="handleGoToAudit"
    @logout="logout"
  />
</template>
