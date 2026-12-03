<script setup lang="ts">
import { ref, computed } from 'vue';
import type { User, UserRole } from '../../shared/types';

const emit = defineEmits<{
  (e: 'login-success', user: User): void;
}>();

const authMode = ref<'LOGIN' | 'REGISTER'>('LOGIN');
const selectedRole = ref<UserRole>('CUSTOMER');
const phone = ref('081-111-1111');
const password = ref('Password123');
const loading = ref(false);
const errorMessage = ref('');

const registerForm = ref({
  username: '',
  name: '',
  phone_number: '',
  email: '',
  allergies: '',
  role: 'CUSTOMER' as UserRole,
  license_number: '',
  vehicle_plate: '',
  password: '',
  confirmPassword: '',
});

const registerRoleOptions = [
  { label: 'ผู้ป่วย / ลูกค้า (Customer)', value: 'CUSTOMER' as UserRole },
  { label: 'เภสัชกร ข.ย.1 (Pharmacist)', value: 'PHARMACIST' as UserRole },
  { label: 'ไรเดอร์ส่งยา (Rider)', value: 'RIDER' as UserRole },
];

const accounts = [
  {
    role: 'CUSTOMER' as UserRole,
    label: 'ผู้ป่วย / ลูกค้า',
    name: 'คุณสมชาย ใจดี',
    phone: '081-111-1111',
    desc: 'สั่งยาด่วน 45 นาที แนบใบสั่งยา ตรวจสอบประวัติแพ้ยา',
    badge: 'ผู้ใช้ทั่วไป',
    icon: 'pi pi-user',
    severity: 'info' as const,
  },
  {
    role: 'PHARMACIST' as UserRole,
    label: 'เภสัชกร ข.ย.1',
    name: 'ภญ.พรทิพย์ สุขใจ (ภ.12345)',
    phone: '082-222-2222',
    desc: 'ร้านยาเภสัชจุฬาพาณิชย์ ใบอนุญาต ข.ย.1 เลขที่ 10-1-6600123',
    badge: 'ใบอนุญาต ข.ย.1',
    icon: 'pi pi-building',
    severity: 'success' as const,
  },
  {
    role: 'RIDER' as UserRole,
    label: 'ไรเดอร์ส่งยา',
    name: 'นายสมศักดิ์ ไรเดอร์',
    phone: '083-333-3333',
    desc: 'ยานพาหนะ 1กข-999 กทม | ผ่านการตรวจสอบประวัติอาชญากรรม',
    badge: 'KYC Verified',
    icon: 'pi pi-compass',
    severity: 'warn' as const,
  },
  {
    role: 'SUPER_ADMIN' as UserRole,
    label: 'เจ้าหน้าที่ อย.',
    name: 'ดร.ณัฐพล บริหาร',
    phone: '089-999-9999',
    desc: 'กำกับดูแลมาตรฐานความปลอดภัยทางเภสัชกรรม และตรวจสอบ Audit Trail',
    badge: 'Super Admin',
    icon: 'pi pi-shield',
    severity: 'danger' as const,
  },
];

const currentAccount = computed(() => {
  return accounts.find((a) => a.role === selectedRole.value) || accounts[0];
});

function handleSelectRole(acc: (typeof accounts)[0]) {
  selectedRole.value = acc.role;
  phone.value = acc.phone;
  errorMessage.value = '';
}

async function handleLogin() {
  loading.value = true;
  errorMessage.value = '';

  try {
    const identifier = phone.value.trim();
    const res = await $fetch<{ success: boolean; user: User; error?: string }>('/api/auth/login', {
      method: 'POST',
      body: {
        identifier,
        phone_number: identifier,
        password: password.value,
      },
    });

    if (res && res.user) {
      emit('login-success', res.user);
    } else {
      errorMessage.value = res.error || 'ชื่อผู้ใช้ เบอร์โทรศัพท์ หรือรหัสผ่านไม่ถูกต้อง';
    }
  } catch (err: any) {
    errorMessage.value = err?.data?.message || err?.data?.statusMessage || err?.message || 'ไม่สามารถติดต่อเซิร์ฟเวอร์ได้';
  } finally {
    loading.value = false;
  }
}

async function handleRegister() {
  errorMessage.value = '';

  if (!registerForm.value.name.trim() || !registerForm.value.phone_number.trim() || !registerForm.value.password) {
    errorMessage.value = 'กรุณากรอกชื่อ-นามสกุล เบอร์โทรศัพท์ และรหัสผ่านให้ครบถ้วน';
    return;
  }

  if (registerForm.value.password.length < 4) {
    errorMessage.value = 'รหัสผ่านต้องมีอย่างน้อย 4 ตัวอักษร';
    return;
  }

  if (registerForm.value.password !== registerForm.value.confirmPassword) {
    errorMessage.value = 'รหัสผ่านและยืนยันรหัสผ่านไม่ตรงกัน';
    return;
  }

  loading.value = true;
  try {
    const res = await $fetch<{ success: boolean; user: User; message?: string }>('/api/auth/register', {
      method: 'POST',
      body: {
        username: registerForm.value.username.trim(),
        name: registerForm.value.name.trim(),
        phone_number: registerForm.value.phone_number.trim(),
        email: registerForm.value.email.trim(),
        allergies: registerForm.value.allergies.trim(),
        role: registerForm.value.role,
        license_number: registerForm.value.license_number.trim(),
        vehicle_plate: registerForm.value.vehicle_plate.trim(),
        password: registerForm.value.password,
      },
    });

    if (res && res.user) {
      emit('login-success', res.user);
    }
  } catch (err: any) {
    errorMessage.value = err?.data?.message || err?.data?.statusMessage || err?.message || 'ไม่สามารถสมัครสมาชิกได้';
  } finally {
    loading.value = false;
  }
}

async function handleQuickLogin(acc: (typeof accounts)[0]) {
  loading.value = true;
  errorMessage.value = '';
  selectedRole.value = acc.role;
  phone.value = acc.phone;

  try {
    const res = await $fetch<{ success: boolean; user: User; error?: string }>('/api/auth/login', {
      method: 'POST',
      body: { role_override: acc.role },
    });

    if (res && res.user) {
      emit('login-success', res.user);
    }
  } catch (err: any) {
    errorMessage.value = err?.data?.message || err?.message || 'เกิดข้อผิดพลาดในการเข้าสู่ระบบทดสอบ';
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col font-sans">
    <!-- Top Utility Bar -->
    <div class="border-b border-slate-200 bg-white/95 backdrop-blur-md px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between text-sm sticky top-0 z-20">
      <div class="flex items-center gap-3">
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold shadow-xs">
            <i class="pi pi-shield text-base"></i>
          </div>
          <span class="font-black text-slate-900 tracking-tight font-mono text-base">
            PHARMAGO<span class="text-blue-600">.IAM</span>
          </span>
        </div>
      </div>

      <div class="flex items-center gap-3 font-mono text-xs sm:text-sm">
        <Tag value="ข.ย.1 CERTIFIED" severity="info" rounded />
        <Tag value="GATEWAY ONLINE" severity="success" rounded />
      </div>
    </div>

    <!-- Workspace -->
    <div class="flex-1 flex w-full max-w-5xl mx-auto py-8">
      <!-- Center Main Stage -->
      <main class="flex-1 min-w-0 px-4 sm:px-6 space-y-8">
        <!-- Main Title & Subtitle -->
        <div class="space-y-3 border-b border-slate-200 pb-6">
          <div class="inline-flex items-center gap-2 text-xs sm:text-sm text-blue-700 font-mono font-bold bg-blue-50 border border-blue-200 px-3 py-1 rounded-full">
            <i class="pi pi-clock text-blue-600"></i>
            <span>PhamaGo</span>
          </div>
          <h1 class="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            LOGIN PharmaGo Gateway
          </h1>
          <p class="text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed font-normal">
            ระบบส่งยาและเวชภัณฑ์ด่วน ควบคุมโดยเภสัชกรวิชาชีพตามมาตรฐาน 
          </p>
        </div>

        <!-- Role Select Cards -->
        <div class="space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 class="text-base sm:text-lg font-bold uppercase font-mono tracking-wider text-slate-800 flex items-center gap-2">
              <span>เลือกบทบาทผู้ใช้งาน (SELECT ROLE)</span>
              <span class="text-xs sm:text-sm font-normal text-slate-500 font-sans">
               
              </span>
            </h2>
            <Tag value="4 ROLES AVAILABLE" severity="info" rounded />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              v-for="acc in accounts"
              :key="acc.role"
              type="button"
              @click="handleSelectRole(acc)"
              class="p-5 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between cursor-pointer group relative overflow-hidden"
              :class="selectedRole === acc.role
                ? 'bg-blue-50/80 border-blue-600 ring-2 ring-blue-500/20 shadow-sm'
                : 'bg-white border-slate-200 hover:border-blue-400 hover:shadow-xs'"
            >
              <div v-if="selectedRole === acc.role" class="absolute top-0 left-0 right-0 h-1.5 bg-blue-600"></div>

              <div class="space-y-3.5">
                <div class="flex items-center justify-between">
                  <div
                    class="w-11 h-11 rounded-xl flex items-center justify-center border transition-colors"
                    :class="selectedRole === acc.role
                      ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                      : 'bg-slate-50 text-slate-600 border-slate-200 group-hover:text-blue-600 group-hover:border-blue-200'"
                  >
                    <i :class="[acc.icon, 'text-lg']"></i>
                  </div>
                  <Tag :value="acc.badge" :severity="acc.severity" rounded />
                </div>

                <div>
                  <h3 class="font-bold text-slate-900 text-base sm:text-lg group-hover:text-blue-700 transition-colors">
                    {{ acc.label }}
                  </h3>
                  <p class="text-xs sm:text-sm text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                    {{ acc.desc }}
                  </p>
                </div>
              </div>

              <div class="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-xs sm:text-sm font-mono">
                <span class="text-slate-600 truncate max-w-[130px] font-medium">{{ acc.name }}</span>
                <span class="font-bold shrink-0" :class="selectedRole === acc.role ? 'text-blue-700' : 'text-slate-400'">
                  {{ selectedRole === acc.role ? '✓ เลือกแล้ว' : 'คลิกเลือก' }}
                </span>
              </div>
            </button>
          </div>
        </div>

        <!-- Authentication Credentials Card -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6 relative overflow-hidden">
          <!-- Mode Toggle Tabs -->
          <div class="flex items-center gap-2 border-b border-slate-100 pb-4">
            <button
              type="button"
              @click="authMode = 'LOGIN'; errorMessage = ''"
              class="px-4 py-2 rounded-xl text-sm font-bold transition-colors cursor-pointer flex items-center gap-2"
              :class="authMode === 'LOGIN'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
            >
              <i class="pi pi-sign-in"></i>
              <span>เข้าสู่ระบบ (Login)</span>
            </button>
            <button
              type="button"
              @click="authMode = 'REGISTER'; errorMessage = ''"
              class="px-4 py-2 rounded-xl text-sm font-bold transition-colors cursor-pointer flex items-center gap-2"
              :class="authMode === 'REGISTER'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
            >
              <i class="pi pi-user-plus"></i>
              <span>สมัครสมาชิก (Register)</span>
            </button>
          </div>

          <div v-if="authMode === 'LOGIN'" class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <div class="flex items-center gap-2.5">
                <span class="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse"></span>
                <h3 class="font-bold text-slate-900 text-lg sm:text-xl">
                  ข้อมูลเข้าสู่ระบบ: {{ currentAccount.label }}
                </h3>
              </div>
              <p class="text-sm text-slate-600 mt-1 font-normal">
                ผู้ใช้งานตัวอย่าง: <strong class="text-slate-900 font-semibold">{{ currentAccount.name }}</strong> ({{ currentAccount.desc }})
              </p>
            </div>

            <Button
              type="button"
              severity="info"
              outlined
              size="small"
              icon="pi pi-sparkles"
              label="เข้าสู่ระบบทดสอบทันที (One-Click)"
              :loading="loading"
              @click="handleQuickLogin(currentAccount)"
            />
          </div>

          <div v-else class="border-b border-slate-100 pb-4">
            <div class="flex items-center gap-2.5">
              <span class="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse"></span>
              <h3 class="font-bold text-slate-900 text-lg sm:text-xl">
                สมัครสมาชิกใหม่ (Register New Account)
              </h3>
            </div>
            <p class="text-sm text-slate-600 mt-1 font-normal">
              สร้างบัญชีเพื่อเข้าใช้งานระบบได้ทันที สามารถใช้ชื่อผู้ใช้ ชื่อ-นามสกุล หรือเบอร์โทรในการเข้าสู่ระบบ
            </p>
          </div>

          <!-- Error Alert -->
          <div v-if="errorMessage" class="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-sm text-rose-700 flex items-center gap-2.5 font-medium">
            <i class="pi pi-exclamation-circle text-rose-600 text-lg shrink-0"></i>
            <span>{{ errorMessage }}</span>
          </div>

          <!-- Login Form -->
          <form v-if="authMode === 'LOGIN'" @submit.prevent="handleLogin" class="space-y-5 max-w-xl">
            <div>
              <label class="text-sm font-bold text-slate-800 block mb-2">
                ชื่อผู้ใช้ / ชื่อ-นามสกุล / เบอร์โทรศัพท์ / อีเมล
              </label>
              <div class="p-inputgroup">
                <span class="p-inputgroup-addon bg-slate-50 text-slate-500">
                  <i class="pi pi-user"></i>
                </span>
                <InputText
                  v-model="phone"
                  required
                  placeholder="เช่น somchai, คุณสมชาย ใจดี หรือ 081-111-1111"
                  class="text-base"
                />
              </div>
            </div>

            <div>
              <label class="text-sm font-bold text-slate-800 block mb-2">
                รหัสผ่าน (Password)
              </label>
              <div class="p-inputgroup">
                <span class="p-inputgroup-addon bg-slate-50 text-slate-500">
                  <i class="pi pi-lock"></i>
                </span>
                <Password
                  v-model="password"
                  :feedback="false"
                  toggleMask
                  placeholder="••••••••"
                  inputClass="w-full font-mono text-base"
                  class="w-full"
                />
              </div>
            </div>

            <div class="pt-2 flex flex-col sm:flex-row items-start sm:items-center gap-3.5">
              <Button
                type="submit"
                severity="primary"
                :loading="loading"
                :label="`เข้าสู่ระบบ (${currentAccount.label})`"
                icon="pi pi-arrow-right"
                iconPos="right"
                class="w-full sm:w-auto px-6 py-3 font-bold"
              />

              <span class="text-xs sm:text-sm text-slate-500 font-mono">
                รหัสผ่านตัวอย่าง: <strong>Password123</strong>
              </span>
            </div>
          </form>

          <!-- Register Form -->
          <form v-else @submit.prevent="handleRegister" class="space-y-4 max-w-2xl">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="text-sm font-bold text-slate-800 block mb-1.5">
                  ชื่อผู้ใช้ (Username)
                </label>
                <InputText
                  v-model="registerForm.username"
                  placeholder="เช่น donut888 (สำหรับล็อกอิน)"
                  class="w-full text-sm"
                />
              </div>
              <div>
                <label class="text-sm font-bold text-slate-800 block mb-1.5">
                  ชื่อ-นามสกุล (Fullname) <span class="text-rose-500">*</span>
                </label>
                <InputText
                  v-model="registerForm.name"
                  required
                  placeholder="เช่น ณัชชา จันทรา"
                  class="w-full text-sm"
                />
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="text-sm font-bold text-slate-800 block mb-1.5">
                  หมายเลขโทรศัพท์ (Phone) <span class="text-rose-500">*</span>
                </label>
                <InputText
                  v-model="registerForm.phone_number"
                  required
                  placeholder="08x-xxx-xxxx"
                  class="w-full font-mono text-sm"
                />
              </div>
              <div>
                <label class="text-sm font-bold text-slate-800 block mb-1.5">
                  อีเมล (Email)
                </label>
                <InputText
                  v-model="registerForm.email"
                  type="email"
                  placeholder="name@example.com"
                  class="w-full text-sm"
                />
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="text-sm font-bold text-slate-800 block mb-1.5">
                  ประเภทบัญชี (Role)
                </label>
                <Select
                  v-model="registerForm.role"
                  :options="registerRoleOptions"
                  optionLabel="label"
                  optionValue="value"
                  class="w-full text-sm"
                />
              </div>
              <div v-if="registerForm.role === 'CUSTOMER'">
                <label class="text-sm font-bold text-slate-800 block mb-1.5">
                  ประวัติแพ้ยา (ถ้ามี)
                </label>
                <InputText
                  v-model="registerForm.allergies"
                  placeholder="เช่น Penicillin, Sulfa (คั่นด้วย ,)"
                  class="w-full text-sm"
                />
              </div>
              <div v-else-if="registerForm.role === 'PHARMACIST'">
                <label class="text-sm font-bold text-slate-800 block mb-1.5">
                  เลขใบประกอบวิชาชีพ (ข.ย.1)
                </label>
                <InputText
                  v-model="registerForm.license_number"
                  placeholder="เช่น ภ.12345"
                  class="w-full text-sm"
                />
              </div>
              <div v-else-if="registerForm.role === 'RIDER'">
                <label class="text-sm font-bold text-slate-800 block mb-1.5">
                  ทะเบียนรถ
                </label>
                <InputText
                  v-model="registerForm.vehicle_plate"
                  placeholder="เช่น 1กข-999 กทม"
                  class="w-full text-sm"
                />
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="text-sm font-bold text-slate-800 block mb-1.5">
                  รหัสผ่าน (Password) <span class="text-rose-500">*</span>
                </label>
                <Password
                  v-model="registerForm.password"
                  :feedback="false"
                  toggleMask
                  placeholder="อย่างน้อย 4 ตัวอักษร"
                  inputClass="w-full font-mono text-sm"
                  class="w-full"
                />
              </div>
              <div>
                <label class="text-sm font-bold text-slate-800 block mb-1.5">
                  ยืนยันรหัสผ่าน (Confirm Password) <span class="text-rose-500">*</span>
                </label>
                <Password
                  v-model="registerForm.confirmPassword"
                  :feedback="false"
                  toggleMask
                  placeholder="กรอกรหัสผ่านอีกครั้ง"
                  inputClass="w-full font-mono text-sm"
                  class="w-full"
                />
              </div>
            </div>

            <div class="pt-2 flex flex-col sm:flex-row items-start sm:items-center gap-3.5">
              <Button
                type="submit"
                severity="success"
                :loading="loading"
                label="สมัครสมาชิกและเข้าสู่ระบบ"
                icon="pi pi-user-plus"
                class="w-full sm:w-auto px-6 py-3 font-bold"
              />
              <button
                type="button"
                @click="authMode = 'LOGIN'; errorMessage = ''"
                class="text-sm text-blue-600 hover:underline font-medium cursor-pointer"
              >
                มีบัญชีอยู่แล้ว? กลับไปหน้าเข้าสู่ระบบ
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>

    <!-- Footer Status Bar -->
    <footer class="border-t border-slate-200 bg-white px-4 sm:px-6 lg:px-8 py-4 text-xs sm:text-sm text-slate-600 flex flex-col sm:flex-row items-center justify-between gap-3 mt-auto">
      <div class="flex items-center gap-2.5 font-mono">
        <span class="font-bold text-slate-900">PharmaGo Healthcare</span>
        <span class="text-slate-300">•</span>
        <span class="text-blue-700 font-semibold">Kh.Yor.1 Accredited</span>
      </div>

      <div class="flex items-center gap-5">
        <span>© 2026 PharmaGo Healthcare Network</span>
        <span class="text-blue-700 font-semibold">✦ ศูนย์สนับสนุนเภสัชกรรม ข.ย.1: 02-123-4567</span>
      </div>
    </footer>

  </div>
</template>
