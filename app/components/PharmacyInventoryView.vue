<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import type { Drug } from '../../shared/types';
import { useSwal } from '../composables/useSwal';
import Swal from 'sweetalert2';

const emit = defineEmits<{
  (e: 'go-to-portal'): void;
  (e: 'logout'): void;
}>();

const { alertSuccess, alertError, alertWarning, toast, confirmAction } = useSwal();

const drugs = ref<Drug[]>([]);
const loading = ref(true);
const searchQuery = ref('');
const selectedTier = ref<number | 'ALL'>('ALL');
const isLowStockOnly = ref(false);

// Restock dialog
const showRestockModal = ref(false);
const restockDrug = ref<Drug | null>(null);
const restockQty = ref<number>(50);
const restockLot = ref<string>('LOT-2026-X01');
const restockExp = ref<string>('2027-12-31');
const isSubmittingRestock = ref(false);

// New drug dialog
const showAddDrugModal = ref(false);
const isSubmittingNewDrug = ref(false);
const newDrugForm = ref({
  trade_name: '',
  generic_name: '',
  drug_tier: 1,
  price: 50,
  stock_quantity: 100,
  unit: 'แผง (10 เม็ด)',
  allergy_group: '',
  description: '',
  indications: '',
  storage: '15-25°C ควบคุมอุณหภูมิห้อง',
  dosage: 'รับประทานครั้งละ 1 เม็ด หลังอาหาร เช้า-เย็น',
});

async function fetchInventory() {
  loading.value = true;
  try {
    const data = await $fetch<{ success: boolean; drugs: Drug[] }>('/api/drugs/search');
    drugs.value = data.drugs || [];
  } catch (err) {
    console.error('Error fetching inventory:', err);
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  fetchInventory();
});

const filteredDrugs = computed(() => {
  return drugs.value.filter((d) => {
    const q = searchQuery.value.toLowerCase().trim();
    const matchQuery =
      !q ||
      d.trade_name?.toLowerCase().includes(q) ||
      d.generic_name?.toLowerCase().includes(q) ||
      (d.drug_id || d.id)?.toLowerCase().includes(q) ||
      d.indications?.toLowerCase().includes(q) ||
      d.category?.toLowerCase().includes(q);

    const matchTier = selectedTier.value === 'ALL' || d.drug_tier === selectedTier.value;
    const matchLow = !isLowStockOnly.value || (d.stock_quantity || 0) < 50;

    return matchQuery && matchTier && matchLow;
  });
});

const lowStockCount = computed(() => {
  return drugs.value.filter((d) => (d.stock_quantity || 0) < 50).length;
});

const totalStockUnits = computed(() => {
  return drugs.value.reduce((sum, d) => sum + (d.stock_quantity || 0), 0);
});

const totalInventoryValue = computed(() => {
  return drugs.value.reduce((sum, d) => sum + (d.price || 0) * (d.stock_quantity || 0), 0);
});

function openRestockModal(drug: Drug) {
  restockDrug.value = drug;
  restockQty.value = 50;
  restockLot.value = `LOT-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;
  showRestockModal.value = true;
}

function addRestockQty(amount: number) {
  restockQty.value = (Number(restockQty.value) || 0) + amount;
}

async function handleConfirmRestock() {
  if (!restockDrug.value) return;
  const qty = Number(restockQty.value);
  if (isNaN(qty) || qty <= 0) {
    await alertWarning('ข้อมูลไม่ถูกต้อง', 'กรุณาระบุจำนวนยาที่ต้องการเติมให้ถูกต้อง');
    return;
  }

  isSubmittingRestock.value = true;
  try {
    const res = await $fetch<{ success: boolean; message: string }>('/api/drugs/stock', {
      method: 'POST',
      body: {
        action: 'ADD_STOCK',
        drug_id: restockDrug.value.drug_id || restockDrug.value.id,
        added_quantity: qty,
      },
    });

    await alertSuccess('สำเร็จ', res.message);
    showRestockModal.value = false;
    await fetchInventory();
  } catch (err: any) {
    await alertError('เกิดข้อผิดพลาด', err?.data?.message || err.message);
  } finally {
    isSubmittingRestock.value = false;
  }
}

async function handleCreateDrug() {
  if (!newDrugForm.value.trade_name) {
    await alertWarning('ข้อมูลไม่ครบถ้วน', 'กรุณากรอกชื่อทางการค้าของยา');
    return;
  }
  isSubmittingNewDrug.value = true;
  try {
    const res = await $fetch<{ success: boolean; message: string }>('/api/drugs/stock', {
      method: 'POST',
      body: {
        action: 'CREATE_DRUG',
        new_drug: newDrugForm.value,
      },
    });

    await alertSuccess('สำเร็จ', res.message);
    showAddDrugModal.value = false;
    // reset form
    newDrugForm.value = {
      trade_name: '',
      generic_name: '',
      drug_tier: 1,
      price: 50,
      stock_quantity: 100,
      unit: 'แผง (10 เม็ด)',
      allergy_group: '',
      description: '',
      indications: '',
      storage: '15-25°C ควบคุมอุณหภูมิห้อง',
      dosage: 'รับประทานครั้งละ 1 เม็ด หลังอาหาร เช้า-เย็น',
    };
    await fetchInventory();
  } catch (err: any) {
    await alertError('เกิดข้อผิดพลาด', err?.data?.message || err.message);
  } finally {
    isSubmittingNewDrug.value = false;
  }
}

// Quick edit price with SweetAlert
async function handleEditPrice(drug: Drug) {
  const { value: newPrice } = await Swal.fire({
    title: `แก้ไขราคา: ${drug.trade_name}`,
    input: 'number',
    inputLabel: 'ราคาต่อหน่วยใหม่ (บาท)',
    inputValue: drug.price,
    showCancelButton: true,
    confirmButtonText: 'บันทึกราคา',
    cancelButtonText: 'ยกเลิก',
    confirmButtonColor: '#2563eb',
    cancelButtonColor: '#64748b',
    inputValidator: (val) => {
      if (!val || isNaN(Number(val)) || Number(val) <= 0) {
        return 'กรุณากรอกราคาที่ถูกต้อง';
      }
    },
  });

  if (newPrice) {
    try {
      const res = await $fetch<{ success: boolean; message: string }>('/api/drugs/stock', {
        method: 'POST',
        body: {
          action: 'UPDATE_PRICE',
          drug_id: drug.drug_id || drug.id,
          new_price: Number(newPrice),
        },
      });
      toast(`อัปเดตราคาเป็น ฿${Number(newPrice).toFixed(2)} สำเร็จ`);
      await fetchInventory();
    } catch (err: any) {
      await alertError('เกิดข้อผิดพลาด', err?.data?.message || err.message);
    }
  }
}

// Delete drug with SweetAlert confirmation
async function handleDeleteDrug(drug: Drug) {
  const confirmed = await confirmAction({
    title: 'ยืนยันการลบรายการยา?',
    text: `คุณแน่ใจหรือไม่ว่าต้องการลบ "${drug.trade_name}" ออกจากคลัง?`,
    confirmButtonText: 'ใช่, ต้องการลบ',
    cancelButtonText: 'ยกเลิก',
    isDanger: true,
  });

  if (confirmed) {
    try {
      const res = await $fetch<{ success: boolean; message: string }>('/api/drugs/stock', {
        method: 'POST',
        body: {
          action: 'DELETE_DRUG',
          drug_id: drug.drug_id || drug.id,
        },
      });
      toast('ลบรายการยาเรียบร้อยแล้ว');
      await fetchInventory();
    } catch (err: any) {
      await alertError('เกิดข้อผิดพลาด', err?.data?.message || err.message);
    }
  }
}

// Export mock report
function handleExportReport() {
  toast('กำลังดาวน์โหลดรายงานสต็อกเวชภัณฑ์ (Excel / CSV)...', 'info');
}

// Reset filters
function resetFilters() {
  searchQuery.value = '';
  selectedTier.value = 'ALL';
  isLowStockOnly.value = false;
}
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">

    <!-- Top Action Banner (Matching inventory.html layout with original Blue/Sky/Slate colors) -->
    <div class="bg-gradient-to-r from-sky-50/80 via-white to-blue-50/50 rounded-2xl p-6 border border-blue-100 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-6">
      <div class="space-y-1.5 min-w-0">
        <div class="flex items-center gap-2.5 flex-wrap">
          <span class="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 border border-blue-200">
            <i class="pi pi-warehouse mr-1 text-[11px]"></i> คลังหลักสาขาสยามสแควร์
          </span>
          <span class="text-xs text-slate-500">ควบคุมอุณหภูมิ 15-25°C ตามมาตรฐาน GDP</span>
        </div>
        <h1 class="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
          ระบบบริหารจัดการและตัดจ่ายสต็อกคลังยา
        </h1>
        <p class="text-xs md:text-sm text-slate-500 max-w-2xl">
          ตรวจสอบยอดคงเหลือแบบเรียลไทม์ เติมสต็อกเวชภัณฑ์ และติดตามยาใกล้หมดอายุเพื่อความพร้อมในการจัดส่งด่วนภายใน 45 นาที
        </p>
      </div>

      <!-- Action Button Group -->
      <div class="flex items-center gap-2.5 shrink-0 flex-wrap">
        <Button
          severity="primary"
          size="small"
          icon="pi pi-plus"
          label="ลงทะเบียนยาใหม่"
          class="font-semibold shadow-xs"
          @click="showAddDrugModal = true"
        />

        <Button
          severity="secondary"
          size="small"
          icon="pi pi-file-excel"
          label="ส่งออกรายงาน"
          class="font-medium"
          @click="handleExportReport"
        />

        <!-- PROMINENT BUTTON: Go to Pharmacist Portal -->
        <Button
          severity="info"
          variant="outlined"
          size="small"
          icon="pi pi-arrow-right"
          iconPos="right"
          label="ศูนย์คัดกรองใบสั่งยา (Portal)"
          class="font-bold shadow-xs"
          @click="emit('go-to-portal')"
        />
      </div>
    </div>

    <!-- 4 Summary Metric Cards (Matching inventory.html layout with original theme colors) -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <!-- Card 1: Total SKUs -->
      <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl shrink-0">
          <i class="pi pi-box"></i>
        </div>
        <div>
          <span class="text-xs font-medium text-slate-500">รายการยาทั้งหมด</span>
          <div class="text-2xl font-black text-slate-900 font-mono">{{ drugs.length }} รายการ</div>
          <span class="text-[11px] text-blue-700 font-semibold">รวมทุกระดับการควบคุม</span>
        </div>
      </div>

      <!-- Card 2: Total Units -->
      <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center text-xl shrink-0">
          <i class="pi pi-database"></i>
        </div>
        <div>
          <span class="text-xs font-medium text-slate-500">จำนวนยารวมในคลัง</span>
          <div class="text-2xl font-black text-blue-700 font-mono">{{ totalStockUnits.toLocaleString() }} หน่วย</div>
          <span class="text-[11px] text-slate-500">พร้อมจ่ายยาและส่งด่วน 45 นาที</span>
        </div>
      </div>

      <!-- Card 3: Low Stock (< 50) -->
      <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center text-xl shrink-0">
          <i class="pi pi-exclamation-triangle"></i>
        </div>
        <div>
          <span class="text-xs font-medium text-slate-500">สต็อกใกล้หมด (&lt; 50)</span>
          <div class="text-2xl font-black text-amber-600 font-mono">{{ lowStockCount }} รายการ</div>
          <span class="text-[11px] text-amber-700 font-semibold">แนะนำสั่งซื้อเติมสต็อก</span>
        </div>
      </div>

      <!-- Card 4: Inventory Value -->
      <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-xl shrink-0">
          <i class="pi pi-wallet"></i>
        </div>
        <div>
          <span class="text-xs font-medium text-slate-500">มูลค่าคลังสินค้าประเมิน</span>
          <div class="text-2xl font-black text-emerald-700 font-mono">฿{{ totalInventoryValue.toLocaleString('th-TH', { minimumFractionDigits: 2 }) }}</div>
          <span class="text-[11px] text-emerald-600 font-semibold">อ้างอิงราคาควบคุม อย.</span>
        </div>
      </div>
    </div>

    <!-- Inventory Filter & Catalog Table Container (Matching inventory.html structure) -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
      
      <!-- Filter Bar -->
      <div class="p-5 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        <!-- Search Input -->
        <div class="relative max-w-md w-full">
          <i class="pi pi-search absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="ค้นหาด้วยชื่อการค้า, ชื่อสามัญ, รหัสยา หรือกลุ่มอาการ..."
            class="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
          >
        </div>

        <!-- Filter Pills with Original Colors -->
        <div class="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 text-xs">
          <button
            type="button"
            :class="[
              'px-3 py-1.5 rounded-lg font-medium transition shrink-0 border',
              selectedTier === 'ALL'
                ? 'bg-blue-600 text-white border-blue-600 shadow-2xs'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            ]"
            @click="selectedTier = 'ALL'"
          >
            ทั้งหมด
          </button>
          <button
            type="button"
            :class="[
              'px-3 py-1.5 rounded-lg font-medium transition shrink-0 border inline-flex items-center',
              selectedTier === 1
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-2xs'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            ]"
            @click="selectedTier = 1"
          >
            <span class="w-2 h-2 inline-block rounded-full bg-emerald-400 mr-1.5"></span>
            Tier 1 (ยาสามัญ)
          </button>
          <button
            type="button"
            :class="[
              'px-3 py-1.5 rounded-lg font-medium transition shrink-0 border inline-flex items-center',
              selectedTier === 2
                ? 'bg-amber-600 text-white border-amber-600 shadow-2xs'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            ]"
            @click="selectedTier = 2"
          >
            <span class="w-2 h-2 inline-block rounded-full bg-amber-400 mr-1.5"></span>
            Tier 2 (ยาอันตราย)
          </button>
          <button
            type="button"
            :class="[
              'px-3 py-1.5 rounded-lg font-medium transition shrink-0 border inline-flex items-center',
              selectedTier === 3
                ? 'bg-rose-600 text-white border-rose-600 shadow-2xs'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            ]"
            @click="selectedTier = 3"
          >
            <span class="w-2 h-2 inline-block rounded-full bg-rose-400 mr-1.5"></span>
            Tier 3 (ควบคุมพิเศษ)
          </button>
          <button
            type="button"
            :class="[
              'px-3 py-1.5 rounded-lg font-medium transition shrink-0 border inline-flex items-center',
              isLowStockOnly
                ? 'bg-amber-600 text-white border-amber-600 shadow-2xs'
                : 'bg-amber-50 text-amber-800 border-amber-300 hover:bg-amber-100'
            ]"
            @click="isLowStockOnly = !isLowStockOnly"
          >
            <i class="pi pi-bell mr-1.5 text-xs"></i>
            เฉพาะสต็อกต่ำ
          </button>
        </div>

      </div>

      <!-- Drugs Table -->
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse text-xs">
          <thead class="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200 uppercase tracking-wider text-[11px]">
            <tr>
              <th class="py-3 px-4">รหัส / รูปภาพ</th>
              <th class="py-3 px-4">ชื่อยา & ชื่อสามัญ (Trade & Generic)</th>
              <th class="py-3 px-4 text-center">ระดับการควบคุม</th>
              <th class="py-3 px-4">หมวดหมู่ / วิธีใช้</th>
              <th class="py-3 px-4 text-right">ราคาต่อหน่วย</th>
              <th class="py-3 px-4 text-center">คงเหลือในคลัง</th>
              <th class="py-3 px-4 text-center">สถานะ</th>
              <th class="py-3 px-4 text-center">จัดการ</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 text-slate-700">
            <tr v-if="filteredDrugs.length === 0">
              <td colspan="8" class="text-center py-12 text-slate-400">
                <i class="pi pi-box text-4xl mb-3 block text-slate-300"></i>
                <p class="font-medium text-sm">ไม่พบรายการยาที่ตรงกับเงื่อนไขการค้นหา</p>
                <button @click="resetFilters" class="mt-2 text-blue-600 hover:underline text-xs">
                  ล้างตัวกรองทั้งหมด
                </button>
              </td>
            </tr>

            <tr
              v-for="drug in filteredDrugs"
              :key="drug.drug_id || drug.id"
              class="hover:bg-slate-50/80 transition group"
            >
              <!-- Drug ID / Image -->
              <td class="py-3 px-4">
                <div class="flex items-center gap-3">
                  <img
                    :src="drug.image_url || 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=150&auto=format&fit=crop&q=80'"
                    :alt="drug.trade_name"
                    class="w-10 h-10 object-contain rounded-lg border border-slate-200 bg-white p-1 shrink-0"
                    onerror="this.src='https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=150&auto=format&fit=crop&q=80';"
                  >
                  <span class="font-mono font-medium text-slate-500">{{ drug.drug_id || drug.id }}</span>
                </div>
              </td>

              <!-- Trade & Generic Name -->
              <td class="py-3 px-4">
                <div class="font-bold text-slate-900 text-sm group-hover:text-blue-700 transition">
                  {{ drug.trade_name }}
                </div>
                <div class="text-[11px] text-slate-500 font-mono">{{ drug.generic_name }}</div>
                <div v-if="drug.allergy_group && drug.allergy_group !== 'None'" class="text-[10px] text-rose-600 mt-0.5">
                  กลุ่มแพ้ยา: {{ drug.allergy_group }}
                </div>
              </td>

              <!-- Tier Badge -->
              <td class="py-3 px-4 text-center">
                <span
                  v-if="drug.drug_tier === 1"
                  class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-100 text-emerald-800"
                >
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5"></span>
                  Tier 1 ยาสามัญ
                </span>
                <span
                  v-else-if="drug.drug_tier === 2"
                  class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-amber-100 text-amber-800"
                >
                  <span class="w-1.5 h-1.5 rounded-full bg-amber-500 mr-1.5"></span>
                  Tier 2 ยาอันตราย
                </span>
                <span
                  v-else
                  class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-rose-100 text-rose-800"
                >
                  <span class="w-1.5 h-1.5 rounded-full bg-rose-500 mr-1.5"></span>
                  Tier 3 ยาควบคุม
                </span>
              </td>

              <!-- Category / Dosage -->
              <td class="py-3 px-4">
                <div class="text-slate-800 font-medium">{{ drug.indications || drug.category || 'เวชภัณฑ์ทั่วไป' }}</div>
                <div class="text-[11px] text-slate-400 truncate max-w-xs" :title="drug.dosage">
                  {{ drug.dosage }}
                </div>
              </td>

              <!-- Unit Price -->
              <td class="py-3 px-4 text-right font-mono font-bold text-slate-900 text-sm whitespace-nowrap">
                ฿{{ Number(drug.price).toFixed(2) }}
              </td>

              <!-- Stock Quantity -->
              <td class="py-3 px-4 text-center font-mono">
                <span
                  :class="[
                    'text-sm font-bold',
                    (drug.stock_quantity || 0) < 50 ? 'text-amber-600' : 'text-slate-800'
                  ]"
                >
                  {{ drug.stock_quantity }}
                </span>
                <span class="text-[11px] text-slate-400 block">{{ drug.unit }}</span>
              </td>

              <!-- Status Badge -->
              <td class="py-3 px-4 text-center">
                <span
                  v-if="(drug.stock_quantity || 0) === 0"
                  class="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200"
                >
                  สินค้าหมด
                </span>
                <span
                  v-else-if="(drug.stock_quantity || 0) < 50"
                  class="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200"
                >
                  สต็อกต่ำ (&lt;50)
                </span>
                <span
                  v-else
                  class="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200"
                >
                  ปกติ
                </span>
              </td>

              <!-- Actions -->
              <td class="py-3 px-4 text-center">
                <div class="flex items-center justify-center gap-1.5">
                  <button
                    type="button"
                    class="whitespace-nowrap px-3 py-1.5 text-xs font-semibold rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white transition shadow-2xs"
                    title="เติมสต็อก"
                    @click="openRestockModal(drug)"
                  >
                    <i class="pi pi-plus mr-1"></i> เติมสต็อก
                  </button>
                  <button
                    type="button"
                    class="p-1.5 text-slate-400 hover:text-blue-600 rounded-lg hover:bg-slate-100 transition"
                    title="แก้ไขราคา"
                    @click="handleEditPrice(drug)"
                  >
                    <i class="pi pi-pencil"></i>
                  </button>
                  <button
                    type="button"
                    class="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-slate-100 transition"
                    title="ลบรายการยา"
                    @click="handleDeleteDrug(drug)"
                  >
                    <i class="pi pi-trash"></i>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Table Footer / Pagination Info -->
      <div class="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
        <div>
          แสดง <span class="font-semibold text-slate-800">{{ filteredDrugs.length }}</span> จากทั้งหมด <span class="font-semibold text-slate-800">{{ drugs.length }}</span> รายการ
        </div>
        <div class="flex items-center gap-2">
          <span class="text-[11px]">อัปเดตข้อมูลอัตโนมัติแบบเรียลไทม์</span>
          <button
            type="button"
            class="p-1.5 text-slate-500 hover:text-blue-600 transition"
            title="รีเฟรชข้อมูล"
            @click="fetchInventory"
          >
            <i class="pi pi-refresh" :class="{ 'animate-spin': loading }"></i>
          </button>
        </div>
      </div>

    </div>

    <!-- Restock Modal (Matching inventory.html layout with original blue accents) -->
    <Dialog
      v-model:visible="showRestockModal"
      modal
      header="เติมสต็อกเวชภัณฑ์ (Restock Drug)"
      :style="{ width: '460px' }"
      class="rounded-2xl"
    >
      <div v-if="restockDrug" class="space-y-4 pt-2">
        <!-- Drug Summary Card -->
        <div class="bg-blue-50/70 p-3.5 rounded-xl border border-blue-200 flex items-center gap-3">
          <img
            :src="restockDrug.image_url || 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=150&auto=format&fit=crop&q=80'"
            :alt="restockDrug.trade_name"
            class="w-12 h-12 object-contain bg-white rounded-lg border border-slate-200 p-1 shrink-0"
            onerror="this.src='https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=150&auto=format&fit=crop&q=80';"
          >
          <div class="min-w-0 flex-1">
            <h4 class="font-bold text-sm text-slate-900 truncate">{{ restockDrug.trade_name }}</h4>
            <p class="text-xs text-slate-500 font-mono truncate">{{ restockDrug.generic_name }}</p>
            <div class="flex items-center gap-2 mt-1">
              <span class="text-[11px] text-slate-600">คงเหลือปัจจุบัน:</span>
              <span class="text-xs font-bold text-blue-700">{{ restockDrug.stock_quantity }} {{ restockDrug.unit }}</span>
            </div>
          </div>
        </div>

        <!-- Quantity Input with Quick Increment Pills -->
        <div class="space-y-2">
          <label class="text-xs font-semibold text-slate-700">จำนวนที่ต้องการเติม (หน่วย)</label>
          <div class="relative">
            <input
              v-model.number="restockQty"
              type="number"
              min="1"
              class="w-full text-center text-lg font-bold text-slate-900 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            >
            <span class="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 font-medium">
              {{ restockDrug.unit }}
            </span>
          </div>

          <!-- Quick Increment Buttons -->
          <div class="flex items-center gap-2 pt-1">
            <button
              type="button"
              class="flex-1 py-1.5 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition"
              @click="addRestockQty(10)"
            >
              +10
            </button>
            <button
              type="button"
              class="flex-1 py-1.5 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition"
              @click="addRestockQty(50)"
            >
              +50
            </button>
            <button
              type="button"
              class="flex-1 py-1.5 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition"
              @click="addRestockQty(100)"
            >
              +100
            </button>
            <button
              type="button"
              class="flex-1 py-1.5 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition"
              @click="addRestockQty(500)"
            >
              +500
            </button>
          </div>
        </div>

        <!-- Lot & Expiry Date -->
        <div class="grid grid-cols-2 gap-3">
          <div class="space-y-1">
            <label class="text-[11px] font-semibold text-slate-600">Lot Number</label>
            <input
              v-model="restockLot"
              type="text"
              class="w-full text-xs p-2 rounded-lg border border-slate-300 focus:border-blue-500"
            >
          </div>
          <div class="space-y-1">
            <label class="text-[11px] font-semibold text-slate-600">วันหมดอายุ (EXP)</label>
            <input
              v-model="restockExp"
              type="date"
              class="w-full text-xs p-2 rounded-lg border border-slate-300 focus:border-blue-500"
            >
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
          <Button
            label="ยกเลิก"
            severity="secondary"
            text
            size="small"
            @click="showRestockModal = false"
          />
          <Button
            label="บันทึกเติมสต็อก"
            icon="pi pi-check"
            severity="primary"
            size="small"
            :loading="isSubmittingRestock"
            @click="handleConfirmRestock"
          />
        </div>
      </div>
    </Dialog>

    <!-- Add New Drug Modal (Matching inventory.html layout with original colors) -->
    <Dialog
      v-model:visible="showAddDrugModal"
      modal
      header="ลงทะเบียนยาใหม่เข้าระบบ (Add New Drug)"
      :style="{ width: '600px' }"
      class="rounded-2xl"
    >
      <div class="space-y-4 pt-2">
        <p class="text-xs text-slate-500">
          กรอกข้อมูลเวชภัณฑ์ตามมาตรฐานข้อมูลยา ระบบจะบันทึกเข้าสู่คลังและจัดทำ Cryptographic Audit Trail อัตโนมัติ
        </p>

        <form @submit.prevent="handleCreateDrug" class="space-y-3.5 text-xs">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            
            <div class="space-y-1">
              <label class="font-semibold text-slate-700">ชื่อทางการค้า (Trade Name) *</label>
              <input
                v-model="newDrugForm.trade_name"
                type="text"
                required
                placeholder="เช่น Tylenol 500mg"
                class="w-full p-2.5 rounded-xl border border-slate-300 focus:border-blue-500"
              >
            </div>

            <div class="space-y-1">
              <label class="font-semibold text-slate-700">ชื่อสามัญทางยา (Generic Name) *</label>
              <input
                v-model="newDrugForm.generic_name"
                type="text"
                required
                placeholder="เช่น Paracetamol"
                class="w-full p-2.5 rounded-xl border border-slate-300 focus:border-blue-500"
              >
            </div>

            <div class="space-y-1">
              <label class="font-semibold text-slate-700">ระดับการควบคุม (Drug Tier) *</label>
              <select
                v-model.number="newDrugForm.drug_tier"
                class="w-full p-2.5 rounded-xl border border-slate-300 focus:border-blue-500 bg-white"
              >
                <option :value="1">Tier 1 - ยาสามัญประจำบ้าน (ไม่ต้องใช้ใบสั่งยา)</option>
                <option :value="2">Tier 2 - ยาอันตราย (ต้องปรึกษาเภสัชกร)</option>
                <option :value="3">Tier 3 - ยาควบคุมพิเศษ (ต้องมีใบสั่งแพทย์)</option>
              </select>
            </div>

            <div class="space-y-1">
              <label class="font-semibold text-slate-700">กลุ่มการแพ้ยา (Allergy Group)</label>
              <input
                v-model="newDrugForm.allergy_group"
                type="text"
                placeholder="เช่น Penicillin, NSAIDs, Sulfa"
                class="w-full p-2.5 rounded-xl border border-slate-300 focus:border-blue-500"
              >
            </div>

            <div class="space-y-1">
              <label class="font-semibold text-slate-700">ราคาจำหน่ายต่อหน่วย (บาท) *</label>
              <input
                v-model.number="newDrugForm.price"
                type="number"
                min="1"
                step="0.5"
                required
                class="w-full p-2.5 rounded-xl border border-slate-300 focus:border-blue-500 font-mono"
              >
            </div>

            <div class="space-y-1">
              <label class="font-semibold text-slate-700">จำนวนตั้งต้นในคลัง (หน่วย) *</label>
              <input
                v-model.number="newDrugForm.stock_quantity"
                type="number"
                min="1"
                required
                class="w-full p-2.5 rounded-xl border border-slate-300 focus:border-blue-500 font-mono"
              >
            </div>

            <div class="space-y-1">
              <label class="font-semibold text-slate-700">หน่วยบรรจุ (Unit) *</label>
              <input
                v-model="newDrugForm.unit"
                type="text"
                required
                placeholder="เช่น แผง (10 เม็ด), กล่อง, ขวด"
                class="w-full p-2.5 rounded-xl border border-slate-300 focus:border-blue-500"
              >
            </div>

            <div class="space-y-1">
              <label class="font-semibold text-slate-700">สภาวะการจัดเก็บ (Storage)</label>
              <select
                v-model="newDrugForm.storage"
                class="w-full p-2.5 rounded-xl border border-slate-300 focus:border-blue-500 bg-white"
              >
                <option value="15-25°C ควบคุมอุณหภูมิห้อง">15-25°C ควบคุมอุณหภูมิห้อง (มาตรฐาน GDP)</option>
                <option value="2-8°C แช่เย็น">2-8°C แช่เย็น (Cold Chain)</option>
                <option value="เก็บในที่แห้ง พ้นแสง">เก็บในที่แห้ง พ้นแสง</option>
              </select>
            </div>

          </div>

          <div class="space-y-1">
            <label class="font-semibold text-slate-700">สรรพคุณ / ข้อบ่งใช้ (Indications)</label>
            <input
              v-model="newDrugForm.indications"
              type="text"
              placeholder="บรรเทาอาการปวดศีรษะ เป็นไข้ ปวดกล้ามเนื้อ"
              class="w-full p-2.5 rounded-xl border border-slate-300 focus:border-blue-500"
            >
          </div>

          <div class="space-y-1">
            <label class="font-semibold text-slate-700">วิธีรับประทานตามฉลาก (Dosage Instructions)</label>
            <textarea
              v-model="newDrugForm.dosage"
              rows="2"
              class="w-full p-2.5 rounded-xl border border-slate-300 focus:border-blue-500"
              placeholder="รับประทานครั้งละ 1 เม็ด ทุก 4-6 ชั่วโมง เมื่อมีอาการ"
            ></textarea>
          </div>

          <!-- Buttons -->
          <div class="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
            <Button
              type="button"
              label="ยกเลิก"
              severity="secondary"
              text
              size="small"
              @click="showAddDrugModal = false"
            />
            <Button
              type="submit"
              label="ยืนยันลงทะเบียนยา"
              icon="pi pi-plus"
              severity="primary"
              size="small"
              :loading="isSubmittingNewDrug"
            />
          </div>
        </form>
      </div>
    </Dialog>

  </div>
</template>
