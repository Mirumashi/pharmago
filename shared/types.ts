// shared/types.ts

export type UserRole = 'CUSTOMER' | 'PHARMACIST' | 'RIDER' | 'SUPER_ADMIN';

export interface User {
  id?: string;
  user_id?: string;
  userid?: number;
  username?: string;
  userFullname?: string;
  useremail?: string;
  usercreated_at?: string;
  password_hash?: string;
  name: string;
  phone_number: string;
  role: UserRole;
  license_number?: string;
  vehicle_plate?: string;
  allergies?: string[];
  status?: 'ACTIVE' | 'SUSPENDED';
  email?: string;
  created_at?: string;
}


export type DrugCategory = 'GENERAL' | 'DANGEROUS' | 'SPECIAL_CONTROLLED';

export interface Drug {
  id: string;
  drug_id: string;
  name: string;
  trade_name: string;
  generic_name: string;
  category: DrugCategory;
  drug_tier: number; // 1 = General, 2 = Dangerous, 3 = Special Controlled
  price: number;
  stock: number;
  stock_quantity: number;
  stock_qty?: number;
  unit: string;
  requires_prescription: boolean;
  requires_pharmacist_approval: boolean;
  image_url: string;
  description: string;
  indications: string;
  dosage: string;
  contraindications: string[];
  allergy_group?: string;
  pharmacy_id?: string;
}

export interface Pharmacy {
  id?: string;
  pharmacy_id?: string;
  name: string;
  license_number: string;
  pharmacist_name?: string;
  address?: string;
  address_text?: string;
  phone?: string;
  latitude?: number;
  longitude?: number;
  is_verified?: boolean;
}

export interface Prescription {
  id?: string;
  prescription_id?: string;
  customer_id: string;
  image_url: string;
  doctor_name?: string;
  doctor_license?: string;
  hospital_name?: string;
  patient_name?: string;
  diagnosis?: string;
  status: 'PENDING' | 'VERIFIED' | 'REJECTED' | 'AWAITING_PHARMACIST_VERIFICATION';
  extracted_drugs?: string[];
  ocr_extracted_data?: any;
  pharmacist_note?: string;
  created_at?: string;
}

export type OrderStatus =
  | 'CREATED'
  | 'PAID'
  | 'PENDING_PHARMACIST_REVIEW'
  | 'PREPARING'
  | 'READY_FOR_PICKUP'
  | 'IN_TRANSIT'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'REJECTED_BY_PHARMACIST';

export interface OrderItem {
  drug_id: string;
  name?: string;
  drug_name?: string;
  drug_tier?: number;
  unit_price: number;
  quantity: number;
}

export interface Order {
  id?: string;
  order_id: string;
  customer_id: string;
  customer_name?: string;
  customer_phone?: string;
  pharmacy_id: string;
  pharmacy_name?: string;
  rider_id?: string;
  rider_name?: string;
  rider_plate?: string;
  prescription_id?: string;
  status: OrderStatus;
  max_tier: number;
  items: OrderItem[];
  total_amount: number;
  delivery_address: string;
  dosage_instructions?: string;
  pharmacist_license_signature?: string;
  proof_image_url?: string;
  temperature_log?: number[];
  created_at: string;
  updated_at: string;
}

export interface AuditLog {
  id?: string;
  log_id: string;
  order_id?: string;
  actor_id: string;
  actor_name: string;
  actor_role?: string;
  action_type: string;
  action?: string;
  resource_target: string;
  details?: string;
  payload_hash: string;
  sha256_hash?: string;
  prev_hash: string;
  previous_hash?: string;
  ip_address?: string;
  created_at: string;
  timestamp?: string;
}
