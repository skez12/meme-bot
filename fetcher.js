import fs from 'fs';

const HISTORY_FILE = './posted_memes.json';
const BLACKLIST = ['напиши', 'комментарий', 'лучший', 'лучшего', 'поставь', 'лайк', 'голосуй', 'опрос', 'конкурс', 'флуд', 'nsfw', 'porn', 'xxx', 'тикток', 'tiktok'];

function loadHistory() {
  if (fs.existsSync(HISTORY_FILE)) {
    return new Set(JSON.parse(fs.readFileSync(HISTORY_FILE, 'utf8')));
  }
  return new Set();
}

function saveHistory(history) {
  fs.writeFileSync(HISTORY_FILE, JSON.stringify([...history]));
}

function hasCyrillic(text) {
  return /[\u0400-\u04FF]/.test(text);
}

function isBlacklisted(title) {
  const t = title.toLowerCase();
  return BLACKLIST.some(w => t.includes(w));
}

async function getRedditMemes() {
  const subs = ['Pikabu', 'RU_Memes', 'ru_memes', 'russianmemes', 'ru_irl'];
  const sub = subs[Math.floor(Math.random() * subs.length)];
  try {
    const resp = await fetch(`https://www.reddit.com/r/${sub}/hot.json?limit=50`, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; MemeBot/1.0)' }
    });
    const data = await resp.json();
    const posts = data?.data?.children || [];
    const memes = [];

    for (const post of posts) {
      const p = post.data;
      if (p.is_video || p.stickied || p.over_18 || p.is_self) continue;
      const url = p.url_overridden_by_dest || '';
      if (!/\.(jpg|jpeg|png|gif|webp)(\?.*)?$/i.test(url)) continue;

      const title = p.title || '';
      if (isBlacklisted(title)) continue;

      const score = p.score || 0;
      const ratio = p.upvote_ratio || 1;
      const minScore = sub === 'Pikabu' ? 30 : sub === 'RU_Memes' || sub === 'ru_memes' ? 1 : 3;
      const minRatio = sub === 'Pikabu' ? 0.5 : 0.6;

      if (score < minScore || ratio < minRatio) continue;

      memes.push({ id: `rd_${p.id}`, title, url, source: 'reddit', score, ratio });
    }

    memes.sort((a, b) => b.score - a.score);
    const top = memes.slice(0, 10);
    for (let i = top.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [top[i], top[j]] = [top[j], top[i]];
    }
    return top;
  } catch {
    return [];
  }
}

export async function getNewMeme() {
  const history = loadHistory();

  for (let attempt = 0; attempt < 5; attempt++) {
    const memes = await getRedditMemes();
    for (const meme of memes) {
      if (!history.has(meme.id) && hasCyrillic(meme.title)) {
        history.add(meme.id);
        saveHistory(history);
        return meme;
      }
    }
  }

  for (let attempt = 0; attempt < 3; attempt++) {
    const memes = await getRedditMemes();
    for (const meme of memes) {
      if (!history.has(meme.id) && hasCyrillic(meme.title)) {
        history.add(meme.id);
        saveHistory(history);
        return meme;
      }
    }
  }
  return null;
}
