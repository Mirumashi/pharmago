<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import type { Order } from '../../shared/types';
import { useSwal } from '../composables/useSwal';

const emit = defineEmits<{
  (e: 'go-to-console'): void;
  (e: 'job-accepted', orderId: string): void;
  (e: 'logout'): void;
}>();

const { alertSuccess, alertError } = useSwal();

const orders = ref<Order[]>([]);
const loading = ref(true);
const isAccepting = ref<string | null>(null);
const riderStatus = ref<'ONLINE' | 'OFFLINE'>('ONLINE');
const filterRadius = ref<'ALL' | 'NEAR'>('ALL');

async function fetchJobs() {
  try {
    const data = await $fetch<{ success: boolean; orders: Order[] }>('/api/orders?role=RIDER');
    orders.value = data.orders || [];
  } catch (err) {
    console.error('Error fetching rider jobs:', err);
  } finally {
    loading.value = false;
  }
}

let interval: any = null;
onMounted(() => {
  fetchJobs();
  interval = setInterval(fetchJobs, 4000);
});

onUnmounted(() => {
  if (interval) clearInterval(interval);
});

// Available orders waiting for rider
const availableJobs = computed(() => {
  return orders.value.filter((o) => o.status === 'READY_FOR_PICKUP');
});

// Active in-transit job if any
const activeJob = computed(() => {
  return orders.value.find((o) => o.status === 'IN_TRANSIT');
});

async function handleAcceptJob(orderId: string) {
  isAccepting.value = orderId;
  try {
    await $fetch(`/api/orders/${orderId}`, {
      method: 'PATCH',
      body: {
        action: 'RIDER_ACCEPT',
        rider_id: 'rider-01',
      },
    });

    await alertSuccess('รับงานจัดส่งสำเร็จ!', 'มุ่งหน้าไปรับกล่องพัสดุยาสูตรควบคุมอุณหภูมิที่ร้านยา');
    emit('job-accepted', orderId);
  } catch (err: any) {
    await alertError('รับงานไม่สำเร็จ', err?.data?.message || err.message);
  } finally {
    isAccepting.value = null;
  }

}
</script>

<template>
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
    <!-- Rider Header & Status Banner -->
    <div class="bg-gradient-to-r from-sky-50/80 via-white to-blue-50/50 rounded-2xl p-6 border border-blue-100 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div class="flex items-center gap-4 min-w-0">
        <div class="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-xs shrink-0">
          <i class="pi pi-compass text-2xl"></i>
        </div>
        <div class="min-w-0">
          <div class="flex items-center gap-2.5 flex-wrap">
            <h1 class="text-xl font-bold text-slate-900 tracking-tight">กระดานรับงานจัดส่งยา (Rider Dispatch Radar)</h1>
            <Tag value="GDP Medical Courier" severity="info" rounded class="text-xs font-mono" />
          </div>
          <p class="text-xs text-slate-500 mt-1 flex items-center gap-2 flex-wrap">
            <span>นายสมศักดิ์ ไรเดอร์</span>
            <span class="text-slate-300">•</span>
            <span>รถ จยย. 1กข-999 กทม</span>
            <span class="text-slate-300">•</span>
            <span class="inline-flex items-center gap-1 text-emerald-600 font-medium">
              <i class="pi pi-shield text-xs"></i> กล่องควบคุมอุณหภูมิ IoT 15-25°C
            </span>
          </p>
        </div>
      </div>

      <div class="flex items-center gap-2.5 shrink-0 flex-wrap">
        <!-- Active Job shortcut if rider currently has a job -->
        <Button
          v-if="activeJob"
          severity="warn"
          size="small"
          icon="pi pi-map"
          label="ดูงานที่กำลังส่งอยู่"
          class="font-medium"
          @click="emit('go-to-console')"
        />

        <Button
          :severity="riderStatus === 'ONLINE' ? 'success' : 'secondary'"
          :label="riderStatus === 'ONLINE' ? 'กำลังเปิดรับงาน (Online)' : 'พักรับงาน (Offline)'"
          icon="pi pi-circle-fill"
          size="small"
          class="font-medium"
          @click="riderStatus = riderStatus === 'ONLINE' ? 'OFFLINE' : 'ONLINE'"
        />

        <Button
          severity="secondary"
          variant="outlined"
          size="small"
          icon="pi pi-refresh"
          aria-label="รีเฟรชข้อมูล"
          @click="fetchJobs"
        />
      </div>
    </div>

    <!-- Rider Telemetry Metrics -->
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
      <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-1">
        <span class="text-xs text-slate-500">รายได้รอบวันนี้</span>
        <div class="text-xl font-black text-emerald-700 font-mono">฿390.00</div>
        <div class="text-[11px] text-slate-400">เฉลี่ย ฿65 / รอบ</div>
      </div>

      <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-1">
        <span class="text-xs text-slate-500">จัดส่งสำเร็จวันนี้</span>
        <div class="text-xl font-black text-blue-700 font-mono">6 รอบ</div>
        <div class="text-[11px] text-emerald-600 font-semibold">100% ตรงตาม SLA 45 นาที</div>
      </div>

      <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-1">
        <span class="text-xs text-slate-500">อุณหภูมิกล่อง IoT</span>
        <div class="text-xl font-black text-slate-800 font-mono">22.4°C</div>
        <div class="text-[11px] text-teal-700 font-semibold">เกณฑ์มาตรฐาน 15-25°C</div>
      </div>

      <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-1">
        <span class="text-xs text-slate-500">คะแนนความปลอดภัย</span>
        <div class="text-xl font-black text-amber-600 font-mono">4.98 ⭐</div>
        <div class="text-[11px] text-slate-400">ผ่านการอบรม GDP ข.ย.1</div>
      </div>
    </div>

    <!-- Active Job Notification Alert if in-transit -->
    <div
      v-if="activeJob"
      class="bg-blue-50 border border-blue-200 p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
    >
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
          <i class="pi pi-send text-lg"></i>
        </div>
        <div>
          <h3 class="font-bold text-slate-900 text-sm">คุณมีคำสั่งซื้อที่รับงานไว้แล้ว (In Progress)</h3>
          <p class="text-xs text-blue-700 font-mono">
            Order #{{ activeJob.order_id || activeJob.id }} — กำลังนำส่งไปยัง {{ activeJob.delivery_address }}
          </p>
        </div>
      </div>

      <Button
        severity="primary"
        size="small"
        label="เปิดหน้าจอส่งมอบ & ถ่ายภาพ (Delivery Console)"
        icon="pi pi-arrow-right"
        iconPos="right"
        @click="emit('go-to-console')"
      />
    </div>

    <!-- Available Jobs Section -->
    <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <div class="flex items-center gap-2">
            <h2 class="text-base font-bold text-slate-900">
              งานจัดส่งด่วนที่เปิดให้รับ (Available Dispatch Jobs)
            </h2>
            <Tag :value="`${availableJobs.length} งานว่าง`" severity="success" rounded />
          </div>
          <p class="text-xs text-slate-500 mt-0.5">ระบบจะจัดสรรงานตามพิกัดร้านยาในรัศมีใกล้เคียง 1–3 กม.</p>
        </div>

        <div class="flex items-center gap-2">
          <Button
            :severity="filterRadius === 'ALL' ? 'primary' : 'secondary'"
            :outlined="filterRadius !== 'ALL'"
            size="small"
            label="ทุกระยะทาง"
            @click="filterRadius = 'ALL'"
          />
          <Button
            :severity="filterRadius === 'NEAR' ? 'primary' : 'secondary'"
            :outlined="filterRadius !== 'NEAR'"
            size="small"
            label="ใกล้ฉัน (&lt; 2 กม.)"
            @click="filterRadius = 'NEAR'"
          />
        </div>
      </div>

      <!-- Empty State -->
      <div
        v-if="availableJobs.length === 0"
        class="py-16 text-center text-slate-400 space-y-3"
      >
        <div class="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
          <i class="pi pi-compass text-3xl"></i>
        </div>
        <div>
          <h4 class="font-bold text-slate-700 text-sm">ยังไม่มีงานจัดส่งใหม่ในรัศมีของคุณ</h4>
          <p class="text-xs text-slate-400 mt-1">
            เมื่อเภสัชกรเตรียมยาเสร็จและกด "เรียกไรเดอร์ด่วน" รายการจะเด้งขึ้นมาที่นี่พร้อมเสียงเตือนทันที
          </p>
        </div>
      </div>

      <!-- Job Cards Grid -->
      <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          v-for="job in availableJobs"
          :key="job.order_id || job.id"
          class="border border-slate-200 hover:border-teal-500 hover:shadow-md transition rounded-2xl p-5 bg-slate-50/50 flex flex-col justify-between space-y-4"
        >
          <!-- Top Row -->
          <div class="flex items-start justify-between">
            <div class="space-y-1">
              <div class="flex items-center gap-2">
                <span class="font-mono font-bold text-slate-900 text-sm">#{{ job.order_id || job.id }}</span>
                <Tag value="SLA 45 นาที" severity="info" rounded size="small" />
              </div>
              <div class="text-xs text-slate-500 font-mono">
                เวลาที่สร้าง: {{ job.created_at || '11/11/2026' }}
              </div>
            </div>

            <!-- Fee Pill -->
            <div class="text-right">
              <span class="text-[10px] text-slate-400 block font-semibold uppercase">ค่ารอบจัดส่ง</span>
              <span class="text-xl font-black text-emerald-700 font-mono">฿65.00</span>
            </div>
          </div>

          <!-- Pickup & Dropoff Route Details -->
          <div class="space-y-2 bg-white p-3.5 rounded-xl border border-slate-100 text-xs">
            <div class="flex items-center gap-2">
              <i class="pi pi-building text-teal-600"></i>
              <span class="text-slate-500">รับยา:</span>
              <strong class="text-slate-900">{{ job.pharmacy_name || 'ร้านยาเภสัชจุฬาพาณิชย์ (ข.ย.1)' }}</strong>
            </div>

            <div class="flex items-center gap-2">
              <i class="pi pi-home text-blue-600"></i>
              <span class="text-slate-500">ส่งยา:</span>
              <strong class="text-slate-900 truncate">{{ job.customer_name || 'นายสมชาย' }} ({{ job.delivery_address || 'กทม.' }})</strong>
            </div>

            <div class="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-100 font-mono">
              <span>ระยะทางรวม: ~1.8 กม.</span>
              <span class="text-teal-700 font-bold">กล่องควบคุม 15-25°C</span>
            </div>
          </div>

          <!-- Items preview -->
          <div class="text-[11px] text-slate-500">
            รายการยา: {{ job.items?.length || 1 }} รายการ • ยอดสุทธิ ฿{{ job.total_amount }} (ชำระแล้วผ่าน PromptPay)
          </div>

          <!-- Accept Button -->
          <Button
            label="กดรับงานนี้ทันที (Accept Dispatch)"
            icon="pi pi-check"
            severity="success"
            class="w-full py-2.5 font-bold text-xs shadow-xs"
            :loading="isAccepting === (job.order_id || job.id)"
            @click="handleAcceptJob(job.order_id || job.id)"
          />
        </div>
      </div>
    </div>
  </div>
</template>
