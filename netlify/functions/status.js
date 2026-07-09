const { getStore } = require('@netlify/blobs');

const GOALS = [
  { threshold: 5, title: 'Hidden Photo Set 01', type: 'photo' },
  { threshold: 10, title: 'Behind Clip 01', type: 'video' },
  { threshold: 25, title: 'Member Message', type: 'message' },
  { threshold: 50, title: '8 Makes 1 Team Special', type: 'special' }
];

async function getTotal(store) {
  const data = await store.get('status', { type: 'json' }).catch(() => null);
  return data && Number.isFinite(data.total) ? data.total : 0;
}

exports.handler = async () => {
  try {
    const store = getStore('ateez-hidden-archive-demo');
    const total = await getTotal(store);
    const nextGoal = GOALS.find(goal => total < goal.threshold) || null;
    const unlocked = GOALS.filter(goal => total >= goal.threshold);

    return {
      statusCode: 200,
      headers: { 'content-type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ total, goals: GOALS, nextGoal, unlocked })
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers: { 'content-type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ error: 'Failed to load status', detail: error.message })
    };
  }
};
