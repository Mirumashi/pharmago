// server/api/drugs/stock.post.ts
import { memoryStore } from '~~/server/utils/db';
import { createChainedHash } from '~~/server/utils/crypto';
import type { Drug } from '~~/shared/types';

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    const { action, drug_id, added_quantity, new_drug, actor_name = 'ภญ.พรทิพย์ สุขใจ (ภ.12345)' } = body;

    let targetDrug: Drug | undefined;

    if (action === 'ADD_STOCK') {
      targetDrug = memoryStore.drugs.find((d: any) => d.drug_id === drug_id || d.id === drug_id);
      if (!targetDrug) {
        throw createError({ statusCode: 404, message: 'ไม่พบรายการยาที่ต้องการเติมสต็อก' });
      }

      const qty = Number(added_quantity) || 0;
      targetDrug.stock_quantity = (targetDrug.stock_quantity || 0) + qty;
      targetDrug.stock = targetDrug.stock_quantity;
      if (targetDrug.stock_qty !== undefined) targetDrug.stock_qty = targetDrug.stock_quantity;
    } else if (action === 'CREATE_DRUG') {
      if (!new_drug || !new_drug.trade_name) {
        throw createError({ statusCode: 400, message: 'ข้อมูลยาใหม่ไม่ครบถ้วน' });
      }

      const id = `drug-${Date.now().toString().slice(-6)}`;
      const createdDrug: Drug = {
        id,
        drug_id: id,
        name: new_drug.generic_name || new_drug.trade_name,
        trade_name: new_drug.trade_name,
        generic_name: new_drug.generic_name || new_drug.trade_name,
        drug_tier: Number(new_drug.drug_tier) || 1,
        category: Number(new_drug.drug_tier) === 3 ? 'SPECIAL_CONTROLLED' : (Number(new_drug.drug_tier) === 2 ? 'DANGEROUS' : 'GENERAL'),
        price: Number(new_drug.price) || 50,
        stock: Number(new_drug.stock_quantity) || 50,
        stock_quantity: Number(new_drug.stock_quantity) || 50,
        stock_qty: Number(new_drug.stock_quantity) || 50,
        unit: new_drug.unit || 'กล่อง',
        requires_prescription: Number(new_drug.drug_tier) === 3,
        requires_pharmacist_approval: Number(new_drug.drug_tier) >= 2,
        image_url: new_drug.image_url || 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=80',
        description: new_drug.description || 'เวชภัณฑ์ตามมาตรฐาน ข.ย.1',
        indications: new_drug.indications || 'บรรเทาอาการตามข้อบ่งใช้',
        dosage: new_drug.dosage || 'รับประทานตามคำแนะนำของเภสัชกร',
        contraindications: new_drug.contraindications ? new_drug.contraindications.split(',') : [],
        allergy_group: new_drug.allergy_group || 'None',
        pharmacy_id: 'pharmacy-chula',
      };

      memoryStore.drugs.unshift(createdDrug);
      targetDrug = createdDrug;
    } else if (action === 'UPDATE_PRICE') {
      targetDrug = memoryStore.drugs.find((d: any) => d.drug_id === drug_id || d.id === drug_id);
      if (!targetDrug) {
        throw createError({ statusCode: 404, message: 'ไม่พบรายการยาที่ต้องการแก้ไข' });
      }
      targetDrug.price = Number(body.new_price) || targetDrug.price;
    } else if (action === 'DELETE_DRUG') {
      const idx = memoryStore.drugs.findIndex((d: any) => d.drug_id === drug_id || d.id === drug_id);
      if (idx === -1) {
        throw createError({ statusCode: 404, message: 'ไม่พบรายการยาที่ต้องการลบ' });
      }
      targetDrug = memoryStore.drugs[idx];
      memoryStore.drugs.splice(idx, 1);
    }

    // Append to audit trail
    const prevLog = memoryStore.auditLogs[memoryStore.auditLogs.length - 1];
    const prevHash = prevLog ? (prevLog.payload_hash || prevLog.sha256_hash) : 'GENESIS';
    const logHash = createChainedHash({ action, drug: targetDrug?.trade_name, added_quantity }, prevHash);

    const logEntry = {
      id: `log-${Date.now()}`,
      log_id: `log-${Date.now()}`,
      order_id: targetDrug?.drug_id || '',
      actor_id: 'pharm-01',
      actor_name: actor_name,
      action_type: action,
      action: action,
      resource_target: `drugs/${targetDrug?.drug_id}`,
      payload_hash: logHash,
      sha256_hash: logHash,
      prev_hash: prevHash,
      previous_hash: prevHash,
      ip_address: '127.0.0.1',
      created_at: new Date().toISOString().replace('T', ' ').substring(0, 19),
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
    };
    memoryStore.auditLogs.push(logEntry);

    let returnMsg = 'ดำเนินการสำเร็จ';
    if (action === 'CREATE_DRUG') returnMsg = `ลงทะเบียนยาใหม่ "${targetDrug?.trade_name}" เรียบร้อยแล้ว`;
    else if (action === 'ADD_STOCK') returnMsg = `เติมสต็อกยา "${targetDrug?.trade_name}" เรียบร้อยแล้ว`;
    else if (action === 'UPDATE_PRICE') returnMsg = `อัปเดตราคา "${targetDrug?.trade_name}" เรียบร้อยแล้ว`;
    else if (action === 'DELETE_DRUG') returnMsg = `ลบรายการยา "${targetDrug?.trade_name}" เรียบร้อยแล้ว`;

    return {
      success: true,
      message: returnMsg,
      drug: targetDrug,
    };
  } catch (error: any) {
    throw createError({ statusCode: error.statusCode || 500, message: error.message });
  }
});
