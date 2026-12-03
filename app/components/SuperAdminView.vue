<script setup lang="ts">
import { ref, onMounted } from 'vue';
import type { AuditLog, Pharmacy } from '../../shared/types';
import { useSwal } from '../composables/useSwal';

const emit = defineEmits<{
  (e: 'go-to-users'): void;
  (e: 'logout'): void;
}>();

const { alertSuccess, alertError } = useSwal();

const activeTab = ref<'AUDIT_LOGS' | 'PHARMACIES' | 'FINANCE'>('AUDIT_LOGS');
const auditLogs = ref<AuditLog[]>([]);
const integrity = ref<{ isValid: boolean; brokenIndex?: number }>({ isValid: true });
const pharmacies = ref<Pharmacy[]>([]);
const loading = ref(true);

async function fetchData() {
  loading.value = true;
  try {
    const logData = await $fetch<{ success: boolean; logs: AuditLog[]; integrity: any }>(
      '/api/admin/audit-logs'
    );
    auditLogs.value = logData.logs || [];
    integrity.value = logData.integrity || { isValid: true };

    pharmacies.value = [
      {
        pharmacy_id: 'pharmacy-chula',
        license_number: '10-1-6600123',
        name: 'ร้านยาเภสัชจุฬาพาณิชย์ (ข.ย.1)',
        address_text: '123 ถนนพระราม 1 ปทุมวัน กทม.',
        latitude: 13.7443,
        longitude: 100.5304,
        is_verified: true,
      },
      {
        pharmacy_id: 'pharmacy-sukhumvit',
        license_number: '10-1-6600456',
        name: 'ร้านยาเภสัชชุมชน สุขุมวิท (ข.ย.1)',
        address_text: '456 ถนนสุขุมวิท คลองเตย กทม.',
        latitude: 13.7312,
        longitude: 100.5698,
        is_verified: true,
      },
      {
        pharmacy_id: 'pharmacy-ari',
        license_number: '10-1-6600789',
        name: 'ร้านยาหมอยาอารีย์ (ข.ย.1)',
        address_text: '78 พหลโยธิน ซอย 7 พญาไท กทม.',
        latitude: 13.7795,
        longitude: 100.5447,
        is_verified: false,
      },
    ];
  } catch (err) {
    console.error('Error fetching admin data:', err);
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  fetchData();
});

async function handleVerifyPharmacy(pharmacyId: string, verify: boolean) {
  try {
    const data = await $fetch<{ success: boolean; message: string }>('/api/admin/verify', {
      method: 'POST',
      body: {
        type: 'PHARMACY',
        id: pharmacyId,
        status: verify ? 'VERIFIED' : 'REJECTED',
      },
    });

    await alertSuccess('ดำเนินการสำเร็จ', data.message);
    await fetchData();
  } catch (err: any) {
    await alertError('เกิดข้อผิดพลาด', err?.data?.message || err.message);
  }
}


function handleExportReport() {
  const csvContent =
    'data:text/csv;charset=utf-8,Timestamp,Actor,ActionType,ResourceTarget,SHA256Hash\n' +
    auditLogs.value
      .map((l: any) => `${l.created_at || l.timestamp},${l.actor_name || l.actor_id},${l.action_type || l.action},${l.resource_target || l.order_id},${l.payload_hash || l.sha256_hash}`)
      .join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `PharmaGo_Compliance_AuditLog_${Date.now()}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
    <!-- Super Admin Header Banner -->
    <div class="bg-gradient-to-r from-sky-50/80 via-white to-blue-50/50 rounded-2xl p-6 border border-blue-100 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div class="flex items-center gap-4 min-w-0">
        <div class="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-xs shrink-0">
          <i class="pi pi-shield text-2xl"></i>
        </div>
        <div class="min-w-0">
          <div class="flex items-center gap-2.5 flex-wrap">
            <h1 class="text-xl font-bold text-slate-900 tracking-tight">ศูนย์กำกับดูแลและการตรวจสอบมาตรฐานยา</h1>
            <Tag value="อย. & สภาเภสัชกรรม Compliance" severity="info" rounded class="text-xs font-mono" />
          </div>
          <p class="text-xs text-slate-500 mt-1 flex items-center gap-2 flex-wrap">
            <span>ระบบตรวจสอบห่วงโซ่การจ่ายยาตาม พ.ร.บ. ยา พ.ศ. 2510 และมาตรฐานคุ้มครองข้อมูลส่วนบุคคล (PDPA)</span>
          </p>
        </div>
      </div>

      <div class="flex items-center gap-2.5 shrink-0 flex-wrap">
        <Button
          severity="secondary"
          size="small"
          icon="pi pi-users"
          label="จัดการผู้ใช้ (User Management)"
          class="font-medium"
          @click="emit('go-to-users')"
        />

        <Button
          severity="secondary"
          variant="outlined"
          size="small"
          icon="pi pi-refresh"
          aria-label="รีเฟรชข้อมูล"
          @click="fetchData"
        />
      </div>
    </div>

    <!-- Navigation Sub-Tabs -->
    <div class="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
      <Button
        :severity="activeTab === 'AUDIT_LOGS' ? 'primary' : 'secondary'"
        :outlined="activeTab !== 'AUDIT_LOGS'"
        size="small"
        icon="pi pi-lock"
        label="บันทึก Audit Trail ปลอดการแก้ไข (Immutable Ledger)"
        @click="activeTab = 'AUDIT_LOGS'"
      />
      <Button
        :severity="activeTab === 'PHARMACIES' ? 'primary' : 'secondary'"
        :outlined="activeTab !== 'PHARMACIES'"
        size="small"
        icon="pi pi-building"
        label="ตรวจสอบใบอนุญาต ข.ย.1 ร้านขายยา"
        @click="activeTab = 'PHARMACIES'"
      />
      <Button
        :severity="activeTab === 'FINANCE' ? 'primary' : 'secondary'"
        :outlined="activeTab !== 'FINANCE'"
        size="small"
        icon="pi pi-wallet"
        label="ระบบ Escrow Wallet & การจัดสรรรายได้"
        @click="activeTab = 'FINANCE'"
      />
    </div>

    <!-- Tab 1: Immutable Audit Trail -->
    <div v-if="activeTab === 'AUDIT_LOGS'" class="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
      <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <div class="flex items-center gap-2">
            <h3 class="font-bold text-slate-900 text-base">
              บันทึกประวัติธุรกรรมการจ่ายยาควบคุม (Cryptographic SHA-256 Chain)
            </h3>
            <Tag
              :value="integrity.isValid ? 'ห่วงโซ่แฮชถูกต้องสมบูรณ์ (Verified)' : 'Chain Tampered!'"
              :severity="integrity.isValid ? 'success' : 'danger'"
              rounded
            />
          </div>
          <p class="text-xs text-slate-500 mt-1">
            จัดเก็บข้อมูลตามข้อกำหนด อย. อย่างน้อย 5 ปี และเชื่อมโยงด้วย Block Hash ป้องกันการแทรกแซงย้อนหลัง
          </p>
        </div>

        <Button
          severity="primary"
          size="small"
          icon="pi pi-download"
          label="ส่งออกรายงาน Audit (CSV)"
          @click="handleExportReport"
        />
      </div>

      <!-- PrimeVue DataTable -->
      <DataTable
        :value="auditLogs"
        stripedRows
        tableStyle="min-width: 50rem"
        class="text-xs"
        paginator
        :rows="10"
      >
        <Column header="วัน-เวลา (Timestamp)" style="width: 18%">
          <template #body="{ data }">
            <span class="font-mono text-slate-500">{{ data.created_at || data.timestamp }}</span>
          </template>
        </Column>

        <Column header="ผู้ปฏิบัติการ (Actor)" style="width: 20%">
          <template #body="{ data }">
            <span class="font-bold text-slate-900">{{ data.actor_name || data.actor_id }}</span>
          </template>
        </Column>

        <Column header="ประเภทกิจกรรม (Action)" style="width: 22%">
          <template #body="{ data }">
            <Tag :value="data.action_type || data.action" severity="info" size="small" />
          </template>
        </Column>

        <Column header="เป้าหมาย (Resource)" style="width: 20%">
          <template #body="{ data }">
            <span class="text-slate-700">{{ data.resource_target || data.order_id }}</span>
          </template>
        </Column>

        <Column header="SHA-256 Hash" style="width: 20%">
          <template #body="{ data }">
            <span class="font-mono text-[11px] text-teal-700 font-bold">
              {{ (data.payload_hash || data.sha256_hash || '').substring(0, 10) }}...{{ (data.payload_hash || data.sha256_hash || '').slice(-6) }}
            </span>
          </template>
        </Column>
      </DataTable>
    </div>

    <!-- Tab 2: Pharmacy Verification -->
    <div v-if="activeTab === 'PHARMACIES'" class="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
      <div class="border-b border-slate-100 pb-3">
        <h3 class="font-bold text-slate-900 text-base">
          ตรวจสอบและรับรองสถานะร้านขายยาแผนปัจจุบัน (ข.ย.1)
        </h3>
        <p class="text-xs text-slate-500 mt-1">
          เฉพาะร้านขายยาที่ผ่านการตรวจประเมินสถานที่และมีใบอนุญาต ข.ย.1 ที่ถูกต้องจาก อย. จึงจะได้รับสิทธิ์จำหน่ายยา Tier 2 และ 3
        </p>
      </div>

      <div class="space-y-3 pt-2">
        <div
          v-for="pharmacy in pharmacies"
          :key="pharmacy.pharmacy_id"
          class="p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-slate-50 text-xs"
        >
          <div>
            <div class="flex items-center gap-2">
              <h4 class="font-bold text-slate-900 text-sm">{{ pharmacy.name }}</h4>
              <Tag
                :value="pharmacy.is_verified ? 'รับรองแล้ว (Verified ข.ย.1)' : 'รอการตรวจสถานที่'"
                :severity="pharmacy.is_verified ? 'success' : 'warn'"
                rounded
              />
            </div>
            <p class="text-slate-600 mt-1">
              เลขที่ใบอนุญาตขายยา: <strong class="font-mono text-slate-800">{{ pharmacy.license_number }}</strong>
            </p>
            <p class="text-slate-400 mt-0.5">{{ pharmacy.address_text }}</p>
          </div>

          <div class="flex items-center gap-2">
            <Button
              v-if="pharmacy.is_verified"
              label="ระงับใบอนุญาตชั่วคราว"
              severity="danger"
              outlined
              size="small"
              @click="handleVerifyPharmacy(pharmacy.pharmacy_id, false)"
            />
            <Button
              v-else
              label="อนุมัติการรับรอง (Approve ข.ย.1)"
              severity="primary"
              size="small"
              @click="handleVerifyPharmacy(pharmacy.pharmacy_id, true)"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Tab 3: Finance & Commission Splitter -->
    <div v-if="activeTab === 'FINANCE'" class="space-y-4">
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <span class="text-xs text-slate-500 font-semibold">ส่วนแบ่งร้านยา ข.ย.1 (80%)</span>
          <p class="text-2xl font-black text-slate-900 font-mono">฿37,600.00</p>
          <p class="text-xs text-teal-700">ปลดล็อกเข้าบัญชีร้านยาทันทีเมื่อส่งมอบสำเร็จ</p>
        </div>

        <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <span class="text-xs text-slate-500 font-semibold">ค่ารอบจัดส่งไรเดอร์ (15%)</span>
          <p class="text-2xl font-black text-slate-900 font-mono">฿7,050.00</p>
          <p class="text-xs text-slate-500">เฉลี่ย ฿65.00 ต่อคำสั่งซื้อสำเร็จ</p>
        </div>

        <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <span class="text-xs text-slate-500 font-semibold">PharmaGo แพลตฟอร์ม (5%)</span>
          <p class="text-2xl font-black text-slate-900 font-mono">฿2,350.00</p>
          <p class="text-xs text-slate-500">ค่าบำรุงรักษาระบบและรักษาความปลอดภัยข้อมูล</p>
        </div>
      </div>

      <div class="bg-white rounded-2xl p-6 border border-slate-200 text-xs text-slate-600 space-y-2">
        <h4 class="font-bold text-slate-900 text-sm">กลไก Escrow Wallet & Automated Splitter:</h4>
        <p class="leading-relaxed">
          เมื่อผู้ป่วยทำรายการชำระเงินผ่าน PromptPay เงินจะถูกค้างรับไว้ที่ Escrow Wallet กลาง (บัญชีคุ้มครองผู้บริโภค)
          และจะทำการแบ่งจ่าย (Split Commission) อัตโนมัติเมื่อคำสั่งซื้อถูกบันทึกสถานะ <code>DELIVERED</code>
          พร้อมบันทึก Hash ลงใน Immutable Audit Log เพื่อป้องกันข้อพิพาทและการทุจริต
        </p>
      </div>
    </div>
  </div>
</template>
