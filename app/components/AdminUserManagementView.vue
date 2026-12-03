<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import type { User, UserRole } from '../../shared/types';
import { useSwal } from '../composables/useSwal';

const emit = defineEmits<{
  (e: 'go-to-audit'): void;
  (e: 'logout'): void;
}>();

const { alertSuccess, alertError, alertWarning, confirmAction } = useSwal();

const users = ref<User[]>([]);
const loading = ref(true);
const searchQuery = ref('');
const selectedRole = ref<UserRole | 'ALL'>('ALL');

// Add User Modal
const showAddUserModal = ref(false);
const isSubmittingUser = ref(false);
const newUserForm = ref({
  username: '',
  name: '',
  phone_number: '',
  password: '',
  role: 'CUSTOMER' as UserRole,
  license_number: '',
  vehicle_plate: '',
  allergies: '',
  email: '',
});

async function fetchUsers() {
  loading.value = true;
  try {
    const data = await $fetch<{ success: boolean; users: User[] }>('/api/admin/users');
    users.value = data.users || [];
  } catch (err) {
    console.error('Error fetching users:', err);
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  fetchUsers();
});

const filteredUsers = computed(() => {
  return users.value.filter((u) => {
    const matchQuery =
      !searchQuery.value ||
      u.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      u.phone_number.includes(searchQuery.value) ||
      (u.license_number && u.license_number.toLowerCase().includes(searchQuery.value.toLowerCase()));
    const matchRole = selectedRole.value === 'ALL' || u.role === selectedRole.value;
    return matchQuery && matchRole;
  });
});

async function handleToggleStatus(user: User) {
  const nextStatus = user.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
  const confirmMsg = nextStatus === 'SUSPENDED'
    ? `คุณต้องการระงับสิทธิ์การใช้งานของ "${user.name}" ใช่หรือไม่?`
    : `คุณต้องการเปิดใช้งานบัญชีของ "${user.name}" อีกครั้งใช่หรือไม่?`;

  const confirmed = await confirmAction({
    title: 'ยืนยันการเปลี่ยนสถานะผู้ใช้',
    text: confirmMsg,
    confirmButtonText: nextStatus === 'SUSPENDED' ? 'ระงับสิทธิ์' : 'เปิดใช้งาน',
    isDanger: nextStatus === 'SUSPENDED',
  });

  if (!confirmed) return;

  try {
    const res = await $fetch<{ success: boolean; message: string }>('/api/admin/users', {
      method: 'POST',
      body: {
        action: 'TOGGLE_STATUS',
        user_id: user.user_id || user.id,
        status: nextStatus,
      },
    });

    await alertSuccess('สำเร็จ', res.message);
    await fetchUsers();
  } catch (err: any) {
    await alertError('เกิดข้อผิดพลาด', err?.data?.message || err.message);
  }
}

async function handleCreateUser() {
  if (!newUserForm.value.name || !newUserForm.value.phone_number) {
    await alertWarning('กรุณากรอกข้อมูล', 'กรุณากรอกชื่อและหมายเลขโทรศัพท์ให้ครบถ้วน');
    return;
  }

  isSubmittingUser.value = true;
  try {
    const res = await $fetch<{ success: boolean; message: string }>('/api/admin/users', {
      method: 'POST',
      body: {
        action: 'CREATE_USER',
        new_user: newUserForm.value,
      },
    });

    isSubmittingUser.value = false;
    showAddUserModal.value = false;
    newUserForm.value = {
      username: '',
      name: '',
      phone_number: '',
      password: '',
      role: 'CUSTOMER',
      license_number: '',
      vehicle_plate: '',
      allergies: '',
      email: '',
    };
    await fetchUsers();
    await alertSuccess('สำเร็จ', res.message);
  } catch (err: any) {
    isSubmittingUser.value = false;
    await alertError('เกิดข้อผิดพลาด', err?.data?.message || err.message);
  } finally {
    isSubmittingUser.value = false;
  }
}

// Edit User Modal
const showEditUserModal = ref(false);
const isUpdatingUser = ref(false);
const editUserForm = ref({
  user_id: '',
  username: '',
  name: '',
  phone_number: '',
  password: '',
  role: 'CUSTOMER' as UserRole,
  license_number: '',
  vehicle_plate: '',
  allergies: '',
  email: '',
});

function openEditModal(user: User) {
  editUserForm.value = {
    user_id: user.user_id || user.id || '',
    username: user.username || '',
    name: user.name || '',
    phone_number: user.phone_number || '',
    password: '',
    role: user.role,
    license_number: user.license_number || '',
    vehicle_plate: user.vehicle_plate || '',
    allergies: Array.isArray(user.allergies) ? user.allergies.join(', ') : '',
    email: user.useremail || user.email || '',
  };
  showEditUserModal.value = true;
}

async function handleUpdateUser() {
  if (!editUserForm.value.name || !editUserForm.value.phone_number) {
    await alertWarning('กรุณากรอกข้อมูล', 'กรุณากรอกชื่อและหมายเลขโทรศัพท์ให้ครบถ้วน');
    return;
  }

  isUpdatingUser.value = true;
  try {
    const res = await $fetch<{ success: boolean; message: string }>('/api/admin/users', {
      method: 'PUT',
      body: editUserForm.value,
    });
    isUpdatingUser.value = false;
    showEditUserModal.value = false;
    await fetchUsers();
    await alertSuccess('สำเร็จ', res.message);
  } catch (err: any) {
    isUpdatingUser.value = false;
    await alertError('เกิดข้อผิดพลาด', err?.data?.message || err.message);
  } finally {
    isUpdatingUser.value = false;
  }
}

async function handleDeleteUser(user: User) {
  const confirmed = await confirmAction({
    title: 'ยืนยันการลบผู้ใช้งาน',
    text: `คุณต้องการลบผู้ใช้งาน "${user.name}" ออกจากระบบถาวรใช่หรือไม่?`,
    confirmButtonText: 'ลบผู้ใช้งาน',
    isDanger: true,
  });

  if (!confirmed) return;

  try {
    const res = await $fetch<{ success: boolean; message: string }>('/api/admin/users', {
      method: 'DELETE',
      body: { user_id: user.user_id || user.id },
    });
    await alertSuccess('สำเร็จ', res.message);
    await fetchUsers();
  } catch (err: any) {
    await alertError('เกิดข้อผิดพลาด', err?.data?.message || err.message);
  }
}


function getRoleBadge(role: UserRole) {
  switch (role) {
    case 'CUSTOMER':
      return { label: 'ผู้ป่วย / ลูกค้า', severity: 'info' as const, icon: 'pi pi-user' };
    case 'PHARMACIST':
      return { label: 'เภสัชกร ข.ย.1', severity: 'success' as const, icon: 'pi pi-building' };
    case 'RIDER':
      return { label: 'ไรเดอร์ส่งยา GDP', severity: 'warn' as const, icon: 'pi pi-compass' };
    case 'SUPER_ADMIN':
      return { label: 'เจ้าหน้าที่ อย. (Admin)', severity: 'danger' as const, icon: 'pi pi-shield' };
    default:
      return { label: role, severity: 'secondary' as const, icon: 'pi pi-user' };
  }
}
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
    <!-- Admin User Management Banner -->
    <div class="bg-gradient-to-r from-sky-50/80 via-white to-blue-50/50 rounded-2xl p-6 border border-blue-100 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div class="flex items-center gap-4 min-w-0">
        <div class="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-xs shrink-0">
          <i class="pi pi-users text-2xl"></i>
        </div>
        <div class="min-w-0">
          <div class="flex items-center gap-2.5 flex-wrap">
            <h1 class="text-xl font-bold text-slate-900 tracking-tight">ระบบจัดการผู้ใช้งานและสิทธิ์ (RBAC User Control)</h1>
            <Tag value="สำนักงานคณะกรรมการอาหารและยา (อย.)" severity="info" rounded class="text-xs font-mono" />
          </div>
          <p class="text-xs text-slate-500 mt-1 flex items-center gap-2 flex-wrap">
            <span>ควบคุมการเข้าถึงระบบตามบทบาทผู้ใช้ (Role-Based Access Control) ตามมาตรฐานความมั่นคงปลอดภัย พ.ร.บ. ยา</span>
          </p>
        </div>
      </div>

      <div class="flex items-center gap-2.5 shrink-0 flex-wrap">
        <Button
          severity="secondary"
          size="small"
          icon="pi pi-shield"
          label="ตรวจสอบ อย. (Audit Logs)"
          class="font-medium"
          @click="emit('go-to-audit')"
        />

        <Button
          severity="primary"
          size="small"
          icon="pi pi-user-plus"
          label="เพิ่มผู้ใช้งานใหม่ (+ Add User)"
          class="font-bold shadow-xs"
          @click="showAddUserModal = true"
        />

        <Button
          severity="secondary"
          variant="outlined"
          size="small"
          icon="pi pi-refresh"
          aria-label="รีเฟรชข้อมูล"
          @click="fetchUsers"
        />
      </div>
    </div>

    <!-- Quick User Counts -->
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
      <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-1">
        <span class="text-xs text-slate-500">ผู้ป่วย / ลูกค้า</span>
        <div class="text-2xl font-black text-blue-700 font-mono">
          {{ users.filter(u => u.role === 'CUSTOMER').length }} บัญชี
        </div>
        <div class="text-[11px] text-slate-400">ตรวจสอบประวัติแพ้ยา</div>
      </div>

      <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-1">
        <span class="text-xs text-slate-500">เภสัชกร ข.ย.1</span>
        <div class="text-2xl font-black text-emerald-700 font-mono">
          {{ users.filter(u => u.role === 'PHARMACIST').length }} บัญชี
        </div>
        <div class="text-[11px] text-emerald-600 font-semibold">ใบประกอบวิชาชีพรับรองแล้ว</div>
      </div>

      <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-1">
        <span class="text-xs text-slate-500">ไรเดอร์ส่งยา GDP</span>
        <div class="text-2xl font-black text-amber-600 font-mono">
          {{ users.filter(u => u.role === 'RIDER').length }} บัญชี
        </div>
        <div class="text-[11px] text-slate-400">ผ่านการตรวจประวัติ KYC</div>
      </div>

      <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-1">
        <span class="text-xs text-slate-500">เจ้าหน้าที่ อย. (Admin)</span>
        <div class="text-2xl font-black text-rose-700 font-mono">
          {{ users.filter(u => u.role === 'SUPER_ADMIN').length }} บัญชี
        </div>
        <div class="text-[11px] text-slate-400">ตรวจสอบสิทธิ์ระดับ Root</div>
      </div>
    </div>

    <!-- Users DataTable & Filters -->
    <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <h2 class="text-base font-bold text-slate-900">รายชื่อผู้ใช้งานในระบบทั้งหมด</h2>
          <p class="text-xs text-slate-500 mt-0.5">สามารถค้นหา กรองสิทธิ์ และระงับ/เปิดใช้งานบัญชีได้ทันที</p>
        </div>

        <!-- Role Filter Buttons -->
        <div class="flex flex-wrap items-center gap-2">
          <Button
            :severity="selectedRole === 'ALL' ? 'primary' : 'secondary'"
            :outlined="selectedRole !== 'ALL'"
            size="small"
            label="ทั้งหมด"
            @click="selectedRole = 'ALL'"
          />
          <Button
            :severity="selectedRole === 'CUSTOMER' ? 'info' : 'secondary'"
            :outlined="selectedRole !== 'CUSTOMER'"
            size="small"
            label="ลูกค้า"
            @click="selectedRole = 'CUSTOMER'"
          />
          <Button
            :severity="selectedRole === 'PHARMACIST' ? 'success' : 'secondary'"
            :outlined="selectedRole !== 'PHARMACIST'"
            size="small"
            label="เภสัชกร"
            @click="selectedRole = 'PHARMACIST'"
          />
          <Button
            :severity="selectedRole === 'RIDER' ? 'warn' : 'secondary'"
            :outlined="selectedRole !== 'RIDER'"
            size="small"
            label="ไรเดอร์"
            @click="selectedRole = 'RIDER'"
          />
          <Button
            :severity="selectedRole === 'SUPER_ADMIN' ? 'danger' : 'secondary'"
            :outlined="selectedRole !== 'SUPER_ADMIN'"
            size="small"
            label="อย."
            @click="selectedRole = 'SUPER_ADMIN'"
          />
        </div>
      </div>

      <!-- Search Input -->
      <div class="p-inputgroup max-w-md">
        <span class="p-inputgroup-addon bg-slate-50 text-slate-400">
          <i class="pi pi-search"></i>
        </span>
        <InputText
          v-model="searchQuery"
          placeholder="ค้นหาชื่อผู้ใช้ เบอร์โทร หรือเลขใบอนุญาต..."
          class="text-sm"
        />
      </div>

      <!-- PrimeVue DataTable -->
      <DataTable
        :value="filteredUsers"
        stripedRows
        tableStyle="min-width: 50rem"
        class="text-xs"
        paginator
        :rows="10"
      >
        <Column header="ผู้ใช้งาน / เบอร์โทร" style="width: 25%">
          <template #body="{ data }">
            <div>
              <div class="font-bold text-slate-900 text-sm">{{ data.name }}</div>
              <div class="font-mono text-slate-500">{{ data.phone_number }}</div>
              <div v-if="data.email" class="text-[11px] text-slate-400">{{ data.email }}</div>
            </div>
          </template>
        </Column>

        <Column header="บทบาท (Role)" style="width: 20%">
          <template #body="{ data }">
            <Tag
              :value="getRoleBadge(data.role).label"
              :severity="getRoleBadge(data.role).severity"
              rounded
            />
          </template>
        </Column>

        <Column header="ข้อมูลใบอนุญาต / ยานพาหนะ" style="width: 25%">
          <template #body="{ data }">
            <div v-if="data.role === 'PHARMACIST'" class="text-emerald-800 font-semibold">
              <i class="pi pi-verified text-emerald-600 mr-1"></i>
              <span>{{ data.license_number || 'ภ.12345 (ข.ย.1)' }}</span>
            </div>
            <div v-else-if="data.role === 'RIDER'" class="text-amber-800 font-mono">
              <i class="pi pi-car text-amber-600 mr-1"></i>
              <span>{{ data.vehicle_plate || '1กข-999 กทม' }}</span>
            </div>
            <div v-else-if="data.role === 'CUSTOMER'" class="text-slate-600">
              <span v-if="data.allergies && data.allergies.length > 0" class="text-rose-600 font-semibold">
                แพ้ยา: {{ data.allergies.join(', ') }}
              </span>
              <span v-else class="text-slate-400">ไม่มีประวัติแพ้ยา</span>
            </div>
            <div v-else class="text-slate-500 font-mono text-[11px]">
              สิทธิ์ผู้ดูแลระบบ อย. สูงสุด
            </div>
          </template>
        </Column>

        <Column header="สถานะบัญชี" style="width: 15%">
          <template #body="{ data }">
            <Tag
              :value="data.status === 'SUSPENDED' ? 'ถูกระงับสิทธิ์' : 'ใช้งานได้ปกติ (Active)'"
              :severity="data.status === 'SUSPENDED' ? 'danger' : 'success'"
              rounded
              size="small"
            />
          </template>
        </Column>

        <Column header="การจัดการ" style="width: 22%" alignFrozen="right">
          <template #body="{ data }">
            <div class="flex items-center gap-1.5 flex-wrap">
              <Button
                severity="info"
                outlined
                size="small"
                icon="pi pi-pencil"
                aria-label="แก้ไข"
                v-tooltip.top="'แก้ไขข้อมูล'"
                @click="openEditModal(data)"
              />
              <Button
                v-if="data.status === 'SUSPENDED'"
                severity="success"
                size="small"
                icon="pi pi-check-circle"
                label="ปลดระงับ"
                @click="handleToggleStatus(data)"
              />
              <Button
                v-else
                severity="warning"
                outlined
                size="small"
                icon="pi pi-ban"
                label="ระงับ"
                @click="handleToggleStatus(data)"
              />
              <Button
                severity="danger"
                outlined
                size="small"
                icon="pi pi-trash"
                aria-label="ลบ"
                v-tooltip.top="'ลบผู้ใช้'"
                @click="handleDeleteUser(data)"
              />
            </div>
          </template>
        </Column>
      </DataTable>
    </div>

    <!-- Add New User Modal -->
    <Dialog
      v-model:visible="showAddUserModal"
      modal
      header="เพิ่มผู้ใช้งานใหม่ในระบบ (Add System User)"
      :style="{ width: '500px' }"
    >
      <div class="space-y-4 pt-2 text-xs">
        <div>
          <label class="font-bold text-slate-700 block mb-1">ชื่อผู้ใช้ (Username)</label>
          <InputText
            v-model="newUserForm.username"
            placeholder="เช่น somchai99"
            class="w-full text-sm"
          />
        </div>

        <div>
          <label class="font-bold text-slate-700 block mb-1">ชื่อ-นามสกุล (Fullname) *</label>
          <InputText
            v-model="newUserForm.name"
            placeholder="เช่น ภญ.พัชรี สว่างจิต หรือ นายอนุชา ใจมั่น"
            class="w-full text-sm"
          />
        </div>

        <div>
          <label class="font-bold text-slate-700 block mb-1">หมายเลขโทรศัพท์ (Login Phone) *</label>
          <InputText
            v-model="newUserForm.phone_number"
            placeholder="08x-xxx-xxxx"
            class="w-full font-mono text-sm"
          />
        </div>

        <div>
          <label class="font-bold text-slate-700 block mb-1">รหัสผ่าน (Password)</label>
          <InputText
            v-model="newUserForm.password"
            type="password"
            placeholder="ค่าเริ่มต้น: Password123 (หากเว้นว่าง)"
            class="w-full text-sm"
          />
        </div>

        <div>
          <label class="font-bold text-slate-700 block mb-1">บทบาทผู้ใช้งาน (Role) *</label>
          <select
            v-model="newUserForm.role"
            class="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-xs font-semibold focus:outline-none focus:border-blue-500"
          >
            <option value="CUSTOMER">ผู้ป่วย / ลูกค้า (Customer)</option>
            <option value="PHARMACIST">เภสัชกร ข.ย.1 (Pharmacist)</option>
            <option value="RIDER">ไรเดอร์ส่งยา (Rider GDP)</option>
            <option value="SUPER_ADMIN">เจ้าหน้าที่ อย. (Super Admin)</option>
          </select>
        </div>

        <div v-if="newUserForm.role === 'PHARMACIST'">
          <label class="font-bold text-slate-700 block mb-1">เลขที่ใบประกอบวิชาชีพเภสัชกรรม (ภ.)</label>
          <InputText
            v-model="newUserForm.license_number"
            placeholder="เช่น ภ.54321 (ร้านยาเภสัชสุขใจ ข.ย.1)"
            class="w-full text-sm"
          />
        </div>

        <div v-if="newUserForm.role === 'RIDER'">
          <label class="font-bold text-slate-700 block mb-1">ป้ายทะเบียนยานพาหนะ</label>
          <InputText
            v-model="newUserForm.vehicle_plate"
            placeholder="เช่น 3กข-1234 กทม (กล่องเก็บยา GDP)"
            class="w-full text-sm"
          />
        </div>

        <div v-if="newUserForm.role === 'CUSTOMER'">
          <label class="font-bold text-slate-700 block mb-1">ประวัติแพ้ยา (Allergy Group)</label>
          <InputText
            v-model="newUserForm.allergies"
            placeholder="เช่น Penicillin, Aspirin (คั่นด้วยจุลภาค)"
            class="w-full text-sm"
          />
        </div>

        <div>
          <label class="font-bold text-slate-700 block mb-1">อีเมลติดต่อ (Email)</label>
          <InputText
            v-model="newUserForm.email"
            placeholder="user@example.com"
            class="w-full text-sm"
          />
        </div>

        <div class="flex justify-end gap-2 pt-3 border-t border-slate-100">
          <Button
            label="ยกเลิก"
            severity="secondary"
            text
            size="small"
            @click="showAddUserModal = false"
          />
          <Button
            label="บันทึกผู้ใช้ใหม่"
            icon="pi pi-check"
            severity="primary"
            size="small"
            :loading="isSubmittingUser"
            @click="handleCreateUser"
          />
        </div>
      </div>
    </Dialog>

    <!-- Edit User Modal -->
    <Dialog
      v-model:visible="showEditUserModal"
      modal
      header="แก้ไขข้อมูลผู้ใช้งาน (Edit System User)"
      :style="{ width: '500px' }"
    >
      <div class="space-y-4 pt-2 text-xs">
        <div>
          <label class="font-bold text-slate-700 block mb-1">ชื่อผู้ใช้ (Username)</label>
          <InputText v-model="editUserForm.username" class="w-full text-sm" />
        </div>

        <div>
          <label class="font-bold text-slate-700 block mb-1">ชื่อ-นามสกุล (Fullname) *</label>
          <InputText v-model="editUserForm.name" class="w-full text-sm" />
        </div>

        <div>
          <label class="font-bold text-slate-700 block mb-1">หมายเลขโทรศัพท์ *</label>
          <InputText v-model="editUserForm.phone_number" class="w-full font-mono text-sm" />
        </div>

        <div>
          <label class="font-bold text-slate-700 block mb-1">รหัสผ่านใหม่ (เว้นว่างถ้าไม่เปลี่ยน)</label>
          <InputText
            v-model="editUserForm.password"
            type="password"
            placeholder="กรอกเฉพาะเมื่อต้องการเปลี่ยนรหัสผ่าน"
            class="w-full text-sm"
          />
        </div>

        <div>
          <label class="font-bold text-slate-700 block mb-1">บทบาทผู้ใช้งาน (Role) *</label>
          <select
            v-model="editUserForm.role"
            class="w-full p-2.5 border border-slate-300 rounded-xl bg-white text-xs font-semibold focus:outline-none focus:border-blue-500"
          >
            <option value="CUSTOMER">ผู้ป่วย / ลูกค้า (Customer)</option>
            <option value="PHARMACIST">เภสัชกร ข.ย.1 (Pharmacist)</option>
            <option value="RIDER">ไรเดอร์ส่งยา (Rider GDP)</option>
            <option value="SUPER_ADMIN">เจ้าหน้าที่ อย. (Super Admin)</option>
          </select>
        </div>

        <div v-if="editUserForm.role === 'PHARMACIST'">
          <label class="font-bold text-slate-700 block mb-1">เลขที่ใบประกอบวิชาชีพ (ภ.)</label>
          <InputText v-model="editUserForm.license_number" class="w-full text-sm" />
        </div>

        <div v-if="editUserForm.role === 'RIDER'">
          <label class="font-bold text-slate-700 block mb-1">ป้ายทะเบียนยานพาหนะ</label>
          <InputText v-model="editUserForm.vehicle_plate" class="w-full text-sm" />
        </div>

        <div v-if="editUserForm.role === 'CUSTOMER'">
          <label class="font-bold text-slate-700 block mb-1">ประวัติแพ้ยา (Allergy Group)</label>
          <InputText v-model="editUserForm.allergies" class="w-full text-sm" />
        </div>

        <div>
          <label class="font-bold text-slate-700 block mb-1">อีเมลติดต่อ (Email)</label>
          <InputText v-model="editUserForm.email" class="w-full text-sm" />
        </div>

        <div class="flex justify-end gap-2 pt-3 border-t border-slate-100">
          <Button
            label="ยกเลิก"
            severity="secondary"
            text
            size="small"
            @click="showEditUserModal = false"
          />
          <Button
            label="บันทึกการแก้ไข"
            icon="pi pi-check"
            severity="primary"
            size="small"
            :loading="isUpdatingUser"
            @click="handleUpdateUser"
          />
        </div>
      </div>
    </Dialog>
  </div>
</template>
