export function saveBestScore(key, score) { try { const prev = Number(localStorage.getItem(key) || 0); if (score > prev) localStorage.setItem(key, String(score)); } catch {} }
export function loadBestScore(key) { try { return Number(localStorage.getItem(key) || 0); } catch { return 0; } }
