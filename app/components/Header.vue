<template>
  <header class="border-b border-slate-200 bg-white/95 backdrop-blur-md px-6 lg:px-8 py-3.5 flex items-center justify-between sticky top-0 z-30 shadow-xs">
    <!-- Brand & Role Indicator -->
    <div class="flex items-center gap-3">
      <NuxtLink to="/" class="flex items-center gap-3 cursor-pointer">
        <div class="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold shadow-xs">
          <i class="pi pi-shield text-base"></i>
        </div>
        <div class="flex items-center gap-2">
          <span class="font-black text-slate-900 tracking-tight font-mono text-lg">
            PHARMAGO<span class="text-blue-600">.IAM</span>
          </span>
          <Tag v-if="currentUser" :value="roleLabel" severity="info" class="text-xs font-mono" />
        </div>
      </NuxtLink>
    </div>

    <!-- Center Badges -->
    <div class="hidden md:flex items-center gap-3 text-xs font-mono">
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-semibold">
        <span class="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
        ข.ย.1 CERTIFIED
      </span>
    </div>


    <!-- User Action Controls -->
    <div class="flex items-center gap-3">
      <template v-if="currentUser">
        <!-- Cart button for customer -->
        <Button
          v-if="currentUser.role === 'CUSTOMER'"
          icon="pi pi-shopping-cart"
          :label="`ตะกร้า (${cartCount})`"
          severity="secondary"
          size="small"
          class="font-mono text-xs"
          @click="$emit('open-cart')"
        />

        <!-- User Name & Logout -->
        <div class="flex items-center gap-2 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl">
          <i class="pi pi-user text-blue-600"></i>
          <span class="font-bold text-slate-900">{{ currentUser.name }}</span>
        </div>

        <Button
          icon="pi pi-sign-out"
          label="ออกจากระบบ"
          severity="danger"
          variant="text"
          size="small"
          class="text-xs"
          @click="$emit('logout')"
        />
      </template>

      <template v-else>
        <span class="text-xs font-mono text-slate-500">
          กรุณาเลือกบทบาทเพื่อเข้าสู่ระบบ
        </span>
      </template>
    </div>
  </header>
</template>

<script setup lang="ts">
import type { User } from '~~/shared/types';

const props = defineProps<{
  currentUser: User | null;
  cartCount: number;
}>();

defineEmits<{
  (e: 'logout'): void;
  (e: 'open-cart'): void;
}>();

const roleLabel = computed(() => {
  if (!props.currentUser) return '';
  switch (props.currentUser.role) {
    case 'CUSTOMER':
      return 'ผู้ป่วย / ลูกค้า';
    case 'PHARMACIST':
      return 'เภสัชกร ข.ย.1';
    case 'RIDER':
      return 'ไรเดอร์ส่งยา';
    case 'SUPER_ADMIN':
      return 'เจ้าหน้าที่ อย.';
    default:
      return '';
  }
});
</script>
