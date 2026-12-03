// server/api/orders/index.post.ts
import { memoryStore } from '~~/server/utils/db';
import { createChainedHash } from '~~/server/utils/crypto';
import type { Order, OrderItem } from '~~/shared/types';

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    const {
      customer_id = 'cust-01',
      pharmacy_id = 'pharmacy-chula',
      prescription_id,
      items = [],
      delivery_address = '123/45 ถนนสุขุมวิท ซอย 22 กรุงเทพฯ',
      patient_allergies = ['Penicillin'],
      bypass_allergy_warning = false,
    } = body;

    if (!items || items.length === 0) {
      throw createError({ statusCode: 400, message: 'กรุณาเลือกรายการยาในตะกร้า' });
    }

    const allergyConflicts: string[] = [];
    let totalAmount = 0;

    const populatedItems: OrderItem[] = items.map((it: any) => {
      const drugMaster = memoryStore.drugs.find((d: any) => d.drug_id === it.drug_id || d.id === it.drug_id);
      const tier = drugMaster ? drugMaster.drug_tier : 1;

      if (drugMaster?.allergy_group && patient_allergies.includes(drugMaster.allergy_group)) {
        allergyConflicts.push(
          `ยา ${drugMaster.trade_name || drugMaster.name} อยู่ในกลุ่ม ${drugMaster.allergy_group} ซึ่งตรงกับประวัติแพ้ยาของคุณ!`
        );
      }

      const unitPrice = drugMaster?.price || it.unit_price || 50;
      totalAmount += unitPrice * (it.quantity || 1);

      return {
        drug_id: it.drug_id,
        name: drugMaster?.trade_name || drugMaster?.name || 'ยาทั่วไป',
        drug_name: drugMaster?.trade_name || drugMaster?.name || 'ยาทั่วไป',
        drug_tier: tier,
        unit_price: unitPrice,
        quantity: it.quantity || 1,
      };
    });

    const maxTier = populatedItems.reduce(
      (max, item) => Math.max(max, item.drug_tier || 1),
      1
    );

    if (allergyConflicts.length > 0 && !bypass_allergy_warning) {
      throw createError({
        statusCode: 422,
        message: 'พบความเสี่ยงแพ้ยาตามประวัติการแพ้ยาของผู้ป่วย',
        data: { conflicts: allergyConflicts },
      });
    }

    if (maxTier === 3 && !prescription_id) {
      throw createError({
        statusCode: 400,
        message: 'คำสั่งซื้อนี้มียาตามใบสั่งแพทย์ (Tier 3) ต้องแนบภาพถ่ายใบสั่งแพทย์ก่อนยืนยัน',
      });
    }

    const orderId = `PG-${Date.now().toString().slice(-8)}`;
    const pharmacy = memoryStore.pharmacies.find((p: any) => p.pharmacy_id === pharmacy_id || p.id === pharmacy_id);

    const newOrder: Order = {
      id: orderId,
      order_id: orderId,
      customer_id,
      customer_name: 'คุณสมชาย ใจดี',
      customer_phone: '081-111-1111',
      pharmacy_id,
      pharmacy_name: pharmacy?.name || 'ร้านยาเภสัชจุฬาพาณิชย์ (ข.ย.1)',
      prescription_id,
      total_amount: Math.round(totalAmount * 100) / 100,
      status: 'CREATED',
      delivery_address,
      created_at: new Date().toISOString().replace('T', ' ').substring(0, 19),
      updated_at: new Date().toISOString().replace('T', ' ').substring(0, 19),
      max_tier: maxTier,
      items: populatedItems,
    };

    memoryStore.orders.unshift(newOrder);

    // Cryptographic audit log
    const prevLog = memoryStore.auditLogs[memoryStore.auditLogs.length - 1];
    const prevHash = prevLog ? (prevLog.payload_hash || prevLog.sha256_hash) : 'GENESIS';
    const logHash = createChainedHash({ orderId, totalAmount, maxTier, itemsCount: items.length }, prevHash);

    memoryStore.auditLogs.push({
      id: `log-${Date.now()}`,
      log_id: `log-${Date.now()}`,
      order_id: orderId,
      actor_id: customer_id,
      actor_name: 'Cust#501 (สมชาย)',
      action_type: 'CREATE_ORDER',
      action: 'CREATE_ORDER',
      resource_target: `orders/${orderId}`,
      payload_hash: logHash,
      sha256_hash: logHash,
      prev_hash: prevHash,
      previous_hash: prevHash,
      ip_address: '127.0.0.1',
      created_at: new Date().toISOString().replace('T', ' ').substring(0, 19),
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
    });

    return {
      success: true,
      order_id: orderId,
      status: newOrder.status,
      max_tier: maxTier,
      total_amount: newOrder.total_amount,
      order: newOrder,
    };
  } catch (error: any) {
    throw createError({ statusCode: error.statusCode || 500, message: error.message });
  }
});
