#!/usr/bin/env node
// Cổng máy cho Việc 2 (tự đi bảng). Không thư viện ngoài. Dùng: node kiem-di-bang.mjs [g-001 ...]
// Kiểm: đủ mặt hàng; ketQua hợp lệ; mọi `trich` nguyên văn trong tệp thư viện của gói; mã có trong biểu;
// chuỗi 4 → 6 → 8 liền mạch (tiền tố); bậc 6/8 trích chứa đúng dòng biểu của mã đã chọn; DUNG_HOI có câu hỏi.
import fs from 'node:fs';
import path from 'node:path';

const GOC = path.dirname(new URL(import.meta.url).pathname);
const chuan = (s) => String(s ?? '').normalize('NFC').replace(/¦/g, ' ').replace(/\s+/g, ' ').trim();
const MA = JSON.parse(fs.readFileSync(path.join(GOC, 'thu-vien', 'ma.json'), 'utf8'));
const boNho = new Map();
function thuVien(tep) {
  if (!boNho.has(tep)) {
    const tho = fs.readFileSync(path.join(GOC, tep), 'utf8');
    const dong = new Map();
    for (const l of tho.split('\n')) { const m = /^(\d{4,8})\s+(.+)$/.exec(l); if (m && !dong.has(m[1])) dong.set(m[1], chuan(m[2])); }
    boNho.set(tep, { chu: chuan(tho), dong });
  }
  return boNho.get(tep);
}
const chon = process.argv.slice(2);
const DIR_KQ = path.join(GOC, 'di-bang', 'ket-qua');
const tepKq = (fs.existsSync(DIR_KQ) ? fs.readdirSync(DIR_KQ) : []).filter((f) => /^g-\d{3}\.json$/.test(f))
  .filter((f) => !chon.length || chon.includes(f.replace('.json', ''))).sort();
const dem = { CHOT_8: 0, DUNG_HOI: 0, LOAI_TRU: 0 };
let hong = 0;
for (const f of tepKq) {
  const goi = f.replace('.json', '');
  const loi = [];
  let kq; let de;
  try { kq = JSON.parse(fs.readFileSync(path.join(DIR_KQ, f), 'utf8')); } catch (e) { loi.push(`JSON hỏng: ${e.message}`); }
  try { de = JSON.parse(fs.readFileSync(path.join(GOC, 'di-bang', 'hang-cho', f), 'utf8')); } catch { loi.push('không có gói tương ứng'); }
  if (kq && de) {
    const tv = thuVien(de.thuVien);
    const theoStt = new Map((kq.ca || []).map((c) => [c.stt, c]));
    for (const d of de.ca) {
      const c = theoStt.get(d.stt); const t = `#${d.stt}`;
      if (!c) { loi.push(`${t} thiếu`); continue; }
      if (c.id !== d.id) loi.push(`${t} id lệch`);
      if (!(c.ketQua in dem)) { loi.push(`${t} ketQua "${c.ketQua}"`); continue; }
      const vet = Array.isArray(c.vet) ? c.vet : [];
      for (const v of vet) {
        const tr = chuan(v.trich);
        if (tr.length < 3 || tr.length > 400) loi.push(`${t} bậc ${v.bac} trich dài ${tr.length}`);
        else if (!tv.chu.includes(tr)) loi.push(`${t} bậc ${v.bac} trich không nguyên văn`);
      }
      if (c.ketQua === 'LOAI_TRU') {
        if (vet.length !== 1) loi.push(`${t} LOAI_TRU cần đúng 1 bước`);
        dem.LOAI_TRU += 1; continue;
      }
      const can = c.ketQua === 'CHOT_8' ? [4, 6, 8] : null;
      if (can && JSON.stringify(vet.map((v) => Number(v.bac))) !== JSON.stringify(can)) loi.push(`${t} CHOT_8 cần đủ bậc 4,6,8`);
      if (c.ketQua === 'DUNG_HOI') {
        if (!vet.length || vet.length > 2) loi.push(`${t} DUNG_HOI cần 1–2 bậc`);
        if (!chuan(c.cauHoi) || !chuan(c.thieu)) loi.push(`${t} DUNG_HOI thiếu cauHoi/thieu`);
      }
      let truoc = '';
      for (const v of vet) {
        const m = String(v.chon ?? '').replace(/\D/g, '');
        const dai = { 4: 4, 6: 6, 8: 8 }[Number(v.bac)];
        if (!dai || m.length !== dai) { loi.push(`${t} bậc ${v.bac} mã "${v.chon}" sai độ dài`); break; }
        if (!(m in MA)) { loi.push(`${t} mã ${m} không có trong biểu`); break; }
        if (truoc && !m.startsWith(truoc)) { loi.push(`${t} ${m} không nằm dưới ${truoc}`); break; }
        if (dai > 4) { const dongMa = tv.dong.get(m); if (dongMa && !chuan(v.trich).includes(dongMa)) loi.push(`${t} bậc ${dai} trich không chứa dòng biểu của ${m}`); }
        truoc = m;
      }
      if (vet.length && String(c.ma ?? '').replace(/\D/g, '') !== truoc) loi.push(`${t} ma khác mã bậc cuối`);
      dem[c.ketQua] += 1;
    }
  }
  hong += loi.length ? 1 : 0;
  console.log(`${loi.length ? '✗' : '✓'} ${goi}${loi.length ? ` — ${loi.length} lỗi: ${loi.slice(0, 6).join('; ')}` : ''}`);
}
console.log(`Gói: ${tepKq.length}, hỏng: ${hong}. CHOT_8 ${dem.CHOT_8}, DUNG_HOI ${dem.DUNG_HOI}, LOAI_TRU ${dem.LOAI_TRU}`);
process.exit(hong ? 1 : 0);
