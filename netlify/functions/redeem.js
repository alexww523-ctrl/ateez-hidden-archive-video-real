const { getStore } = require('@netlify/blobs');

const GOALS = [
  { threshold: 5, title: 'Hidden Photo Set 01', type: 'photo' },
  { threshold: 10, title: 'Behind Clip 01', type: 'video' },
  { threshold: 25, title: 'Member Message', type: 'message' },
  { threshold: 50, title: '8 Makes 1 Team Special', type: 'special' }
];

function normalizeCode(raw) {
  return String(raw || '').trim().toUpperCase().replace(/[^A-Z0-9-]/g, '');
}

async function getStatus(store) {
  const data = await store.get('status', { type: 'json' }).catch(() => null);
  return data && Number.isFinite(data.total) ? data : { total: 0, updatedAt: null };
}

exports.handler = async (event) => {
  try {
    if (event.httpMethod !== 'POST') {
      return { statusCode: 405, body: JSON.stringify({ error: 'Method not allowed' }) };
    }

    const body = JSON.parse(event.body || '{}');
    const code = normalizeCode(body.code);

    if (!code || code.length < 6) {
      return {
        statusCode: 400,
        headers: { 'content-type': 'application/json; charset=utf-8' },
        body: JSON.stringify({ error: 'Invalid code' })
      };
    }

    const store = getStore('ateez-hidden-archive-demo');
    const redeemedKey = `redeemed:${code}`;
    const existing = await store.get(redeemedKey, { type: 'json' }).catch(() => null);
    const status = await getStatus(store);

    if (existing) {
      const nextGoal = GOALS.find(goal => status.total < goal.threshold) || null;
      const unlocked = GOALS.filter(goal => status.total >= goal.threshold);
      return {
        statusCode: 200,
        headers: { 'content-type': 'application/json; charset=utf-8' },
        body: JSON.stringify({ ok: true, alreadyRedeemed: true, code, total: status.total, goals: GOALS, nextGoal, unlocked })
      };
    }

    const newTotal = status.total + 1;
    const now = new Date().toISOString();
    await store.setJSON(redeemedKey, { code, redeemedAt: now });
    await store.setJSON('status', { total: newTotal, updatedAt: now });

    const nextGoal = GOALS.find(goal => newTotal < goal.threshold) || null;
    const unlocked = GOALS.filter(goal => newTotal >= goal.threshold);

    return {
      statusCode: 200,
      headers: { 'content-type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ ok: true, alreadyRedeemed: false, code, total: newTotal, goals: GOALS, nextGoal, unlocked })
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers: { 'content-type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ error: 'Failed to redeem code', detail: error.message })
    };
  }
};
