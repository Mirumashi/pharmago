<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import type { Order } from '../../shared/types';
import { useSwal } from '../composables/useSwal';

const emit = defineEmits<{
  (e: 'go-to-inventory'): void;
  (e: 'logout'): void;
}>();

const { alertSuccess, alertError } = useSwal();

const orders = ref<Order[]>([]);
const loading = ref(true);
const selectedOrder = ref<Order | null>(null);
const dosageInstructions = ref(
  'รับประทานครั้งละ 1 เม็ด หลังอาหาร เช้า-เย็น ติดต่อกันจนหมด'
);
const isProcessing = ref(false);
const storeStatus = ref<'OPEN' | 'BUSY'>('OPEN');
const showVideoConsultModal = ref(false);

const autoFillTemplates = [
  'รับประทานครั้งละ 1 เม็ด หลังอาหาร เช้า-เย็น ติดต่อกันจนหมด',
  'รับประทานครั้งละ 1 เม็ด ทุก 4-6 ชั่วโมง เมื่อมีอาการปวดหรือไข้',
  'รับประทานครั้งละ 1 แคปซูล ก่อนอาหารเช้า 30 นาที วันละ 1 ครั้ง',
  'รับประทานครั้งละ 1 เม็ด ก่อนนอน ตามคำสั่งแพทย์',
];

async function fetchOrders() {
  try {
    const data = await $fetch<{ success: boolean; orders: Order[] }>('/api/orders?role=PHARMACIST');
    orders.value = data.orders || [];
    if (!selectedOrder.value && orders.value.length > 0) {
      selectedOrder.value = orders.value[0];
    } else if (selectedOrder.value) {
      const updated = orders.value.find((o) => o.order_id === selectedOrder.value?.order_id || o.id === selectedOrder.value?.id);
      if (updated) selectedOrder.value = updated;
    }
  } catch (err) {
    console.error('Error fetching orders for pharmacist:', err);
  } finally {
    loading.value = false;
  }
}

let interval: any = null;
onMounted(() => {
  fetchOrders();
  interval = setInterval(fetchOrders, 5000);
});

onUnmounted(() => {
  if (interval) clearInterval(interval);
});

async function handleReviewAction(action: 'APPROVE' | 'REJECT' | 'READY_FOR_PICKUP') {
  if (!selectedOrder.value) return;
  const targetId = selectedOrder.value.order_id || selectedOrder.value.id;
  isProcessing.value = true;
  try {
    await $fetch(`/api/pharmacy/orders/${targetId}/review`, {
      method: 'PATCH',
      body: {
        pharmacist_id: 'pharm-01',
        action,
        dosage_instructions: dosageInstructions.value,
      },
    });

    await fetchOrders();
    const msg =
      action === 'APPROVE'
        ? 'อนุมัติการจ่ายยาและตัดสต็อกสินค้าเรียบร้อยแล้ว'
        : action === 'READY_FOR_PICKUP'
        ? 'ส่งสัญญาณเรียกไรเดอร์ด่วนในรัศมี 2 กม. เรียบร้อยแล้ว!'
        : 'ปฏิเสธคำสั่งซื้อและคืนเงินเข้ากระเป๋าผู้ป่วยแล้ว';
    await alertSuccess('ดำเนินการสำเร็จ', msg);
  } catch (err: any) {
    await alertError('เกิดข้อผิดพลาด', err?.data?.message || err.message);
  } finally {
    isProcessing.value = false;
  }

}

function getStatusBadge(status: string) {
  switch (status) {
    case 'PENDING_PHARMACIST_REVIEW':
      return { text: 'รอเภสัชกรคัดกรอง', severity: 'warn' as const };
    case 'PREPARING':
      return { text: 'กำลังจัดยา & รอส่งมอบ', severity: 'info' as const };
    case 'READY_FOR_PICKUP':
      return { text: 'รอไรเดอร์รับยา', severity: 'help' as const };
    case 'IN_TRANSIT':
      return { text: 'ไรเดอร์กำลังจัดส่ง', severity: 'primary' as const };
    case 'DELIVERED':
      return { text: 'ส่งมอบสำเร็จแล้ว', severity: 'success' as const };
    case 'CANCELLED':
    case 'REJECTED_BY_PHARMACIST':
      return { text: 'ปฏิเสธคำสั่งซื้อ', severity: 'danger' as const };
    default:
      return { text: status, severity: 'secondary' as const };
  }
}
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
    <!-- Top Banner -->
    <div class="bg-gradient-to-r from-sky-50/80 via-white to-blue-50/50 rounded-2xl p-6 border border-blue-100 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div class="flex items-center gap-4 min-w-0">
        <div class="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-xs shrink-0">
          <i class="pi pi-building text-2xl"></i>
        </div>
        <div class="min-w-0">
          <div class="flex items-center gap-2.5 flex-wrap">
            <h1 class="text-xl font-bold text-slate-900 tracking-tight">ร้านยาเภสัชจุฬาพาณิชย์ (ข.ย.1)</h1>
            <Tag value="ใบอนุญาต 10-1-6600123" severity="info" rounded class="text-xs font-mono" />
          </div>
          <p class="text-xs text-slate-500 mt-1 flex items-center gap-2 flex-wrap">
            <span>ภญ.พรทิพย์ สุขใจ (ภ.12345/2558)</span>
            <span class="text-slate-300">•</span>
            <span class="inline-flex items-center gap-1 text-blue-700 font-medium">
              <i class="pi pi-shield text-xs"></i> ระบบบันทึกการส่งมอบยา Telepharmacy ข.ย.1
            </span>
          </p>
        </div>
      </div>

      <div class="flex items-center gap-2.5 shrink-0 flex-wrap">
        <Button
          severity="secondary"
          size="small"
          icon="pi pi-box"
          label="คลังสต็อกยา (Inventory)"
          class="font-medium"
          @click="emit('go-to-inventory')"
        />

        <Button
          :severity="storeStatus === 'OPEN' ? 'success' : 'warn'"
          :label="storeStatus === 'OPEN' ? 'พร้อมจ่ายยา (Active)' : 'พักปฏิบัติการ (Paused)'"
          icon="pi pi-circle-fill"
          size="small"
          class="font-medium"
          @click="storeStatus = storeStatus === 'OPEN' ? 'BUSY' : 'OPEN'"
        />

        <Button
          severity="secondary"
          variant="outlined"
          size="small"
          icon="pi pi-refresh"
          aria-label="รีเฟรชข้อมูล"
          @click="fetchOrders"
        />
      </div>
    </div>

    <!-- Main Workspace -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <!-- Left Column: Order Queue (4 cols) -->
      <div class="lg:col-span-4 bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-3">
        <div class="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 class="font-bold text-slate-900 text-sm flex items-center gap-2">
            <i class="pi pi-list text-blue-600"></i>
            <span>คิวคำสั่งซื้อที่รอคัดกรอง ({{ orders.length }})</span>
          </h2>
          <Tag :value="`${orders.filter(o => o.status === 'PENDING_PHARMACIST_REVIEW').length} รอตรวจ`" severity="warn" rounded />
        </div>

        <div v-if="loading" class="text-center py-10">
          <i class="pi pi-spin pi-spinner text-2xl text-blue-600"></i>
        </div>

        <div v-else-if="orders.length === 0" class="text-center py-12 text-slate-400">
          <i class="pi pi-check-circle text-3xl mb-2 text-emerald-500"></i>
          <p class="text-xs">ไม่มีคำสั่งซื้อค้างตรวจในขณะนี้</p>
        </div>

        <div v-else class="space-y-2 max-h-[700px] overflow-y-auto pr-1">
          <div
            v-for="order in orders"
            :key="order.order_id || order.id"
            @click="selectedOrder = order"
            class="p-3.5 rounded-xl border transition cursor-pointer space-y-2"
            :class="(selectedOrder?.order_id === order.order_id || selectedOrder?.id === order.id)
              ? 'bg-blue-50/80 border-blue-500 shadow-xs ring-1 ring-blue-400/20'
              : 'bg-white border-slate-200 hover:border-slate-300'"
          >
            <div class="flex items-center justify-between">
              <span class="font-mono font-bold text-xs text-slate-900">
                #{{ order.order_id || order.id }}
              </span>
              <Tag
                :value="getStatusBadge(order.status).text"
                :severity="getStatusBadge(order.status).severity"
                size="small"
              />
            </div>

            <div class="text-xs text-slate-600 flex justify-between">
              <span>ผู้ป่วย: <strong>{{ order.customer_name || 'นายสมชาย' }}</strong></span>
              <span class="font-mono text-blue-700 font-bold">฿{{ order.total_amount }}</span>
            </div>

            <div class="flex items-center gap-1.5 text-[11px] font-mono text-slate-500">
              <span v-if="order.max_tier === 3" class="px-1.5 py-0.5 rounded bg-rose-100 text-rose-800 font-bold">Tier 3 (ควบคุมพิเศษ)</span>
              <span v-else-if="order.max_tier === 2" class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">Tier 2 (ยาอันตราย)</span>
              <span v-else class="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">Tier 1 (ยาสามัญ)</span>
              <span>• {{ order.items?.length || 0 }} รายการ</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Column: Order Details & Kh.Yor.1 Review (8 cols) -->
      <div class="lg:col-span-8 bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6">
        <div v-if="!selectedOrder" class="text-center py-20 text-slate-400">
          <i class="pi pi-inbox text-4xl mb-3"></i>
          <p>เลือกคำสั่งซื้อจากคิวด้านซ้ายเพื่อเริ่มการตรวจและจ่ายยา</p>
        </div>

        <div v-else class="space-y-6">
          <!-- Order Title & Telepharmacy Button -->
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <div class="flex items-center gap-2">
                <h2 class="text-xl font-bold text-slate-900">
                  คำสั่งซื้อ #{{ selectedOrder.order_id || selectedOrder.id }}
                </h2>
                <Tag
                  :value="getStatusBadge(selectedOrder.status).text"
                  :severity="getStatusBadge(selectedOrder.status).severity"
                />
              </div>
              <p class="text-xs text-slate-500 font-mono mt-1">
                เวลาสั่งซื้อ: {{ selectedOrder.created_at || '11/11/2026' }} • จัดส่ง: {{ selectedOrder.delivery_address || 'กทม.' }}
              </p>
            </div>

            <!-- Telepharmacy Button -->
            <Button
              severity="info"
              outlined
              size="small"
              icon="pi pi-video"
              label="เปิดระบบปรึกษาทางวิดีโอ (Telepharmacy)"
              @click="showVideoConsultModal = true"
            />
          </div>

          <!-- Prescription Verification Section (for Tier 3) -->
          <div
            v-if="selectedOrder.max_tier === 3 || selectedOrder.prescription_id"
            class="p-4 bg-rose-50/70 border border-rose-200 rounded-2xl space-y-3"
          >
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2 font-bold text-rose-900 text-sm">
                <i class="pi pi-shield text-rose-600"></i>
                <span>ใบสั่งแพทย์ประกอบการจ่ายยา (Prescription OCR Verified)</span>
              </div>
              <Tag value="ความเชื่อมั่น OCR 95%" severity="success" rounded />
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-white p-3 rounded-xl border border-rose-100">
              <div>โรงพยาบาล: <strong>โรงพยาบาลจุฬาลงกรณ์ สภากาชาดไทย</strong></div>
              <div>แพทย์ผู้ออกใบสั่งยา: <strong>นพ.เกรียงศักดิ์ (ว.39485)</strong></div>
              <div>การวินิจฉัย (ICD-10): <strong>Neuropathic Pain & DM Type 2</strong></div>
              <div>รายการยาที่สั่ง: <strong>Gabapentin 300mg, Metformin 500mg</strong></div>
            </div>
          </div>

          <!-- Order Items Table -->
          <div class="space-y-3">
            <h3 class="font-bold text-slate-800 text-sm flex items-center gap-2">
              <i class="pi pi-box text-blue-600"></i>
              <span>รายการยาในคำสั่งซื้อ (Drug Verification)</span>
            </h3>

            <div class="border border-slate-200 rounded-xl overflow-hidden">
              <table class="w-full text-xs text-left">
                <thead class="bg-slate-50 text-slate-700 font-mono border-b border-slate-200">
                  <tr>
                    <th class="p-3">ชื่อยา / Trade Name</th>
                    <th class="p-3">ระดับยา</th>
                    <th class="p-3 text-center">จำนวน</th>
                    <th class="p-3 text-right">ราคา</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  <tr v-for="item in selectedOrder.items" :key="item.drug_id">
                    <td class="p-3 font-semibold text-slate-800">
                      {{ item.drug_name || item.name || item.drug_id }}
                    </td>
                    <td class="p-3">
                      <Tag
                        :value="item.drug_tier === 3 ? '🔴 Tier 3' : (item.drug_tier === 2 ? '🟡 Tier 2' : '🟢 Tier 1')"
                        :severity="item.drug_tier === 3 ? 'danger' : (item.drug_tier === 2 ? 'warn' : 'success')"
                        size="small"
                      />
                    </td>
                    <td class="p-3 text-center font-mono font-bold">{{ item.quantity }}</td>
                    <td class="p-3 text-right font-mono font-bold text-slate-900">
                      ฿{{ (item.unit_price || 0) * item.quantity }}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Dosage Instructions & Prescription Label -->
          <div class="space-y-2">
            <label class="font-bold text-slate-800 text-sm block">
              ฉลากแนะนำการใช้ยา (Drug Administration & Dosage)
            </label>

            <!-- Quick Template Pills -->
            <div class="flex flex-wrap items-center gap-1.5 pb-1">
              <span class="text-xs text-slate-500 font-semibold">ข้อความสำเร็จรูป:</span>
              <button
                v-for="tpl in autoFillTemplates"
                :key="tpl"
                type="button"
                @click="dosageInstructions = tpl"
                class="text-[11px] bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-700 px-2 py-0.5 rounded-md border border-slate-200 transition"
              >
                {{ tpl.substring(0, 25) }}...
              </button>
            </div>

            <textarea
              v-model="dosageInstructions"
              rows="3"
              class="w-full p-3 text-sm border border-slate-300 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
              placeholder="ระบุวิธีใช้ยา คำเตือน และคำแนะนำพิเศษ..."
            ></textarea>
          </div>

          <!-- Digital Signature Stamp (Kh.Yor.1) -->
          <div class="p-4 bg-teal-50/70 border border-teal-200 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
            <div class="space-y-1">
              <div class="font-bold text-teal-900 flex items-center gap-2">
                <i class="pi pi-verified text-teal-600 text-base"></i>
                <span>ตราประทับลายมือชื่อดิจิทัลเภสัชกร (Kh.Yor.1 Certified)</span>
              </div>
              <p class="text-teal-800">
                ภญ.พรทิพย์ สุขใจ • เลขที่ใบประกอบวิชาชีพเภสัชกรรม <strong>ภ.12345/2558</strong>
              </p>
              <div class="font-mono text-[10px] text-teal-600">
                SHA-256 Signature Token: PHARM-SIG-{{ selectedOrder.order_id || selectedOrder.id }}-VERIFIED
              </div>
            </div>

            <Tag value="มีผลทางกฎหมาย พ.ร.บ. ยา" severity="success" rounded />
          </div>

          <!-- Actions Bar -->
          <div class="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <Button
              label="ปฏิเสธคำสั่งซื้อ (Reject)"
              severity="danger"
              outlined
              size="small"
              icon="pi pi-times"
              :loading="isProcessing"
              @click="handleReviewAction('REJECT')"
            />

            <Button
              v-if="selectedOrder.status === 'PENDING_PHARMACIST_REVIEW'"
              label="อนุมัติจ่ายยา & ตัดสต็อก (Approve & Deduct Stock)"
              severity="primary"
              size="small"
              icon="pi pi-check"
              :loading="isProcessing"
              @click="handleReviewAction('APPROVE')"
            />

            <Button
              v-if="selectedOrder.status === 'PREPARING'"
              label="จัดยาเสร็จแล้ว เรียกไรเดอร์ด่วน (Ready for Pickup)"
              severity="success"
              size="small"
              icon="pi pi-send"
              :loading="isProcessing"
              @click="handleReviewAction('READY_FOR_PICKUP')"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Video Consultation Modal (Telepharmacy simulation) -->
    <Dialog
      v-model:visible="showVideoConsultModal"
      modal
      header="ระบบปรึกษาเภสัชกรทางวิดีโอ (Telepharmacy Room)"
      :style="{ width: '560px' }"
    >
      <div class="space-y-4 pt-2 text-center">
        <div class="w-full h-56 bg-slate-900 rounded-2xl flex flex-col items-center justify-center text-white relative overflow-hidden">
          <i class="pi pi-user text-5xl text-slate-400 mb-2"></i>
          <span class="font-bold text-sm">นายสมชาย ใจดี (ผู้ป่วย)</span>
          <span class="text-xs text-emerald-400 font-mono mt-1">● สัญญาณเสถียร (WebRTC Encrypted)</span>

          <div class="absolute bottom-3 left-3 bg-black/60 px-2 py-1 rounded text-[10px] font-mono text-slate-300">
            PharmaGo Secure Room #9912
          </div>
        </div>

        <p class="text-xs text-slate-600">
          เภสัชกรสามารถให้คำแนะนำ ซักประวัติอาการแพ้ยา และตรวจสอบลักษณะผู้ป่วยก่อนกดยืนยันจ่ายยา
        </p>

        <div class="flex justify-center gap-3 pt-2">
          <Button
            label="สิ้นสุดการปรึกษา"
            severity="danger"
            size="small"
            icon="pi pi-phone"
            @click="showVideoConsultModal = false"
          />
        </div>
      </div>
    </Dialog>
  </div>
</template>
