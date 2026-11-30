#!/usr/bin/env node
// Cổng máy cho kết quả soát mã chốt (không thư viện ngoài). Dùng: node kiem.mjs [lo-001 ...]
// Kiểm: đủ ca, đúng stt/id, ketLuan hợp lệ, maDung (nếu có) nằm trong mã 8 số của lô,
// trichQuyetDinh là đoạn NGUYÊN VĂN của tệp lô (10–300 ký tự), KHONG_DU phải có `thieu`.
import fs from 'node:fs';
import path from 'node:path';

const GOC = path.dirname(new URL(import.meta.url).pathname);
const chuan = (s) => String(s ?? '').normalize('NFC').replace(/¦/g, ' ').replace(/\s+/g, ' ').trim();
const chon = process.argv.slice(2);
const tepKq = fs.readdirSync(path.join(GOC, 'ket-qua')).filter((f) => /^lo-\d{3}\.json$/.test(f))
  .filter((f) => !chon.length || chon.includes(f.replace('.json', '')));
let hongTong = 0;
const dem = { DUNG: 0, SAI: 0, KHONG_DU: 0 };
for (const f of tepKq.sort()) {
  const lo = f.replace('.json', '');
  const loi = [];
  let kq; let de; let chu;
  try { kq = JSON.parse(fs.readFileSync(path.join(GOC, 'ket-qua', f), 'utf8')); } catch (e) { loi.push(`JSON hỏng: ${e.message}`); }
  try {
    de = JSON.parse(fs.readFileSync(path.join(GOC, 'hang-cho', `${lo}.json`), 'utf8'));
    chu = chuan(fs.readFileSync(path.join(GOC, 'hang-cho', `${lo}.md`), 'utf8'));
  } catch { loi.push('không có lô tương ứng trong hang-cho/'); }
  if (kq && de) {
    const theoStt = new Map((kq.ca || []).map((c) => [c.stt, c]));
    const hopLe = new Set(de.maHopLe);
    for (const d of de.ca) {
      const c = theoStt.get(d.stt);
      if (!c) { loi.push(`ca ${d.stt}: thiếu`); continue; }
      if (c.id !== d.id) loi.push(`ca ${d.stt}: id lệch`);
      if (!['DUNG', 'SAI', 'KHONG_DU'].includes(c.ketLuan)) { loi.push(`ca ${d.stt}: ketLuan "${c.ketLuan}"`); continue; }
      const t = chuan(c.trichQuyetDinh);
      if (t.length < 10 || t.length > 300) loi.push(`ca ${d.stt}: trichQuyetDinh dài ${t.length}`);
      else if (!chu.includes(t)) loi.push(`ca ${d.stt}: trichQuyetDinh không nguyên văn`);
      if (c.maDung && !hopLe.has(String(c.maDung).replace(/\D/g, ''))) loi.push(`ca ${d.stt}: maDung ${c.maDung} không có trong biểu của lô`);
      if (c.ketLuan === 'DUNG' && c.maDung && String(c.maDung).replace(/\D/g, '') !== d.maDaChon) loi.push(`ca ${d.stt}: DUNG mà maDung khác mã đã chọn`);
      if (c.ketLuan === 'KHONG_DU' && !chuan(c.thieu)) loi.push(`ca ${d.stt}: KHONG_DU thiếu trường thieu`);
      dem[c.ketLuan] += 1;
    }
  }
  hongTong += loi.length ? 1 : 0;
  console.log(`${loi.length ? '✗' : '✓'} ${lo}${loi.length ? ` — ${loi.length} lỗi: ${loi.slice(0, 6).join('; ')}` : ''}`);
}
console.log(`Lô: ${tepKq.length}, hỏng: ${hongTong}. Ca: DUNG ${dem.DUNG}, SAI ${dem.SAI}, KHONG_DU ${dem.KHONG_DU}`);
process.exit(hongTong ? 1 : 0);
