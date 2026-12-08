// Coupon codes. Every update adds a few; each works once per save and lasts one week from its update.
// Codes are matched case-insensitively and ignore spaces and dashes.
export const COUPONS = [
  { code: 'NEWBLOOD24', ver: '2.4', until: '2026-12-15', reward: { crystals: 2000, permits: 5, skinTix: 3 }, label: '2.4 새 영웅 출시' },
  { code: 'STORY20', ver: '2.0', until: '2026-12-15', reward: { crystals: 3000, permits: 5 }, label: '2.0 업데이트 기념' },
  { code: 'NARHEL', ver: '2.0', until: '2026-12-15', reward: { crystals: 2000, essence: 150, tome: 6 }, label: '별의 왕국' },
  { code: 'BALANCE23', ver: '2.3', until: '2026-12-15', reward: { crystals: 1500, skinTix: 3 }, label: '2.3 밸런스 조정' },
  { code: 'PATCH22', ver: '2.2', until: '2026-12-15', reward: { crystals: 2000, skinTix: 5 }, label: '2.2 업데이트' },
  { code: 'FALLINGSTAR', ver: '2.1', until: '2026-12-15', reward: { skinTix: 10, permits: 5 }, label: '별이 떨어지는 밤' },
  { code: 'SKIN128', ver: '2.0', until: '2026-12-15', reward: { skinTix: 10, shards: 120 }, label: '장식의 회랑 개장' },
  { code: 'SEEDOFHOPE', ver: '2.0', until: '2026-12-15', reward: { permits: 5, seal: 8 }, label: '심연에서도 자라는 씨앗' },
  { code: 'ASHEN19', ver: '1.9', until: '2026-12-15', reward: { crystals: 3000, permits: 5 }, label: '1.9 업데이트 기념' },
  { code: 'SANCTUM2026', ver: '1.9', until: '2026-12-15', reward: { crystals: 1500, essence: 120, tome: 5 }, label: '성역 개방 감사' },
  { code: 'TYPECHART', ver: '1.9', until: '2026-12-15', reward: { permits: 3, seal: 6 }, label: '속성 상성 추가 기념' },
];

export const normCode = (s) => String(s || '').toUpperCase().replace(/[\s\-_]/g, '');

// The admin code is kept only as a SHA-256 digest so it does not sit in the source as text.
const ADMIN_DIGEST = '5f71d95ababa19405148ba61b9382334451e17e980f57c68678631c7ff04984e';
export async function digest(s) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('ashen:' + normCode(s)));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}
export async function isAdminCode(s) { try { return (await digest(s)) === ADMIN_DIGEST; } catch (e) { return false; } }

export const REWARD_NAMES = { crystals: '잿빛 결정', permits: '모집 허가증', tokens: '잔불 증표', essence: '정수', seal: '인장', tome: '기술서', skinTix: '장식권', shards: '빛조각' };
export const rewardText = (r) => Object.entries(r).map(([k, v]) => `${REWARD_NAMES[k] || k} ${v.toLocaleString()}`).join(', ');
