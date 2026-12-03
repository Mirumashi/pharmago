<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue';
import type { Drug, Order, Prescription } from '../../shared/types';
import { useSwal } from '../composables/useSwal';

const props = defineProps<{
  activeTrackingOrderId?: string | null;
}>();

const emit = defineEmits<{
  (e: 'open-order-tracking', orderId: string): void;
  (e: 'update-cart-count', count: number): void;
  (e: 'logout'): void;
}>();

const { alertSuccess, alertError, toast } = useSwal();


const searchQuery = ref('');
const selectedCategory = ref<number | 'ALL'>('ALL');
const drugs = ref<Drug[]>([]);
const loading = ref(false);
const cart = ref<{ [drugId: string]: number }>({});
const showCartDrawer = ref(false);

// Prescription upload state
const prescription = ref<Prescription | null>(null);
const isUploadingRx = ref(false);
const showRxModal = ref(false);

// Allergy warning modal
const allergyWarning = ref<{
  drug: Drug;
  message: string;
} | null>(null);

// Checkout modal
const activeOrder = ref<Order | null>(null);
const showPaymentModal = ref(false);
const paymentTimer = ref(600); // 10 mins
let timerInterval: any = null;

// Registered patient allergies
const patientAllergies = ['Penicillin'];

const symptomPills = [
  'ปวดหัว ตัวร้อน',
  'เจ็บคอ มีเสมหะ',
  'ท้องเสีย ถ่ายเหลว',
  'กรดไหลย้อน แน่นท้อง',
  'ปวดเส้นประสาท',
  'ลดความดัน',
];

async function fetchDrugs(query = '') {
  loading.value = true;
  try {
    const data = await $fetch<{ success: boolean; drugs: Drug[] }>(
      `/api/drugs/search?q=${encodeURIComponent(query)}`
    );
    drugs.value = data.drugs || [];
  } catch (err) {
    console.error('Error fetching drugs:', err);
  } finally {
    loading.value = false;
  }
}

function onHeaderOpenCart() {
  showCartDrawer.value = true;
}

onMounted(() => {
  fetchDrugs('');
  if (typeof window !== 'undefined') {
    window.addEventListener('open-pharmago-cart', onHeaderOpenCart);
  }
});

// Watch for search query
watch(searchQuery, (newVal) => {
  fetchDrugs(newVal);
});

// Payment timer
watch(showPaymentModal, (open) => {
  if (open) {
    paymentTimer.value = 600;
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
      if (paymentTimer.value > 0) {
        paymentTimer.value--;
      } else {
        clearInterval(timerInterval);
      }
    }, 1000);
  } else if (timerInterval) {
    clearInterval(timerInterval);
  }
});

onUnmounted(() => {
  if (timerInterval) clearInterval(timerInterval);
  if (typeof window !== 'undefined') {
    window.removeEventListener('open-pharmago-cart', onHeaderOpenCart);
  }
});

const formattedTimer = computed(() => {
  const m = Math.floor(paymentTimer.value / 60);
  const s = paymentTimer.value % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
});

const filteredDrugs = computed(() => {
  if (selectedCategory.value === 'ALL') return drugs.value;
  return drugs.value.filter((d) => d.drug_tier === selectedCategory.value);
});

function handleAddToCart(drug: Drug, bypassWarning = false) {
  if (!bypassWarning && drug.allergy_group && patientAllergies.includes(drug.allergy_group)) {
    allergyWarning.value = {
      drug,
      message: `คุณมีประวัติแพ้ยาในกลุ่ม "${drug.allergy_group}" ซึ่งยานี้อาจทำให้เกิดอาการแพ้รุนแรง เช่น ผื่นคัน แน่นหน้าอก หรือภาวะช็อก!`,
    };
    return;
  }

  if (drug.drug_tier === 3 && !prescription.value) {
    showRxModal.value = true;
  }

  cart.value = {
    ...cart.value,
    [drug.drug_id]: (cart.value[drug.drug_id] || 0) + 1,
  };
  emit('update-cart-count', totalCartQty.value);
}

function handleUpdateQty(drugId: string, delta: number) {
  const current = cart.value[drugId] || 0;
  const next = current + delta;
  const copy = { ...cart.value };
  if (next <= 0) {
    delete copy[drugId];
  } else {
    copy[drugId] = next;
  }
  cart.value = copy;
  emit('update-cart-count', totalCartQty.value);
}

const cartItems = computed(() => {
  return Object.entries(cart.value)
    .map(([drugId, qty]) => {
      const drug = drugs.value.find((d) => d.drug_id === drugId);
      return drug ? { drug, qty } : null;
    })
    .filter(Boolean) as { drug: Drug; qty: number }[];
});

const totalCartQty = computed(() => {
  return Object.values(cart.value).reduce((sum, q) => sum + q, 0);
});

const cartTotal = computed(() => {
  return cartItems.value.reduce((sum, item) => sum + (item.drug.price || 0) * item.qty, 0);
});

const cartMaxTier = computed(() => {
  return cartItems.value.reduce((max, item) => Math.max(max, item.drug.drug_tier), 1);
});

async function handleSimulatePrescriptionUpload() {
  isUploadingRx.value = true;
  try {
    const data = await $fetch<{
      success: boolean;
      prescription_id: string;
      image_url: string;
      ocr_extracted_data: any;
      status: string;
    }>('/api/prescriptions/upload', {
      method: 'POST',
      body: {
        customer_id: 'cust-01',
        patient_name: 'นายสมชาย ใจดี',
        hospital_name: 'โรงพยาบาลจุฬาลงกรณ์ สภากาชาดไทย',
        doctor_license: 'ว.39485',
      },
    });

    prescription.value = data as any;
    showRxModal.value = false;
    toast('อัปโหลดและตรวจสอบใบสั่งยา (OCR) เรียบร้อยแล้ว', 'success');
  } catch (err: any) {
    await alertError('อัปโหลดล้มเหลว', err?.data?.message || err.message);
  } finally {
    isUploadingRx.value = false;
  }
}

async function handleCheckout() {
  if (cartItems.value.length === 0) return;

  if (cartMaxTier.value === 3 && !prescription.value) {
    showRxModal.value = true;
    return;
  }

  try {
    const payload = {
      customer_id: 'cust-01',
      pharmacy_id: cartItems.value[0]?.drug.pharmacy_id || 'pharmacy-chula',
      prescription_id: prescription.value?.prescription_id,
      bypass_allergy_warning: true,
      items: cartItems.value.map((item) => ({
        drug_id: item.drug.drug_id,
        quantity: item.qty,
        unit_price: item.drug.price,
      })),
      delivery_address: '123/45 ถนนสุขุมวิท ซอย 22 กรุงเทพฯ',
    };

    const res = await $fetch<{ success: boolean; order: Order; message?: string }>('/api/orders', {
      method: 'POST',
      body: payload,
    });

    if (res && res.order) {
      activeOrder.value = res.order;
      showCartDrawer.value = false;
      showPaymentModal.value = true;
      cart.value = {};
      emit('update-cart-count', 0);
    }
  } catch (err: any) {
    await alertError('เกิดข้อผิดพลาดในการสั่งยา', err?.data?.message || err.message);
  }
}

async function handleConfirmPayment() {
  if (!activeOrder.value) return;
  try {
    const res = await $fetch<{ success: boolean; order: Order }>(
      `/api/orders/${activeOrder.value.order_id}`,
      {
        method: 'PATCH',
        body: { action: 'PAY' },
      }
    );

    showPaymentModal.value = false;
    await alertSuccess('ชำระเงินสำเร็จ!', 'คำสั่งซื้อของคุณเข้าสู่ระบบเภสัชกรรม ข.ย.1 เรียบร้อยแล้ว พร้อมส่งด่วนใน 45 นาที');
    emit('open-order-tracking', res.order.order_id);
  } catch (err: any) {
    await alertError('ชำระเงินไม่สำเร็จ', err?.data?.message || err.message);
  }
}


function getTierBadge(tier: number) {
  switch (tier) {
    case 1:
      return { text: '🟢 ยาสามัญประจำบ้าน (Tier 1)', severity: 'success' as const };
    case 2:
      return { text: '🟡 ยาอันตราย (Tier 2 - ปรึกษาเภสัช)', severity: 'warn' as const };
    case 3:
      return { text: '🔴 ยาควบคุมพิเศษ (Tier 3 - แนบใบสั่งยา)', severity: 'danger' as const };
    default:
      return { text: 'ทั่วไป', severity: 'info' as const };
  }
}
</script>

<template>
  <div class="space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
    <!-- Active Order Banner if any -->
    <div
      v-if="activeTrackingOrderId"
      class="bg-blue-600 text-white p-4 rounded-2xl shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4"
    >
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
          <i class="pi pi-compass text-xl animate-spin"></i>
        </div>
        <div>
          <h3 class="font-bold text-base">คุณมีคำสั่งซื้อที่อยู่ระหว่างดำเนินการ</h3>
          <p class="text-xs text-blue-100 font-mono">
            Order #{{ activeTrackingOrderId }} — SLA 45 นาที ไรเดอร์กำลังนำส่ง
          </p>
        </div>
      </div>
      <Button
        severity="contrast"
        size="small"
        label="เปิดหน้าติดตามสถานะยา (Live Map)"
        icon="pi pi-arrow-right"
        iconPos="right"
        @click="emit('open-order-tracking', activeTrackingOrderId)"
      />
    </div>

    <!-- Editorial Hero Section -->
    <section class="bg-gradient-to-br from-blue-50/70 via-white to-sky-50/60 rounded-3xl border border-blue-100 p-6 sm:p-10 shadow-xs relative overflow-hidden">
      <div class="max-w-3xl space-y-4">
        <div class="flex flex-wrap items-center gap-2">
          <Tag value="SLA 45-MIN GUARANTEED" severity="info" rounded />
          <Tag value="ข.ย.1 CERTIFIED COLD-CHAIN" severity="secondary" rounded />
        </div>

        <h1 class="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
          สั่งยาและเวชภัณฑ์ด่วน 45 นาที <br />
          <span class="text-blue-600">ควบคุมความปลอดภัยโดยเภสัชกร ข.ย.1</span>
        </h1>

        <p class="text-slate-600 text-sm sm:text-base leading-relaxed">
          ระบบคัดกรองยา 3 ระดับ (Drug Triage) ตาม พ.ร.บ. ยา พ.ศ. 2510 เพื่อความปลอดภัยสูงสุดของผู้ป่วย
          ตรวจสอบประวัติการแพ้ยาอัตโนมัติก่อนจัดส่ง
        </p>

        <!-- Search Bar -->
        <div class="pt-2">
          <div class="p-inputgroup shadow-sm rounded-xl overflow-hidden border border-slate-200 bg-white">
            <span class="p-inputgroup-addon bg-white border-0 text-blue-600">
              <i class="pi pi-search text-lg"></i>
            </span>
            <InputText
              v-model="searchQuery"
              placeholder="ค้นหาชื่อยา (พาราเซตามอล, อะม็อกซีซิลลิน, แอมพิซิลลิน) หรือระบุอาการ..."
              class="border-0 focus:ring-0 text-sm sm:text-base py-3"
            />
            <Button
              v-if="searchQuery"
              icon="pi pi-times"
              text
              severity="secondary"
              @click="searchQuery = ''"
            />
            <Button
              label="ค้นหา"
              icon="pi pi-search"
              severity="primary"
              class="px-5 font-bold"
              @click="fetchDrugs(searchQuery)"
            />
          </div>

          <!-- Symptom Quick Filters -->
          <div class="flex flex-wrap items-center gap-2 mt-3 text-xs">
            <span class="text-slate-500 font-semibold">อาการที่พบบ่อย:</span>
            <button
              v-for="symptom in symptomPills"
              :key="symptom"
              type="button"
              @click="searchQuery = symptom"
              class="px-3 py-1 bg-white hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200 hover:border-blue-300 rounded-full transition cursor-pointer font-medium"
            >
              {{ symptom }}
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Drug Category Triage Filter Bar -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
      <div class="flex flex-wrap items-center gap-2">
        <Button
          :severity="selectedCategory === 'ALL' ? 'primary' : 'secondary'"
          :outlined="selectedCategory !== 'ALL'"
          size="small"
          label="ยาทั้งหมด"
          @click="selectedCategory = 'ALL'"
        />
        <Button
          :severity="selectedCategory === 1 ? 'success' : 'secondary'"
          :outlined="selectedCategory !== 1"
          size="small"
          label="🟢 ยาสามัญ (Tier 1)"
          @click="selectedCategory = 1"
        />
        <Button
          :severity="selectedCategory === 2 ? 'warn' : 'secondary'"
          :outlined="selectedCategory !== 2"
          size="small"
          label="🟡 ยาอันตราย (Tier 2)"
          @click="selectedCategory = 2"
        />
        <Button
          :severity="selectedCategory === 3 ? 'danger' : 'secondary'"
          :outlined="selectedCategory !== 3"
          size="small"
          label="🔴 ยาควบคุมพิเศษ (Tier 3)"
          @click="selectedCategory = 3"
        />
      </div>

      <!-- Cart Trigger & Rx Status -->
      <div class="flex items-center gap-3">
        <Button
          v-if="!prescription"
          severity="info"
          outlined
          size="small"
          icon="pi pi-upload"
          label="แนบใบสั่งยา (Rx)"
          @click="showRxModal = true"
        />
        <div v-else class="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl text-xs font-bold">
          <i class="pi pi-check-circle"></i>
          <span>มีใบสั่งยาพร้อมใช้</span>
        </div>

        <Button
          severity="primary"
          size="small"
          icon="pi pi-shopping-cart"
          :label="`ตะกร้ายา (${totalCartQty})`"
          @click="showCartDrawer = true"
        />
      </div>
    </div>

    <!-- Drug Catalog Grid -->
    <div v-if="loading" class="text-center py-16">
      <i class="pi pi-spin pi-spinner text-3xl text-blue-600 mb-3"></i>
      <p class="text-slate-500 font-mono text-sm">กำลังค้นหาบัญชียา ข.ย.1...</p>
    </div>

    <div v-else-if="filteredDrugs.length === 0" class="text-center py-16 bg-white rounded-2xl border border-slate-200">
      <i class="pi pi-inbox text-4xl text-slate-300 mb-3"></i>
      <h3 class="font-bold text-slate-700">ไม่พบรายการยาที่ค้นหา</h3>
      <p class="text-slate-500 text-sm mt-1">ลองเปลี่ยนคำค้นหา หรือเลือกหมวดหมู่อื่น</p>
    </div>

    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <div
        v-for="drug in filteredDrugs"
        :key="drug.drug_id"
        class="bg-white rounded-2xl border border-slate-200 hover:border-blue-400 hover:shadow-md transition flex flex-col justify-between overflow-hidden group"
      >
        <div>
          <!-- Drug Image Preview -->
          <div class="h-44 bg-slate-50 relative overflow-hidden flex items-center justify-center p-4">
            <img
              :src="drug.image_url"
              :alt="drug.trade_name"
              class="max-h-full object-contain group-hover:scale-105 transition duration-300"
              loading="lazy"
            />
            <div class="absolute top-3 left-3">
              <Tag :value="getTierBadge(drug.drug_tier).text" :severity="getTierBadge(drug.drug_tier).severity" rounded />
            </div>
            <div v-if="drug.allergy_group" class="absolute bottom-2 right-2">
              <span class="px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-mono">
                กลุ่ม: {{ drug.allergy_group }}
              </span>
            </div>
          </div>

          <!-- Drug Details -->
          <div class="p-4 space-y-2">
            <div>
              <h3 class="font-bold text-slate-900 text-base group-hover:text-blue-700 transition">
                {{ drug.trade_name }}
              </h3>
              <p class="text-xs font-mono text-slate-500">{{ drug.generic_name }}</p>
            </div>

            <p class="text-xs text-slate-600 line-clamp-2 leading-relaxed">
              {{ drug.indications }}
            </p>

            <div class="text-[11px] text-slate-500 flex items-center gap-1 font-mono pt-1">
              <i class="pi pi-box text-xs"></i>
              <span>คงเหลือ: <strong>{{ drug.stock_quantity }}</strong> {{ drug.unit }}</span>
            </div>
          </div>
        </div>

        <!-- Price & Action -->
        <div class="p-4 pt-2 border-t border-slate-100 flex items-center justify-between">
          <div>
            <span class="text-xs text-slate-500 font-mono">ราคา</span>
            <div class="text-lg font-black text-blue-700 font-mono">
              ฿{{ drug.price }}
            </div>
          </div>

          <div v-if="cart[drug.drug_id]" class="flex items-center gap-1.5 bg-blue-50 border border-blue-200 rounded-xl p-1">
            <button
              type="button"
              @click="handleUpdateQty(drug.drug_id, -1)"
              class="w-7 h-7 rounded-lg bg-white text-blue-700 hover:bg-blue-100 flex items-center justify-center font-bold text-sm shadow-2xs"
            >
              -
            </button>
            <span class="w-6 text-center font-bold font-mono text-blue-900 text-sm">
              {{ cart[drug.drug_id] }}
            </span>
            <button
              type="button"
              @click="handleUpdateQty(drug.drug_id, 1)"
              class="w-7 h-7 rounded-lg bg-blue-600 text-white hover:bg-blue-700 flex items-center justify-center font-bold text-sm shadow-2xs"
            >
              +
            </button>
          </div>

          <Button
            v-else
            severity="primary"
            size="small"
            icon="pi pi-plus"
            label="ใส่ตะกร้า"
            @click="handleAddToCart(drug)"
          />
        </div>
      </div>
    </div>

    <!-- =========================================================================
         CART DRAWER (SLIDE-OVER)
        ========================================================================= -->
    <div
      v-if="showCartDrawer"
      class="fixed inset-0 z-50 overflow-hidden flex justify-end bg-slate-900/40 backdrop-blur-xs transition-opacity"
    >
      <div class="w-full max-w-md bg-white shadow-2xl h-full flex flex-col justify-between animate-in slide-in-from-right duration-200">
        <!-- Drawer Header -->
        <div class="p-5 border-b border-slate-200 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <i class="pi pi-shopping-bag text-blue-600 text-xl"></i>
            <h2 class="font-bold text-slate-900 text-lg">ตะกร้ายาของคุณ</h2>
            <Tag :value="`${totalCartQty} รายการ`" severity="info" rounded />
          </div>
          <button
            type="button"
            @click="showCartDrawer = false"
            class="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
          >
            <i class="pi pi-times text-lg"></i>
          </button>
        </div>

        <!-- Drawer Content -->
        <div class="flex-1 overflow-y-auto p-5 space-y-4">
          <div v-if="cartItems.length === 0" class="text-center py-12 text-slate-400">
            <i class="pi pi-shopping-cart text-4xl mb-2"></i>
            <p>ยังไม่มีรายการยาในตะกร้า</p>
          </div>

          <div v-else class="space-y-3">
            <!-- Triage Notice in Cart -->
            <div
              v-if="cartMaxTier === 3"
              class="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 space-y-1"
            >
              <div class="font-bold flex items-center gap-1.5">
                <i class="pi pi-exclamation-triangle text-rose-600"></i>
                <span>มีรายการยาควบคุมพิเศษ (Tier 3)</span>
              </div>
              <p>จำเป็นต้องมีใบสั่งแพทย์เพื่อรับการจัดส่ง เภสัชกรจะตรวจยืนยันก่อนจ่ายยา</p>
            </div>
            <div
              v-else-if="cartMaxTier === 2"
              class="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800 space-y-1"
            >
              <div class="font-bold flex items-center gap-1.5">
                <i class="pi pi-info-circle text-amber-600"></i>
                <span>มีรายการยาอันตราย (Tier 2)</span>
              </div>
              <p>เภสัชกร ข.ย.1 จะโทรประเมินอาการก่อนจ่ายยาตามมาตรฐาน</p>
            </div>

            <!-- Items -->
            <div
              v-for="item in cartItems"
              :key="item.drug.drug_id"
              class="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between gap-3"
            >
              <div class="min-w-0 flex-1">
                <h4 class="font-bold text-slate-900 text-sm truncate">{{ item.drug.trade_name }}</h4>
                <div class="text-xs text-slate-500 font-mono">฿{{ item.drug.price }} / {{ item.drug.unit }}</div>
                <Tag
                  :value="`Tier ${item.drug.drug_tier}`"
                  :severity="getTierBadge(item.drug.drug_tier).severity"
                  size="small"
                  class="mt-1"
                />
              </div>

              <div class="flex items-center gap-1.5 bg-white border border-slate-300 rounded-lg p-1 shrink-0">
                <button
                  type="button"
                  @click="handleUpdateQty(item.drug.drug_id, -1)"
                  class="w-6 h-6 rounded text-slate-600 hover:bg-slate-100 flex items-center justify-center font-bold text-xs"
                >
                  -
                </button>
                <span class="w-5 text-center font-bold font-mono text-xs">{{ item.qty }}</span>
                <button
                  type="button"
                  @click="handleUpdateQty(item.drug.drug_id, 1)"
                  class="w-6 h-6 rounded text-blue-700 hover:bg-blue-50 flex items-center justify-center font-bold text-xs"
                >
                  +
                </button>
              </div>

              <div class="text-right font-mono font-bold text-sm text-slate-900 w-16 shrink-0">
                ฿{{ item.drug.price * item.qty }}
              </div>
            </div>
          </div>
        </div>

        <!-- Drawer Footer -->
        <div class="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
          <div class="space-y-1.5 text-xs text-slate-600">
            <div class="flex justify-between">
              <span>ราคายารวม</span>
              <span class="font-mono font-bold text-slate-900">฿{{ cartTotal }}</span>
            </div>
            <div class="flex justify-between">
              <span>ค่าจัดส่งด่วน 45 นาที (GDP Cold-chain)</span>
              <span class="font-mono font-bold text-emerald-600">ฟรี (โปรโมชั่น)</span>
            </div>
            <div class="border-t border-slate-200 pt-2 flex justify-between text-base font-bold text-slate-900">
              <span>ยอดชำระทั้งหมด</span>
              <span class="font-mono text-xl text-blue-700">฿{{ cartTotal }}</span>
            </div>
          </div>

          <Button
            severity="primary"
            class="w-full py-3 font-bold text-base"
            label="ดำเนินการสั่งยา (Checkout)"
            icon="pi pi-check"
            :disabled="cartItems.length === 0"
            @click="handleCheckout"
          />
        </div>
      </div>
    </div>

    <!-- =========================================================================
         PRESCRIPTION UPLOAD DIALOG
        ========================================================================= -->
    <Dialog
      v-model:visible="showRxModal"
      modal
      header="อัปโหลดใบสั่งยา (Prescription Upload)"
      :style="{ width: '500px' }"
    >
      <div class="space-y-4 pt-2">
        <p class="text-xs text-slate-600">
          สำหรับยาควบคุมพิเศษ (Tier 3) กฎหมายกำหนดให้แนบใบสั่งแพทย์ก่อนจ่ายยา
          ระบบจะใช้ AI OCR สกัดข้อมูลและส่งให้เภสัชกร ข.ย.1 ยืนยัน
        </p>

        <div class="p-4 bg-blue-50 border border-blue-200 rounded-xl space-y-2 text-xs">
          <div class="font-bold text-blue-900 flex items-center gap-1.5">
            <i class="pi pi-file-check text-blue-600"></i>
            <span>ข้อมูลจำลองผู้ป่วย (Demo Patient)</span>
          </div>
          <div>ผู้ป่วย: <strong>นายสมชาย ใจดี</strong> (HN: 66-99214)</div>
          <div>แพทย์ผู้ออกใบสั่งยา: <strong>นพ.เกรียงศักดิ์ วงศ์สวัสดิ์</strong> (ว.39485)</div>
          <div>โรงพยาบาล: <strong>โรงพยาบาลจุฬาลงกรณ์ สภากาชาดไทย</strong></div>
        </div>

        <div class="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center space-y-2 bg-slate-50">
          <i class="pi pi-cloud-upload text-3xl text-blue-600"></i>
          <p class="text-xs text-slate-600">คลิกปุ่มด้านล่างเพื่อจำลองการถ่ายภาพและวิเคราะห์ด้วย OCR</p>
        </div>

        <div class="flex justify-end gap-2 pt-2">
          <Button
            label="ยกเลิก"
            severity="secondary"
            text
            @click="showRxModal = false"
          />
          <Button
            label="จำลองอัปโหลด & ตรวจสอบ OCR"
            icon="pi pi-bolt"
            severity="primary"
            :loading="isUploadingRx"
            @click="handleSimulatePrescriptionUpload"
          />
        </div>
      </div>
    </Dialog>

    <!-- =========================================================================
         ALLERGY WARNING DIALOG
        ========================================================================= -->
    <Dialog
      v-model:visible="allergyWarning"
      modal
      header="⚠️ ตรวจพบประวัติการแพ้ยา (Drug Allergy Alert)"
      :style="{ width: '520px' }"
    >
      <div v-if="allergyWarning" class="space-y-4 pt-2">
        <div class="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 space-y-2 text-sm">
          <div class="font-bold flex items-center gap-2 text-rose-700">
            <i class="pi pi-exclamation-triangle text-xl"></i>
            <span>คำเตือนความปลอดภัยระดับสูง</span>
          </div>
          <p>{{ allergyWarning.message }}</p>
        </div>

        <div class="text-xs text-slate-600 space-y-1">
          <div>ยาที่ต้องการสั่ง: <strong>{{ allergyWarning.drug.trade_name }}</strong></div>
          <div>กลุ่มที่แพ้: <span class="text-rose-600 font-bold">{{ allergyWarning.drug.allergy_group }}</span></div>
        </div>

        <div class="flex justify-end gap-2 pt-3">
          <Button
            label="ยกเลิก ไม่สั่งยานี้"
            severity="secondary"
            @click="allergyWarning = null"
          />
          <Button
            label="เข้าใจความเสี่ยง ยืนยันเพิ่มในตะกร้า"
            severity="danger"
            @click="
              handleAddToCart(allergyWarning.drug, true);
              allergyWarning = null;
            "
          />
        </div>
      </div>
    </Dialog>

    <!-- =========================================================================
         PAYMENT MODAL (PROMPTPAY QR)
        ========================================================================= -->
    <Dialog
      v-model:visible="showPaymentModal"
      modal
      header="ชำระเงินผ่าน PromptPay QR Code"
      :style="{ width: '480px' }"
    >
      <div v-if="activeOrder" class="space-y-4 text-center pt-2">
        <div class="flex items-center justify-center gap-2 text-xs font-mono text-slate-600 bg-slate-100 py-1.5 rounded-lg">
          <i class="pi pi-clock text-blue-600"></i>
          <span>เวลาชำระเงินคงเหลือ: <strong>{{ formattedTimer }}</strong> นาที</span>
        </div>

        <!-- Simulated QR Code Card -->
        <div class="p-6 bg-white border border-slate-200 rounded-2xl shadow-xs inline-block">
          <div class="w-48 h-48 mx-auto bg-slate-900 p-3 rounded-xl flex items-center justify-center">
            <div class="w-full h-full bg-white p-2 rounded-lg flex flex-col items-center justify-center text-center">
              <i class="pi pi-qrcode text-6xl text-slate-800"></i>
              <span class="text-[10px] font-mono font-bold mt-1 text-slate-600">THAI QR PAYMENT</span>
            </div>
          </div>

          <div class="mt-3 text-sm font-bold text-slate-800">
            ยอดชำระ: <span class="text-xl text-blue-700 font-mono">฿{{ activeOrder.total_amount }}</span>
          </div>
          <div class="text-xs text-slate-500 font-mono mt-0.5">
            Order Ref: {{ activeOrder.order_id }}
          </div>
        </div>

        <p class="text-xs text-slate-500">
          สแกนผ่าน Mobile Banking ทุกธนาคาร ระบบตัดยอดอัตโนมัติภายใน 3 วินาที
        </p>

        <div class="pt-2">
          <Button
            severity="success"
            class="w-full py-3 font-bold"
            label="จำลองชำระเงินสำเร็จ (Confirm Payment)"
            icon="pi pi-check-circle"
            @click="handleConfirmPayment"
          />
        </div>
      </div>
    </Dialog>
  </div>
</template>
