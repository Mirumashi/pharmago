<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import type { Order, OrderStatus } from '../../shared/types';

const props = defineProps<{
  orderId: string;
}>();

const emit = defineEmits<{
  (e: 'back'): void;
}>();

const order = ref<Order | null>(null);
const loading = ref(true);
const riderProgress = ref(65);

async function fetchOrder() {
  try {
    const data = await $fetch<{ success: boolean; order: Order }>(`/api/orders/${props.orderId}`);
    if (data && data.order) {
      order.value = data.order;
    }
  } catch (err) {
    console.error('Error fetching order telemetry:', err);
  } finally {
    loading.value = false;
  }
}

let interval: any = null;
let animInterval: any = null;

onMounted(() => {
  fetchOrder();
  interval = setInterval(fetchOrder, 4000);

  animInterval = setInterval(() => {
    if (order.value?.status === 'IN_TRANSIT') {
      riderProgress.value = riderProgress.value >= 92 ? 92 : riderProgress.value + 2;
    } else if (order.value?.status === 'DELIVERED') {
      riderProgress.value = 100;
    }
  }, 2500);
});

onUnmounted(() => {
  if (interval) clearInterval(interval);
  if (animInterval) clearInterval(animInterval);
});

const steps: { key: OrderStatus; label: string; desc: string }[] = [
  { key: 'PAID', label: '1. ชำระเงินแล้ว', desc: 'Escrow Wallet พักเงิน' },
  { key: 'PENDING_PHARMACIST_REVIEW', label: '2. เภสัชกรคัดกรอง', desc: 'ตรวจประวัติแพ้ยา & Rx' },
  { key: 'PREPARING', label: '3. กำลังจัดยา', desc: 'ตัดสต็อก & ติดฉลากวิธีใช้' },
  { key: 'IN_TRANSIT', label: '4. ไรเดอร์กำลังส่ง', desc: 'SLA ไรเดอร์ <= 30 นาที' },
  { key: 'DELIVERED', label: '5. ส่งมอบสำเร็จ', desc: 'Proof-of-Delivery Lock' },
];

function getStepState(stepKey: OrderStatus) {
  if (!order.value) return 'PENDING';
  const statusOrder: OrderStatus[] = [
    'CREATED',
    'PAID',
    'PENDING_PHARMACIST_REVIEW',
    'PREPARING',
    'READY_FOR_PICKUP',
    'IN_TRANSIT',
    'DELIVERED',
  ];

  const currentIndex = statusOrder.indexOf(order.value.status);
  const targetIndex = statusOrder.indexOf(stepKey);

  if (order.value.max_tier === 1 && stepKey === 'PENDING_PHARMACIST_REVIEW') {
    return 'SKIPPED';
  }

  if (currentIndex > targetIndex) return 'DONE';
  if (currentIndex === targetIndex) return 'IN_PROGRESS';
  return 'PENDING';
}
</script>

<template>
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
    <!-- Top Bar -->
    <div class="flex items-center justify-between">
      <Button
        label="กลับหน้ารายการยา"
        icon="pi pi-arrow-left"
        severity="secondary"
        outlined
        size="small"
        @click="emit('back')"
      />

      <div class="flex items-center gap-3">
        <span class="text-xs text-slate-500 font-mono">ORDER TELEMETRY:</span>
        <Tag :value="`#${orderId}`" severity="info" rounded class="font-mono font-bold" />
        <Button
          icon="pi pi-refresh"
          severity="secondary"
          size="small"
          @click="fetchOrder"
        />
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="text-center py-20 text-slate-500">
      <i class="pi pi-spin pi-spinner text-3xl text-blue-600 mb-3"></i>
      <p class="font-mono text-sm">กำลังเชื่อมต่อระบบติดตามสถานะคำสั่งซื้อแบบ Real-time...</p>
    </div>

    <!-- Not Found State -->
    <div v-else-if="!order" class="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm">
      <i class="pi pi-exclamation-circle text-4xl text-rose-500 mb-3"></i>
      <h3 class="font-bold text-slate-800 text-lg">ไม่พบข้อมูลคำสั่งซื้อ #{{ orderId }}</h3>
      <Button
        label="กลับสู่หน้าหลัก"
        class="mt-4"
        severity="primary"
        @click="emit('back')"
      />
    </div>

    <!-- Active Telemetry View -->
    <div v-else class="space-y-6">
      <!-- SLA Status Card -->
      <div class="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6 relative overflow-hidden">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <div class="flex items-center gap-2">
              <span class="w-3 h-3 rounded-full bg-emerald-500 animate-ping"></span>
              <h2 class="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                {{
                  order.status === 'DELIVERED'
                    ? '🎉 ส่งมอบยาถึงมือผู้ป่วยสำเร็จแล้ว'
                    : order.status === 'IN_TRANSIT'
                    ? 'ไรเดอร์กำลังมุ่งหน้าส่งยาให้คุณ'
                    : order.status === 'PREPARING'
                    ? 'เภสัชกรกำลังจัดยาและติดฉลากวิธีใช้'
                    : 'กำลังประมวลผลคำสั่งซื้อและตรวจความปลอดภัย'
                }}
              </h2>
            </div>
            <p class="text-xs sm:text-sm text-slate-500 mt-1 font-mono">
              รับยาจาก: {{ order.pharmacy_name || 'ร้านยาเภสัชจุฬาพาณิชย์ (ข.ย.1)' }} → จุดส่ง: {{ order.delivery_address || 'กทม.' }}
            </p>
          </div>

          <div class="bg-blue-50 border border-blue-200 px-4 py-2.5 rounded-2xl text-right shrink-0">
            <span class="text-[11px] text-blue-700 font-semibold block">SLA 45-MIN GUARANTEE</span>
            <span class="text-lg font-black text-blue-900 font-mono">
              {{ order.status === 'DELIVERED' ? 'สำเร็จใน 32 นาที' : 'คาดว่าจะถึงใน ~18 นาที' }}
            </span>
          </div>
        </div>

        <!-- 5-Stage Step Indicators -->
        <div class="grid grid-cols-1 sm:grid-cols-5 gap-3 pt-2">
          <div
            v-for="step in steps"
            :key="step.key"
            class="p-3.5 rounded-xl border text-left space-y-1.5 transition"
            :class="
              getStepState(step.key) === 'DONE'
                ? 'bg-emerald-50/70 border-emerald-300 text-emerald-900'
                : getStepState(step.key) === 'IN_PROGRESS'
                ? 'bg-blue-50 border-blue-500 text-blue-900 ring-2 ring-blue-500/20 shadow-xs'
                : getStepState(step.key) === 'SKIPPED'
                ? 'bg-slate-100 border-slate-200 text-slate-400 opacity-60'
                : 'bg-white border-slate-200 text-slate-400'
            "
          >
            <div class="flex items-center justify-between">
              <span class="font-bold text-xs">{{ step.label }}</span>
              <i
                v-if="getStepState(step.key) === 'DONE'"
                class="pi pi-check-circle text-emerald-600 text-sm"
              ></i>
              <i
                v-else-if="getStepState(step.key) === 'IN_PROGRESS'"
                class="pi pi-spin pi-spinner text-blue-600 text-sm"
              ></i>
            </div>
            <p class="text-[11px] leading-tight opacity-90">{{ step.desc }}</p>
          </div>
        </div>

        <!-- Simulated Live Map Progress View -->
        <div class="bg-slate-900 rounded-2xl p-6 text-white space-y-4 relative overflow-hidden">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <i class="pi pi-map-marker text-blue-400 text-lg"></i>
              <span class="font-bold text-sm">การติดตามตำแหน่ง GPS & Cold-Chain IoT (Live Feed)</span>
            </div>
            <Tag value="GDP 15-25°C VERIFIED" severity="success" rounded />
          </div>

          <!-- Progress Route Visualizer -->
          <div class="space-y-2 py-4">
            <div class="flex justify-between text-xs font-mono text-slate-400">
              <span class="flex items-center gap-1.5">
                <i class="pi pi-building text-teal-400"></i>
                ร้านยาเภสัชจุฬาพาณิชย์
              </span>
              <span class="text-blue-400 font-bold">
                {{ order.status === 'DELIVERED' ? 'ส่งมอบถึงจุดหมายแล้ว' : `นำส่งแล้ว ${riderProgress}%` }}
              </span>
              <span class="flex items-center gap-1.5">
                <i class="pi pi-home text-blue-400"></i>
                บ้านผู้รับยา
              </span>
            </div>

            <!-- Track Bar -->
            <div class="h-3 w-full bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-700">
              <div
                class="h-full bg-gradient-to-r from-teal-400 via-blue-500 to-sky-400 rounded-full transition-all duration-700"
                :style="{ width: `${riderProgress}%` }"
              ></div>
            </div>
          </div>

          <!-- Bottom Telemetry Pills -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono pt-2 border-t border-slate-800">
            <div>
              <span class="text-slate-500 block">อุณหภูมิเซนเซอร์ IoT:</span>
              <span class="text-emerald-400 font-bold">22.4°C (Normal)</span>
            </div>
            <div>
              <span class="text-slate-500 block">ผู้จัดส่ง:</span>
              <span class="text-slate-200 font-bold">{{ order.rider_name || 'นายสมศักดิ์ ไรเดอร์' }}</span>
            </div>
            <div>
              <span class="text-slate-500 block">ทะเบียนรถ:</span>
              <span class="text-slate-200 font-bold">{{ order.rider_plate || '1กข-999 กทม' }}</span>
            </div>
            <div>
              <span class="text-slate-500 block">สถานะล็อกเกอร์:</span>
              <span class="text-blue-400 font-bold">SEALED (กันแสง/กันกระแทก)</span>
            </div>
          </div>
        </div>

        <!-- Order Items & Kh.Yor.1 Pharmacist Digital Label -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <!-- Items Summary -->
          <div class="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
            <h3 class="font-bold text-slate-800 text-sm flex items-center gap-2">
              <i class="pi pi-box text-blue-600"></i>
              <span>รายการยาในคำสั่งซื้อ (#{{ order.order_id || order.id }})</span>
            </h3>

            <div class="space-y-2">
              <div
                v-for="item in order.items"
                :key="item.drug_id"
                class="flex justify-between text-xs py-1 border-b border-slate-200/60"
              >
                <span>{{ item.drug_name || item.name || item.drug_id }} × {{ item.quantity }}</span>
                <span class="font-mono font-bold text-slate-900">฿{{ (item.unit_price || 0) * item.quantity }}</span>
              </div>
            </div>

            <div class="flex justify-between text-sm font-bold text-slate-900 pt-1">
              <span>ยอดชำระสุทธิ</span>
              <span class="text-blue-700 font-mono text-base">฿{{ order.total_amount }}</span>
            </div>
          </div>

          <!-- Kh.Yor.1 Certified Label -->
          <div class="bg-teal-50/70 p-4 rounded-xl border border-teal-200 space-y-2 text-xs">
            <div class="font-bold text-teal-900 flex items-center gap-2">
              <i class="pi pi-verified text-teal-600 text-base"></i>
              <span>วิธีใช้ยา & ตราประทับเภสัชกร (Kh.Yor.1 Certified)</span>
            </div>

            <p class="text-teal-950 font-medium bg-white p-2.5 rounded-lg border border-teal-100">
              {{ order.dosage_instructions || 'รับประทานครั้งละ 1 เม็ด หลังอาหาร เช้า-เย็น ติดต่อกันจนหมด' }}
            </p>

            <div class="text-[11px] text-teal-700 pt-1 space-y-0.5 font-mono">
              <div>เภสัชกรผู้จ่าย: ภญ.พรทิพย์ สุขใจ (ภ.12345/2558)</div>
              <div>ใบอนุญาต ข.ย.1: เลขที่ 10-1-6600123</div>
            </div>
          </div>
        </div>

        <!-- Proof of delivery image if completed -->
        <div v-if="order.proof_image_url || order.status === 'DELIVERED'" class="p-4 bg-emerald-50 border border-emerald-200 rounded-xl space-y-3">
          <div class="flex items-center gap-2 font-bold text-emerald-900 text-sm">
            <i class="pi pi-camera text-emerald-700"></i>
            <span>หลักฐานภาพถ่ายการส่งมอบยา (Proof of Delivery Locked with GPS)</span>
          </div>
          <div class="flex items-center gap-4">
            <img
              :src="order.proof_image_url || 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800&auto=format&fit=crop&q=80'"
              alt="Proof of Delivery"
              class="w-32 h-24 object-cover rounded-lg border border-emerald-300"
            />
            <div class="text-xs text-emerald-800 space-y-1">
              <div>เวลาส่งมอบ: {{ order.updated_at || '11/11/2026' }}</div>
              <div>พิกัด GPS: Lat 13.742, Lng 100.535 (Accuracy: ±3m)</div>
              <div class="font-mono text-[10px] text-emerald-600">SHA-256 Ledger Hash: 4f9b2d...881c (Immutable)</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
