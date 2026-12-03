<script setup lang="ts">
import { useAuth } from '../composables/useAuth';
import AuthView from '../components/AuthView.vue';
import type { User } from '../../shared/types';

const { login } = useAuth();

async function handleLoginSuccess(user: User) {
  await login(user);
}
</script>

<template>
  <AuthView @login-success="handleLoginSuccess" />
</template>
