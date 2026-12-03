// server/api/prescriptions/upload.post.ts
import { memoryStore, dbQuery } from '~~/server/utils/db';
import { createChainedHash } from '~~/server/utils/crypto';

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event).catch(() => ({}));
    const customerId = body.customer_id || 'cust-01';
    const imageUrl =
      body.image_url ||
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&auto=format&fit=crop&q=80';

    const prescriptionId = `rx-${Date.now()}`;
    const ocrData = {
      hospital_name: body.hospital_name || 'โรงพยาบาลจุฬาลงกรณ์ สภากาชาดไทย',
      doctor_license: body.doctor_license || 'ว.39485',
      patient_name: body.patient_name || 'นายสมชาย ใจดี',
      diagnosis: body.diagnosis || 'Neuropathic Pain and Type 2 Diabetes',
      confidence_score: 0.95,
      prescribed_drugs: ['Gabapentin 300mg', 'Metformin 500mg'],
      issued_date: new Date().toISOString().split('T')[0],
    };

    // Save to XAMPP MySQL if connected
    await dbQuery(
      `INSERT INTO prescriptions (prescription_id, customer_id, image_url, ocr_extracted_data)
       VALUES (?, ?, ?, ?)`,
      [prescriptionId, customerId, imageUrl, JSON.stringify(ocrData)]
    );

    // Save audit log for regulatory compliance
    const prevLog = memoryStore.auditLogs[memoryStore.auditLogs.length - 1];
    const prevHash = prevLog ? (prevLog.payload_hash || prevLog.sha256_hash) : 'GENESIS';
    const logHash = createChainedHash({ prescriptionId, customerId, ocrData }, prevHash);

    const auditEntry = {
      id: `log-${Date.now()}`,
      log_id: `log-${Date.now()}`,
      order_id: prescriptionId,
      actor_id: customerId,
      actor_name: 'Cust#501 (สมชาย)',
      action_type: 'UPLOAD_PRESCRIPTION',
      action: 'UPLOAD_PRESCRIPTION',
      resource_target: `prescriptions/${prescriptionId}`,
      payload_hash: logHash,
      sha256_hash: logHash,
      prev_hash: prevHash,
      previous_hash: prevHash,
      ip_address: '127.0.0.1',
      created_at: new Date().toISOString().replace('T', ' ').substring(0, 19),
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
    };

    memoryStore.auditLogs.push(auditEntry);
    await dbQuery(
      `INSERT INTO audit_logs (log_id, actor_id, action_type, resource_target, payload_hash, prev_hash, ip_address)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        auditEntry.log_id,
        auditEntry.actor_id,
        auditEntry.action_type,
        auditEntry.resource_target,
        auditEntry.payload_hash,
        auditEntry.prev_hash,
        auditEntry.ip_address,
      ]
    );

    return {
      success: true,
      prescription_id: prescriptionId,
      image_url: imageUrl,
      ocr_extracted_data: ocrData,
      status: 'AWAITING_PHARMACIST_VERIFICATION',
    };
  } catch (error: any) {
    throw createError({ statusCode: 500, message: error.message });
  }
});
