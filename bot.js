import { getNewMeme } from './fetcher.js';

const BOT_TOKEN = process.env.BOT_TOKEN || '8639494503:AAGzuSudinzDRjaXAO7ZyMyVWLz5ThvIkoE';
const CHAT_ID = process.env.CHAT_ID || '-1003826085373';
const INTERVAL_MIN = parseInt(process.env.INTERVAL_MIN || '5', 10);

async function sendMeme(meme) {
  const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendPhoto`;
  const payload = {
    chat_id: CHAT_ID,
    photo: meme.url,
    caption: meme.title || undefined,
  };

  try {
    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await resp.json();
    if (data.ok) {
      console.log(`[${new Date().toISOString()}] Posted: "${meme.title}" (${meme.score} upvotes)`);
      return true;
    } else {
      console.error(`[${new Date().toISOString()}] Telegram error:`, data.description);
      return false;
    }
  } catch (e) {
    console.error(`[${new Date().toISOString()}] Network error:`, e.message);
    return false;
  }
}

async function tick() {
  console.log(`[${new Date().toISOString()}] Fetching meme...`);
  const meme = await getNewMeme();
  if (!meme) {
    console.log(`[${new Date().toISOString()}] No new meme found, skipping.`);
    return;
  }
  await sendMeme(meme);
}

console.log(`Meme Bot Server started`);
console.log(`Target: ${CHAT_ID}`);
console.log(`Interval: ${INTERVAL_MIN} minutes`);
console.log(`BOT_TOKEN: ${BOT_TOKEN.slice(0, 8)}...`);

// First run immediately
tick();

// Then every N minutes
setInterval(tick, INTERVAL_MIN * 60 * 1000);
