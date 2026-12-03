<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import type { Order } from '../../shared/types';
import { useSwal } from '../composables/useSwal';

const { alertSuccess, alertError } = useSwal();

const emit = defineEmits<{
  (e: 'logout'): void;
}>();

const orders = ref<Order[]>([]);
const loading = ref(true);
const activeJob = ref<Order | null>(null);
const riderStatus = ref<'AVAILABLE' | 'OFFLINE'>('AVAILABLE');
const proofImage = ref<string | null>(null);
const isDelivering = ref(false);

async function fetchRiderOrders() {
  try {
    const data = await $fetch<{ success: boolean; orders: Order[] }>('/api/orders?role=RIDER');
    orders.value = data.orders || [];

    const inTransit = data.orders?.find(
      (o: any) => o.status === 'IN_TRANSIT' || o.status === 'READY_FOR_PICKUP'
    );
    if (inTransit && !activeJob.value && inTransit.status === 'IN_TRANSIT') {
      activeJob.value = inTransit;
    }
  } catch (err) {
    console.error('Error fetching rider orders:', err);
  } finally {
    loading.value = false;
  }
}

let interval: any = null;
onMounted(() => {
  fetchRiderOrders();
  interval = setInterval(fetchRiderOrders, 5000);
});

onUnmounted(() => {
  if (interval) clearInterval(interval);
});

async function handleAcceptJob(orderId: string) {
  try {
    const res = await $fetch<{ success: boolean; order: Order }>(`/api/orders/${orderId}`, {
      method: 'PATCH',
      body: {
        action: 'RIDER_ACCEPT',
        rider_id: 'rider-01',
      },
    });

    activeJob.value = res.order;
    await fetchRiderOrders();
    await alertSuccess('รับงานจัดส่งสำเร็จ!', 'มุ่งหน้าไปยังร้านยาเพื่อรับกล่องพัสดุปิดผนึก');
  } catch (err: any) {
    await alertError('เกิดข้อผิดพลาด', err?.data?.message || err.message);
  }
}

async function handleCompleteDelivery() {
  if (!activeJob.value) return;
  const targetId = activeJob.value.order_id || activeJob.value.id;
  isDelivering.value = true;
  try {
    const sampleProof =
      proofImage.value ||
      'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800&auto=format&fit=crop&q=80';

    const res = await $fetch<{ success: boolean }>(`/api/orders/${targetId}`, {
      method: 'PATCH',
      body: {
        action: 'DELIVER',
        rider_id: 'rider-01',
        proof_image_url: sampleProof,
      },
    });

    if (res && res.success) {
      await alertSuccess('ส่งมอบยาสำเร็จ!', 'ระบบปลดล็อกเงิน Escrow และเพิ่มรายได้เข้ากระเป๋าของคุณแล้ว 🎉');
      activeJob.value = null;
      proofImage.value = null;
      await fetchRiderOrders();
    }
  } catch (err: any) {
    await alertError('เกิดข้อผิดพลาด', err?.data?.message || err.message);
  } finally {
    isDelivering.value = false;
  }
}

</script>

<template>
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
    <!-- Rider Profile Card -->
    <div class="bg-gradient-to-r from-sky-50/80 via-white to-blue-50/50 rounded-2xl p-6 border border-blue-100 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div class="flex items-center gap-4 min-w-0">
        <div class="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-xs shrink-0">
          <i class="pi pi-compass text-2xl"></i>
        </div>
        <div class="min-w-0">
          <div class="flex items-center gap-2.5 flex-wrap">
            <h1 class="text-xl font-bold text-slate-900 tracking-tight">นายสมศักดิ์ ไรเดอร์</h1>
            <Tag value="GDP Medical Courier" severity="info" rounded class="text-xs font-mono" />
          </div>
          <p class="text-xs text-slate-500 mt-1 flex items-center gap-2 flex-wrap">
            <span>จักรยานยนต์: 1กข-999 กทม</span>
            <span class="text-slate-300">•</span>
            <span>กล่องควบคุมอุณหภูมิ IoT 15-25°C</span>
            <span class="text-slate-300">•</span>
            <span class="inline-flex items-center gap-1 text-emerald-600 font-medium">
              <i class="pi pi-check-circle text-xs"></i> ผ่านการตรวจสอบประวัติอาชญากรรม (KYC)
            </span>
          </p>
        </div>
      </div>

      <div class="flex items-center gap-2.5 shrink-0 flex-wrap">
        <Button
          :severity="riderStatus === 'AVAILABLE' ? 'success' : 'secondary'"
          :label="riderStatus === 'AVAILABLE' ? 'พร้อมรับงานด่วน' : 'หยุดรับงาน (Offline)'"
          icon="pi pi-circle-fill"
          size="small"
          class="font-medium"
          @click="riderStatus = riderStatus === 'AVAILABLE' ? 'OFFLINE' : 'AVAILABLE'"
        />
        <Button
          severity="secondary"
          variant="outlined"
          size="small"
          icon="pi pi-refresh"
          aria-label="รีเฟรชข้อมูล"
          @click="fetchRiderOrders"
        />
      </div>
    </div>

    <!-- Active Delivery Job Console -->
    <div
      v-if="activeJob"
      class="bg-white rounded-2xl p-6 border-2 border-teal-500/60 shadow-md space-y-5"
    >
      <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <div class="flex items-center gap-2">
            <Tag value="กำลังดำเนินการจัดส่ง (In Transit)" severity="primary" rounded />
            <span class="text-sm font-mono font-bold text-slate-900">
              Order #{{ activeJob.order_id || activeJob.id }}
            </span>
          </div>
          <h2 class="text-lg font-bold text-slate-900 mt-1">
            ค่าจัดส่งด่วน: <span class="text-emerald-600 font-mono">฿65.00</span> • SLA จัดส่งภายใน 45 นาที
          </h2>
        </div>

        <div class="text-right sm:border-l sm:border-slate-100 sm:pl-4">
          <span class="text-xs text-slate-400">เป้าหมายเวลา:</span>
          <p class="text-sm font-bold text-rose-600 flex items-center justify-end gap-1.5 font-mono">
            <i class="pi pi-clock"></i>
            <span>เหลือเวลา 22:30 นาที</span>
          </p>
        </div>
      </div>

      <!-- Route Milestones -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div class="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <i class="pi pi-building text-teal-700"></i>
              จุดรับพัสดุยา (ข.ย.1):
            </span>
            <span class="text-xs text-teal-700 font-semibold cursor-pointer">
              <i class="pi pi-map-marker"></i> ถ.พระราม 1
            </span>
          </div>
          <p class="text-sm font-bold text-slate-900">{{ activeJob.pharmacy_name || 'ร้านยาเภสัชจุฬาพาณิชย์' }}</p>
          <p class="text-xs text-slate-500">ตรวจสอบซีลพัสดุปิดผนึกและฉลากยามาตรฐาน อย.</p>
        </div>

        <div class="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <i class="pi pi-home text-blue-700"></i>
              จุดส่งมอบ (ผู้ป่วย/ผู้รับ):
            </span>
            <span class="text-xs text-blue-700 font-semibold cursor-pointer">
              <i class="pi pi-phone"></i> โทรหาผู้รับ
            </span>
          </div>
          <p class="text-sm font-bold text-slate-900">{{ activeJob.customer_name || 'นายสมชาย ใจดี' }}</p>
          <p class="text-xs text-slate-500 truncate">{{ activeJob.delivery_address || '123/45 ถนนสุขุมวิท ซอย 22' }}</p>
        </div>
      </div>

      <!-- GDP Quality & IoT Sensor Check -->
      <div class="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs space-y-2">
        <p class="font-bold text-slate-800">การควบคุมคุณภาพการขนส่งเวชภัณฑ์ (GDP Guidelines):</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-600">
          <div class="flex items-center gap-2">
            <i class="pi pi-check-circle text-teal-600 text-base"></i>
            <span>พัสดุยาบรรจุในซองซีลกันแสง ปิดผนึกสมบูรณ์</span>
          </div>
          <div class="flex items-center gap-2">
            <i class="pi pi-gauge text-blue-600 text-base"></i>
            <span>อุณหภูมิกล่องเก็บยา IoT: <strong>22.5°C</strong> (เกณฑ์มาตรฐาน 15-25°C)</span>
          </div>
        </div>
      </div>

      <!-- Proof of Delivery (PoD) Section -->
      <div class="bg-amber-50/70 border border-amber-200 rounded-xl p-4 space-y-3">
        <div class="flex items-center justify-between">
          <h4 class="text-xs font-bold text-amber-900 flex items-center gap-1.5">
            <i class="pi pi-camera text-amber-700"></i>
            ถ่ายภาพหลักฐานการส่งมอบ (Proof-of-Delivery with GPS Lock)
          </h4>
          <span class="text-[10px] text-amber-800 font-mono">ระยะห่าง &lt; 50 ม.</span>
        </div>
        <p class="text-xs text-amber-800 leading-relaxed">
          ตามข้อกำหนดมาตรฐาน อย. ไรเดอร์ต้องบันทึกภาพถ่ายการส่งมอบยาถึงมือผู้ป่วยหรือจุดรับที่ปลอดภัยพร้อมพิกัด GPS
        </p>

        <div class="flex flex-wrap items-center gap-3 pt-1">
          <Button
            label="ถ่ายภาพส่งมอบยา (Capture Delivery Photo)"
            icon="pi pi-camera"
            severity="secondary"
            size="small"
            @click="
              proofImage = 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800&auto=format&fit=crop&q=80'
            "
          />

          <span v-if="proofImage" class="text-xs font-semibold text-teal-800 flex items-center gap-1">
            <i class="pi pi-check-circle text-teal-700"></i>
            บันทึกภาพถ่ายและพิกัดสำเร็จ (Tamper-proof Logged)
          </span>
        </div>
      </div>

      <!-- Complete Delivery Action -->
      <div>
        <Button
          severity="primary"
          class="w-full py-3.5 font-bold text-sm"
          label="ยืนยันการส่งมอบยาเรียบร้อย (Mark as DELIVERED & Release Escrow)"
          icon="pi pi-check-circle"
          :loading="isDelivering"
          @click="handleCompleteDelivery"
        />
      </div>
    </div>

    <!-- Available Jobs Queue -->
    <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
      <div class="flex items-center justify-between border-b border-slate-100 pb-3">
        <div>
          <h2 class="text-base font-bold text-slate-900">
            งานจัดส่งยาที่รอไรเดอร์รับงาน (Available Dispatch Jobs)
          </h2>
          <p class="text-xs text-slate-500">ระบบกระจายงานตามพิกัดร้านยาในรัศมี 2 กม.</p>
        </div>
        <Button
          severity="secondary"
          size="small"
          icon="pi pi-refresh"
          @click="fetchRiderOrders"
        />
      </div>

      <div
        v-if="orders.filter((o) => o.status === 'READY_FOR_PICKUP').length === 0"
        class="py-12 text-center text-slate-400 text-xs space-y-2"
      >
        <i class="pi pi-inbox text-4xl text-slate-300"></i>
        <p class="text-slate-600 font-medium">ขณะนี้ไม่มีคำสั่งซื้อที่รอรับงาน</p>
        <p class="text-slate-400">เมื่อเภสัชกรเตรียมยาและกด "เรียกไรเดอร์ด่วน" รายการจะปรากฏที่นี่ทันที</p>
      </div>

      <div v-else class="space-y-3">
        <div
          v-for="order in orders.filter((o) => o.status === 'READY_FOR_PICKUP')"
          :key="order.order_id || order.id"
          class="p-4 bg-slate-50 rounded-xl border border-slate-200 hover:border-teal-400 transition flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div class="space-y-1">
            <div class="flex items-center gap-2">
              <span class="font-mono font-bold text-sm text-slate-900">
                #{{ order.order_id || order.id }}
              </span>
              <Tag value="พร้อมรับยา (Ready)" severity="success" rounded />
              <span class="text-xs text-emerald-600 font-bold font-mono">฿65 ค่าส่ง</span>
            </div>
            <p class="text-xs text-slate-600">
              รับจาก: <strong>{{ order.pharmacy_name || 'ร้านยาเภสัชจุฬาพาณิชย์' }}</strong> → ส่ง: {{ order.delivery_address || 'กทม.' }}
            </p>
            <p class="text-[11px] text-slate-400 font-mono">
              SLA 45 นาที • พัสดุควบคุมอุณหภูมิ 15-25°C
            </p>
          </div>

          <Button
            label="รับงานจัดส่งนี้ (Accept Job)"
            icon="pi pi-check"
            severity="success"
            size="small"
            @click="handleAcceptJob(order.order_id || order.id)"
          />
        </div>
      </div>
    </div>
  </div>
</template>
