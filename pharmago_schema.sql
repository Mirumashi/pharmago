CREATE DATABASE IF NOT EXISTS `pharmago`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `pharmago`;

-- 1. ตารางผู้ใช้งานระบบ (users)
CREATE TABLE IF NOT EXISTS `users` (
  `userid` INT NOT NULL AUTO_INCREMENT,
  `user_id` VARCHAR(36) NOT NULL,
  `username` VARCHAR(255) NULL,
  `userFullname` VARCHAR(255) NULL,
  `useremail` VARCHAR(255) NOT NULL,
  `password_hash` VARCHAR(255) NULL,
  `name` VARCHAR(150) NOT NULL,
  `phone_number` VARCHAR(20) NOT NULL,
  `email` VARCHAR(150) NULL,
  `role` ENUM('CUSTOMER', 'PHARMACIST', 'RIDER', 'SUPER_ADMIN') NOT NULL,
  `license_number` VARCHAR(100) NULL,
  `vehicle_plate` VARCHAR(100) NULL,
  `allergies` JSON NULL,
  `status` ENUM('ACTIVE', 'SUSPENDED') NOT NULL DEFAULT 'ACTIVE',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `usercreated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `uq_users_userid` (`userid`),
  UNIQUE KEY `uq_users_useremail` (`useremail`),
  UNIQUE KEY `uq_users_phone` (`phone_number`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. ตารางร้านขายยา (pharmacies)
CREATE TABLE IF NOT EXISTS `pharmacies` (
  `pharmacy_id` VARCHAR(36) NOT NULL,
  `owner_user_id` VARCHAR(36) NULL,
  `license_number` VARCHAR(50) NOT NULL,
  `name` VARCHAR(200) NOT NULL,
  `pharmacist_name` VARCHAR(150) NOT NULL,
  `address_text` TEXT NOT NULL,
  `phone` VARCHAR(20) NOT NULL,
  `latitude` DECIMAL(10, 6) NULL,
  `longitude` DECIMAL(10, 6) NULL,
  `is_verified` BOOLEAN NOT NULL DEFAULT FALSE,
  PRIMARY KEY (`pharmacy_id`),
  UNIQUE KEY `uq_pharmacies_license` (`license_number`),
  CONSTRAINT `fk_pharmacies_owner` FOREIGN KEY (`owner_user_id`) REFERENCES `users` (`user_id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. ตารางรายการยาและคลังสินค้า (drugs)
CREATE TABLE IF NOT EXISTS `drugs` (
  `drug_id` VARCHAR(36) NOT NULL,
  `pharmacy_id` VARCHAR(36) NOT NULL,
  `name` VARCHAR(150) NOT NULL,
  `trade_name` VARCHAR(200) NOT NULL,
  `generic_name` VARCHAR(150) NOT NULL,
  `category` ENUM('GENERAL', 'DANGEROUS', 'SPECIAL_CONTROLLED') NOT NULL,
  `drug_tier` TINYINT NOT NULL,
  `price` DECIMAL(10, 2) NOT NULL,
  `stock_quantity` INT NOT NULL DEFAULT 0,
  `unit` VARCHAR(50) NOT NULL,
  `requires_prescription` BOOLEAN NOT NULL DEFAULT FALSE,
  `requires_pharmacist_approval` BOOLEAN NOT NULL DEFAULT FALSE,
  `image_url` VARCHAR(500) NULL,
  `description` TEXT NULL,
  `indications` TEXT NULL,
  `dosage` TEXT NULL,
  `contraindications` JSON NULL,
  `allergy_group` VARCHAR(100) NULL,
  PRIMARY KEY (`drug_id`),
  CONSTRAINT `fk_drugs_pharmacy` FOREIGN KEY (`pharmacy_id`) REFERENCES `pharmacies` (`pharmacy_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. ตารางใบสั่งแพทย์ (prescriptions)
CREATE TABLE IF NOT EXISTS `prescriptions` (
  `prescription_id` VARCHAR(36) NOT NULL,
  `customer_id` VARCHAR(36) NOT NULL,
  `image_url` VARCHAR(500) NOT NULL,
  `doctor_name` VARCHAR(150) NULL,
  `doctor_license` VARCHAR(50) NULL,
  `hospital_name` VARCHAR(200) NULL,
  `patient_name` VARCHAR(150) NULL,
  `diagnosis` TEXT NULL,
  `status` ENUM('PENDING', 'AWAITING_PHARMACIST_VERIFICATION', 'VERIFIED', 'REJECTED') NOT NULL DEFAULT 'AWAITING_PHARMACIST_VERIFICATION',
  `ocr_extracted_data` JSON NULL,
  `pharmacist_note` TEXT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`prescription_id`),
  CONSTRAINT `fk_prescriptions_customer` FOREIGN KEY (`customer_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. ตารางคำสั่งซื้อยา (orders)
CREATE TABLE IF NOT EXISTS `orders` (
  `order_id` VARCHAR(36) NOT NULL,
  `customer_id` VARCHAR(36) NOT NULL,
  `pharmacy_id` VARCHAR(36) NOT NULL,
  `rider_id` VARCHAR(36) NULL,
  `prescription_id` VARCHAR(36) NULL,
  `status` ENUM('CREATED', 'PAID', 'PENDING_PHARMACIST_REVIEW', 'PREPARING', 'READY_FOR_PICKUP', 'IN_TRANSIT', 'DELIVERED', 'CANCELLED', 'REJECTED_BY_PHARMACIST') NOT NULL DEFAULT 'CREATED',
  `max_tier` TINYINT NOT NULL,
  `total_amount` DECIMAL(10, 2) NOT NULL,
  `delivery_address` TEXT NOT NULL,
  `dosage_instructions` TEXT NULL,
  `pharmacist_license_signature` VARCHAR(150) NULL,
  `proof_image_url` VARCHAR(500) NULL,
  `temperature_log` JSON NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`order_id`),
  CONSTRAINT `fk_orders_customer` FOREIGN KEY (`customer_id`) REFERENCES `users` (`user_id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_orders_pharmacy` FOREIGN KEY (`pharmacy_id`) REFERENCES `pharmacies` (`pharmacy_id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_orders_rider` FOREIGN KEY (`rider_id`) REFERENCES `users` (`user_id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_orders_prescription` FOREIGN KEY (`prescription_id`) REFERENCES `prescriptions` (`prescription_id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. ตารางรายละเอียดรายการยาในคำสั่งซื้อ (order_items)
CREATE TABLE IF NOT EXISTS `order_items` (
  `order_item_id` INT NOT NULL AUTO_INCREMENT,
  `order_id` VARCHAR(36) NOT NULL,
  `drug_id` VARCHAR(36) NOT NULL,
  `drug_name` VARCHAR(200) NOT NULL,
  `drug_tier` TINYINT NOT NULL,
  `unit_price` DECIMAL(10, 2) NOT NULL,
  `quantity` INT NOT NULL,
  PRIMARY KEY (`order_item_id`),
  CONSTRAINT `fk_order_items_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`order_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_order_items_drug` FOREIGN KEY (`drug_id`) REFERENCES `drugs` (`drug_id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. ตารางบันทึกการตรวจสอบความปลอดภัย (audit_logs)
CREATE TABLE IF NOT EXISTS `audit_logs` (
  `log_id` VARCHAR(36) NOT NULL,
  `order_id` VARCHAR(36) NULL,
  `actor_id` VARCHAR(36) NOT NULL,
  `actor_name` VARCHAR(150) NOT NULL DEFAULT '',
  `actor_role` VARCHAR(30) NULL,
  `action_type` VARCHAR(100) NOT NULL,
  `resource_target` VARCHAR(200) NOT NULL,
  `details` TEXT NULL,
  `payload_hash` CHAR(64) NOT NULL,
  `prev_hash` CHAR(64) NOT NULL,
  `ip_address` VARCHAR(45) NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`log_id`),
  CONSTRAINT `fk_audit_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`order_id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_audit_actor` FOREIGN KEY (`actor_id`) REFERENCES `users` (`user_id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------
-- ข้อมูลเริ่มต้น (Seed Data)
-- ---------------------------------------------------------
INSERT IGNORE INTO `users` (`user_id`, `username`, `userFullname`, `useremail`, `name`, `phone_number`, `email`, `role`, `license_number`, `vehicle_plate`, `allergies`, `status`, `created_at`) VALUES
('cust-01', 'somchai', 'คุณสมชาย ใจดี', 'somchai@example.com', 'คุณสมชาย ใจดี', '0811111111', 'somchai@example.com', 'CUSTOMER', NULL, NULL, '["Penicillin"]', 'ACTIVE', '2026-10-01 10:00:00'),
('pharm-01', 'phornthip', 'ภญ.พรทิพย์ สุขใจ (ภ.12345)', 'phornthip@chula-rx.com', 'ภญ.พรทิพย์ สุขใจ (ภ.12345)', '0822222222', 'phornthip@chula-rx.com', 'PHARMACIST', 'ภ.12345 (ร้านยาเภสัชจุฬาพาณิชย์ ข.ย.1)', NULL, NULL, 'ACTIVE', '2026-10-01 09:30:00'),
('rider-01', 'somsak', 'นายสมศักดิ์ ไรเดอร์', 'somsak.rider@pharmago.delivery', 'นายสมศักดิ์ ไรเดอร์', '0833333333', 'somsak.rider@pharmago.delivery', 'RIDER', NULL, '1กข-999 กทม (GDP Cold-Chain)', NULL, 'ACTIVE', '2026-10-05 14:20:00'),
('admin-01', 'nattapon', 'ดร.ณัฐพล บริหาร (เจ้าหน้าที่ อย.)', 'nattapon@fda.moph.go.th', 'ดร.ณัฐพล บริหาร (เจ้าหน้าที่ อย.)', '0899999999', 'nattapon@fda.moph.go.th', 'SUPER_ADMIN', NULL, NULL, NULL, 'ACTIVE', '2026-09-15 08:00:00'),
('pharm-02', 'veerachart', 'ภก.วีระชาติ สุขุมวิท (ภ.23456)', 'veerachart@sukhumvit-rx.com', 'ภก.วีระชาติ สุขุมวิท (ภ.23456)', '0823334444', 'veerachart@sukhumvit-rx.com', 'PHARMACIST', 'ภ.23456 (ร้านยาเภสัชชุมชน สุขุมวิท ข.ย.1)', NULL, NULL, 'ACTIVE', '2026-10-10 11:15:00'),
('rider-02', 'chanchai', 'นายชาญชัย วิ่งไว', 'chanchai.rider@pharmago.delivery', 'นายชาญชัย วิ่งไว', '0845556666', 'chanchai.rider@pharmago.delivery', 'RIDER', NULL, '2ขค-888 กทม (GDP Cold-Chain)', NULL, 'ACTIVE', '2026-10-12 16:40:00');

INSERT IGNORE INTO `pharmacies` (`pharmacy_id`, `owner_user_id`, `license_number`, `name`, `pharmacist_name`, `address_text`, `phone`, `latitude`, `longitude`, `is_verified`) VALUES
('pharmacy-chula', 'pharm-01', '10-1-6600123', 'ร้านยาเภสัชจุฬาพาณิชย์ (ข.ย.1)', 'ภญ.พรทิพย์ สุขใจ (ภ.12345)', '123 ถนนพระราม 1 แขวงปทุมวัน เขตปทุมวัน กรุงเทพฯ 10330', '02-218-8000', 13.744300, 100.530400, TRUE),
('pharmacy-sukhumvit', 'pharm-02', '10-1-6600456', 'ร้านยาเภสัชชุมชน สุขุมวิท (ข.ย.1)', 'ภก.วีระชาติ สุขุมวิท (ภ.23456)', '456 ถนนสุขุมวิท ซอย 22 แขวงคลองเตย เขตคลองเตย กรุงเทพฯ 10110', '02-258-1234', 13.731200, 100.569800, TRUE),
('pharmacy-ari', NULL, '10-1-6600789', 'ร้านยาหมอยาอารีย์ (ข.ย.1)', 'ภญ.ชลธิชา อารีย์ (ภ.34567)', '78 พหลโยธิน ซอย 7 แขวงพญาไท เขตพญาไท กรุงเทพฯ 10400', '02-619-9988', 13.779500, 100.544700, FALSE);

INSERT IGNORE INTO `drugs` (`drug_id`, `pharmacy_id`, `name`, `trade_name`, `generic_name`, `category`, `drug_tier`, `price`, `stock_quantity`, `unit`, `requires_prescription`, `requires_pharmacist_approval`, `image_url`, `description`, `indications`, `dosage`, `contraindications`, `allergy_group`) VALUES
('drug-para-500', 'pharmacy-chula', 'Paracetamol 500mg', 'พาราเซตามอล บรรเทาปวดลดไข้ (Sara 500)', 'Paracetamol 500mg', 'GENERAL', 1, 45.00, 150, 'แผง (10 เม็ด)', FALSE, FALSE, 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=80', 'ยาสามัญประจำบ้าน ลดไข้ บรรเทาอาการปวดเล็กน้อยถึงปานกลาง', 'ปวดหัว, ตัวร้อน, มีไข้, ปวดฟัน, ปวดกล้ามเนื้อ', 'รับประทานครั้งละ 1-2 เม็ด ทุก 4-6 ชั่วโมงเมื่อมีอาการ', '["โรคตับรุนแรง", "ผู้ที่แพ้พาราเซตามอล"]', 'Paracetamol'),
('drug-ors-01', 'pharmacy-chula', 'Oral Rehydration Salts', 'ผงน้ำตาลเกลือแร่ โออาร์เอส (DeChamp)', 'Oral Rehydration Salts', 'GENERAL', 1, 15.00, 80, 'ซอง', FALSE, FALSE, 'https://images.unsplash.com/photo-1577401239170-897942555fb3?w=500&auto=format&fit=crop&q=80', 'ชดเชยการสูญเสียน้ำและเกลือแร่จากอาการท้องเสีย', 'ท้องเสีย, ถ่ายเหลว, ขาดน้ำ, ท้องร่วง, อ่อนเพลีย', 'ละลาย 1 ซองในน้ำสะอาด 250 มล. จิบบ่อยๆ เมื่อท้องเสีย', '["ผู้ป่วยโรคไตหรือหัวใจควรปรึกษาแพทย์"]', 'None'),
('drug-cough-01', 'pharmacy-chula', 'Brown Mixture Formula', 'ยาแก้ไอน้ำดำ ตราเสือดาว (60ml)', 'Brown Mixture Formula', 'GENERAL', 1, 55.00, 60, 'ขวด', FALSE, FALSE, 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=500&auto=format&fit=crop&q=80', 'บรรเทาอาการไอ ขับเสมหะ ทำให้ชุ่มคอ', 'ไอ, คันคอ, มีเสมหะ, ระคายคอ', 'รับประทานครั้งละ 1-2 ช้อนชา วันละ 3-4 ครั้ง', '["ผู้ที่แพ้ส่วนประกอบในยาน้ำดำ"]', 'None'),
('drug-kamillosan', 'pharmacy-chula', 'Kamillosan M Spray', 'คามิลโลซาน-เอ็ม สเปรย์พ่นคอ (15ml)', 'Chamomile + Essential Oils', 'GENERAL', 1, 165.00, 40, 'ขวดสเปรย์', FALSE, FALSE, 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=500&auto=format&fit=crop&q=80', 'สารสกัดจากดอกคาโมไมล์ บรรเทาการอักเสบในช่องปากและลำคอ', 'เจ็บคอ, คออักเสบ, แผลร้อนในในปาก, เสียงแหบ', 'พ่นบริเวณช่องปากและลำคอ วันละ 3 ครั้ง', '["ผู้ที่แพ้ดอกคาโมไมล์"]', 'Chamomile'),
('drug-amox-500', 'pharmacy-chula', 'Amoxicillin 500mg', 'อะม็อกซีซิลลิน แคปซูล (Amoxil 500mg)', 'Amoxicillin 500mg', 'DANGEROUS', 2, 120.00, 50, 'แผง (10 แคปซูล)', FALSE, TRUE, 'https://images.unsplash.com/photo-1550572017-ed20a2569579?w=500&auto=format&fit=crop&q=80', 'ยาปฏิชีวนะรักษาการติดเชื้อแบคทีเรียกลุ่มเพนิซิลลิน', 'เจ็บคอเป็นหนอง, ทอนซิลอักเสบ, ฟันคุดติดเชื้อ, ติดเชื้อแบคทีเรีย', 'รับประทานครั้งละ 1 เม็ด หลังอาหาร เช้า-เย็น ติดต่อกันจนหมดแผง', '["ห้ามใช้ในผู้ที่มีประวัติแพ้ยากลุ่ม Penicillin"]', 'Penicillin'),
('drug-amlodipine', 'pharmacy-chula', 'Amlodipine Besylate 5mg', 'แอมโลดิพีน ยาลดความดันโลหิต (Norvasc 5mg)', 'Amlodipine Besylate 5mg', 'DANGEROUS', 2, 180.00, 45, 'กล่อง (30 เม็ด)', FALSE, TRUE, 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=500&auto=format&fit=crop&q=80', 'ยาลดความดันโลหิตกลุ่ม Calcium Channel Blocker', 'ความดันโลหิตสูง, เวียนหัวจากความดัน, ปวดท้ายทอย', 'รับประทานวันละ 1 เม็ด ตอนเช้า เวลาเดิมสม่ำเสมอ', '["ภาวะความดันต่ำรุนแรง"]', 'Dihydropyridine'),
('drug-omeprazole', 'pharmacy-chula', 'Omeprazole 20mg', 'โอมีพราโซล แคปซูล ยาลดกรดกระเพาะอาหาร (Miracid)', 'Omeprazole 20mg', 'DANGEROUS', 2, 140.00, 70, 'กล่อง (14 แคปซูล)', FALSE, TRUE, 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=500&auto=format&fit=crop&q=80', 'ยาลดการหลั่งกรดในกระเพาะอาหารกลุ่ม Proton Pump Inhibitor', 'กรดไหลย้อน, ปวดแสบท้อง, จุกเสียดแน่นอก, โรคกระเพาะ', 'รับประทานครั้งละ 1 แคปซูล ก่อนอาหารเช้า 30 นาที ติดต่อกัน 14 วัน', '["ผู้ที่แพ้กลุ่ม PPI"]', 'Proton Pump Inhibitor'),
('drug-gabapentin', 'pharmacy-chula', 'Gabapentin 300mg', 'กาบาเพนติน แคปซูล (Neurontin 300mg)', 'Gabapentin 300mg', 'SPECIAL_CONTROLLED', 3, 350.00, 25, 'แผง (10 แคปซูล)', TRUE, TRUE, 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=500&auto=format&fit=crop&q=80', 'ยารักษาอาการปวดปลายประสาทและระงับอาการชัก ต้องมีใบสั่งแพทย์', 'ปวดเส้นประสาท, โรคปลายประสาทอักเสบจากเบาหวาน, โรคงูสวัด', 'รับประทานครั้งละ 1 แคปซูล วันละ 1 ครั้งก่อนนอน ตามแพทย์สั่งอย่างเคร่งครัด', '["ห้ามหยุดยาเองกะทันหัน", "ระวังการทำงานของไต"]', 'Gabapentinoid'),
('drug-metformin', 'pharmacy-chula', 'Metformin HCl 500mg', 'เมตฟอร์มิน ยารักษาเบาหวาน (Glucophage 500mg)', 'Metformin HCl 500mg', 'SPECIAL_CONTROLLED', 3, 190.00, 90, 'กล่อง (50 เม็ด)', TRUE, TRUE, 'https://images.unsplash.com/photo-1584362917165-526a968579e8?w=500&auto=format&fit=crop&q=80', 'ยาลดระดับน้ำตาลในเลือดกลุ่ม Biguanide สำหรับเบาหวานชนิดที่ 2', 'เบาหวานชนิดที่ 2, น้ำตาลในเลือดสูง', 'รับประทานครั้งละ 1 เม็ด พร้อมหรือหลังอาหารทันที เช้า-เย็น', '["ภาวะไตวาย", "ภาวะเลือดเป็นกรด Lactic acidosis"]', 'Biguanide');

INSERT IGNORE INTO `prescriptions` (`prescription_id`, `customer_id`, `image_url`, `doctor_name`, `doctor_license`, `hospital_name`, `patient_name`, `diagnosis`, `status`, `created_at`) VALUES
('rx-mock-01', 'cust-01', 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&auto=format&fit=crop&q=80', 'นพ.วิชัย ใจดี', 'ว.39485', 'โรงพยาบาลจุฬาลงกรณ์ สภากาชาดไทย', 'คุณสมชาย ใจดี', 'Neuropathic Pain', 'AWAITING_PHARMACIST_VERIFICATION', NOW());

INSERT IGNORE INTO `orders` (`order_id`, `customer_id`, `pharmacy_id`, `rider_id`, `prescription_id`, `status`, `max_tier`, `total_amount`, `delivery_address`, `dosage_instructions`, `pharmacist_license_signature`, `temperature_log`, `created_at`, `updated_at`) VALUES
('PG-88901234', 'cust-01', 'pharmacy-chula', 'rider-01', NULL, 'IN_TRANSIT', 2, 185.00, '123/45 ถนนสุขุมวิท ซอย 22 แขวงคลองเตย เขตคลองเตย กทม.', 'รับประทานครั้งละ 1 เม็ด หลังอาหาร เช้า-เย็น ติดต่อกันจนหมดแผง', 'ภ.12345-PHORNTHIP-SIG', '[22.4, 22.5, 22.3, 22.6]', NOW(), NOW()),
('PG-88905678', 'cust-01', 'pharmacy-chula', NULL, NULL, 'READY_FOR_PICKUP', 1, 220.00, '123/45 ถนนสุขุมวิท ซอย 22 แขวงคลองเตย เขตคลองเตย กทม.', 'รับประทานเมื่อมีอาการไอหรือเจ็บคอ', NULL, NULL, NOW(), NOW()),
('PG-88909999', 'cust-01', 'pharmacy-chula', NULL, 'rx-mock-01', 'PENDING_PHARMACIST_REVIEW', 3, 350.00, '123/45 ถนนสุขุมวิท ซอย 22 แขวงคลองเตย เขตคลองเตย กทม.', NULL, NULL, NULL, NOW(), NOW());

INSERT IGNORE INTO `order_items` (`order_id`, `drug_id`, `drug_name`, `drug_tier`, `unit_price`, `quantity`) VALUES
('PG-88901234', 'drug-amox-500', 'อะม็อกซีซิลลิน แคปซูล (Amoxil 500mg)', 2, 120.00, 1),
('PG-88901234', 'drug-para-500', 'พาราเซตามอล บรรเทาปวดลดไข้ (Sara 500)', 1, 45.00, 1),
('PG-88905678', 'drug-kamillosan', 'คามิลโลซาน-เอ็ม สเปรย์พ่นคอ', 1, 165.00, 1),
('PG-88905678', 'drug-cough-01', 'ยาแก้ไอน้ำดำ ตราเสือดาว', 1, 55.00, 1),
('PG-88909999', 'drug-gabapentin', 'กาบาเพนติน แคปซูล (Neurontin 300mg)', 3, 350.00, 1);

INSERT IGNORE INTO `audit_logs` (`log_id`, `order_id`, `actor_id`, `actor_name`, `actor_role`, `action_type`, `resource_target`, `details`, `payload_hash`, `prev_hash`, `ip_address`, `created_at`) VALUES
('log-001', 'PG-88901234', 'admin-01', 'Super Admin (อย.)', 'SUPER_ADMIN', 'VERIFY_PHARMACY_LICENSE', 'pharmacies/pharmacy-chula', 'ตรวจรับรองมาตรฐานใบอนุญาตขายยาแผนปัจจุบัน ข.ย.1 เลขที่ 10-1-6600123', 'a1b2c3d4e5f60718293a4b5c6d7e8f90a1b2c3d4e5f60718293a4b5c6d7e8f90', 'GENESIS', '127.0.0.1', '2026-11-11 08:30:00'),
('log-002', 'PG-88901234', 'pharm-01', 'ภญ.พรทิพย์ สุขใจ (ภ.12345)', 'PHARMACIST', 'APPROVE_PRESCRIPTION', 'orders/PG-88901234', 'เภสัชกรตรวจสอบประวัติการแพ้ยาและอนุมัติจ่ายยา Amoxicillin 500mg พร้อมประทับตรารับรอง ข.ย.1', 'b2c3d4e5f6a708192a3b4c5d6e7f8a91b2c3d4e5f6a708192a3b4c5d6e7f8a91', 'a1b2c3d4e5f60718293a4b5c6d7e8f90a1b2c3d4e5f60718293a4b5c6d7e8f90', '127.0.0.1', '2026-11-11 09:15:22');
