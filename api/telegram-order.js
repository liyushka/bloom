function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_ADMIN_CHAT_ID || '1838847684';

  if (!token) {
    return res.status(503).json({
      ok: false,
      error: 'Telegram is not configured (missing TELEGRAM_BOT_TOKEN on server)',
    });
  }

  const order = req.body?.order;
  if (!order || !order.id || !Array.isArray(order.items) || order.items.length === 0) {
    return res.status(400).json({ ok: false, error: 'Invalid order payload' });
  }

  const [datePart = '', timePart = ''] = String(order.createdAt || '').split(' ');
  const productsList = order.items
    .map((item) => `• ${escapeHtml(item.name)} ×${Number(item.qty || 1)}`)
    .join('\n');

  const text = [
    '🌸 NEW ORDER — BLOSSOM!',
    '━━━━━━━━━━━━━━━━',
    '📦 ORDER INFORMATION',
    `Order number: #${escapeHtml(order.id)}`,
    `Date: ${escapeHtml(datePart)}`,
    `Time: ${escapeHtml(timePart)}`,
    '🌷 PRODUCTS',
    productsList,
    '━━━━━━━━━━━━━━━━',
    '👤 CUSTOMER INFORMATION',
    `Name: ${escapeHtml(order.customerName)}`,
    `Phone: ${escapeHtml(order.customerPhone)}`,
    `Address: ${escapeHtml(order.deliveryAddress)}`,
    '🚚 DELIVERY',
    `Method: ${escapeHtml(order.deliveryMethod)}`,
    `Date: ${escapeHtml(order.deliveryDate)}`,
    `Time: ${escapeHtml(order.deliveryTime)}`,
    '💳 PAYMENT',
    `Method: ${escapeHtml(order.paymentMethod)}`,
    `💰 TOTAL: ${Number(order.totalUzs || 0).toLocaleString('en-US')} UZS`,
    '━━━━━━━━━━━━━━━━',
    '🟢 STATUS: NEW ORDER',
    'BLOSSOM — Flowers with meaning 🌸',
  ].join('\n');

  try {
    const tgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
    });

    const tgData = await tgRes.json();
    if (!tgRes.ok || !tgData.ok) {
      return res.status(502).json({
        ok: false,
        error: tgData.description || 'Telegram API rejected the message',
      });
    }

    return res.status(200).json({ ok: true, messageId: tgData.result?.message_id });
  } catch {
    return res.status(500).json({ ok: false, error: 'Network error while calling Telegram API' });
  }
}