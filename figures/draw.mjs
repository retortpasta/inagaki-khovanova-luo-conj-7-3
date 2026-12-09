import { writeFileSync } from 'node:fs';

// Generate chip-firing triangle F_4 (n=4 => 16 chips) showing transition at row i* into exact bottom triangle R(L_max - 1)
function getRows(n) {
  let row = [1n << BigInt(n)];
  const out = [];
  while (true) {
    let first = -1, last = -1;
    for (let j = 0; j < row.length; j++) if (row[j] > 0n) { if (first === -1) first = j; last = j; }
    if (first === -1) break;
    out.push(row.slice(first, last + 1).map(Number));
    const next = new Array(row.length + 1).fill(0n);
    for (let j = first; j <= last; j++) {
      const h = row[j] >> 1n;
      if (h > 0n) { next[j] += h; next[j + 1] += h; }
    }
    row = next;
  }
  return out;
}

const rows = getRows(5); // n=5: 32 chips
const maxL = Math.max(...rows.map(r => r.length));
let iStar = 0;
rows.forEach((r, idx) => { if (r.length === maxL) iStar = idx; });

const cellW = 34, rowH = 26, topY = 95, cx = 290;
let cellsSvg = '';
rows.forEach((r, idx) => {
  const y = topY + idx * rowH;
  const startX = cx - (r.length * cellW) / 2;
  const inBot = idx >= iStar;
  const stroke = inBot ? '#4ade80' : '#38bdf8';
  const fill = inBot ? '#064e3b' : '#1e293b';
  cellsSvg += `<text x="26" y="${y + 17}" fill="${inBot ? '#4ade80' : '#94a3b8'}" font-size="11" font-family="monospace">i=${idx}${idx === iStar ? ' *' : ''} (L=${r.length})</text>\n`;
  r.forEach((val, j) => {
    const x = startX + j * cellW;
    cellsSvg += `<rect x="${x}" y="${y}" width="${cellW - 3}" height="${rowH - 4}" rx="4" fill="${fill}" stroke="${stroke}" stroke-width="${idx === iStar ? 2 : 1}"/>\n`;
    cellsSvg += `<text x="${x + (cellW - 3) / 2}" y="${y + 16}" fill="#f8fafc" font-size="12" font-weight="700" text-anchor="middle">${val}</text>\n`;
  });
});

const H = topY + rows.length * rowH + 30;
const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="940" height="${H}" viewBox="0 0 940 ${H}" font-family="Inter, Segoe UI, Arial, sans-serif">
  <rect width="940" height="${H}" fill="#0f172a"/>
  <text x="470" y="34" fill="#f8fafc" font-size="19" font-weight="700" text-anchor="middle">
    Chip-Firing Triangle F_n &amp; Proof of Inagaki-Khovanova-Luo Conjecture 7.3
  </text>
  <text x="470" y="56" fill="#94a3b8" font-size="13" text-anchor="middle">
    Strict-then-constant invariant on c_i(t) = ceil(E_i(t)/2) forces E_{i*} = 0 at the last maximum-length row i*
  </text>

  ${cellsSvg}

  <!-- Right explanation box -->
  <rect x="520" y="95" width="396" height="${H - 125}" rx="12" fill="#1e293b" stroke="#334155"/>
  <text x="542" y="126" fill="#4ade80" font-size="15" font-weight="700">Exact Transition &amp; Invariant (All n &gt;= 1)</text>
  <text x="542" y="156" fill="#cbd5e1" font-size="12.5">Excess relative to bottom-triangle template R(L-1):</text>
  <text x="556" y="178" fill="#38bdf8" font-size="12.5" font-family="monospace">E_i(t) = v_i(t) - min(2t + 1, L_i - 1) &gt;= 0</text>
  <text x="556" y="198" fill="#38bdf8" font-size="12.5" font-family="monospace">c_i(t) = ceil(E_i(t) / 2)</text>

  <text x="542" y="232" fill="#fde047" font-size="13" font-weight="700">Lemma 1 (Exact Piecewise Recurrence):</text>
  <text x="556" y="254" fill="#e2e8f0" font-size="12">Grow (c_i(0)&gt;=1): E_{i+1}(0) = c_i(0)-1,</text>
  <text x="556" y="272" fill="#e2e8f0" font-size="12">  E_{i+1}(t) = c_i(t-1) + c_i(t) - 2  (t &gt;= 1)</text>
  <text x="556" y="294" fill="#e2e8f0" font-size="12">Shrink (c_i(0)=0): E_{i+1}(t) = c_i(t) + c_i(t+1)</text>

  <text x="542" y="328" fill="#fde047" font-size="13" font-weight="700">Lemma 2 (Strict-Then-Constant Invariant):</text>
  <text x="556" y="350" fill="#e2e8f0" font-size="12">c_i(0) &lt; c_i(1) &lt; ... &lt; c_i(p_i) = ... = c_i(m_i)</text>
  <text x="556" y="370" fill="#94a3b8" font-size="11.5">Preserved inductively under every Grow and Shrink step.</text>

  <text x="542" y="404" fill="#4ade80" font-size="13" font-weight="700">3-Line Proof of Conjecture 7.3 at Row i*:</text>
  <text x="556" y="426" fill="#e2e8f0" font-size="12">1. Row i* cannot grow =&gt; E_{i*}(0) = c_{i*}(0) = 0.</text>
  <text x="556" y="446" fill="#e2e8f0" font-size="12">2. Row i*+1 cannot grow =&gt; 0 = E_{i*+1}(0) = c_{i*}(1).</text>
  <text x="556" y="466" fill="#e2e8f0" font-size="12">3. Strict-then-constant + c(0)=c(1)=0 =&gt; E_{i*} == 0!</text>
  <text x="556" y="488" fill="#4ade80" font-size="12" font-weight="700">Bottom triangle = R(L_max-1), ..., R(1) (height L_max-1).</text>
</svg>
`;

writeFileSync(new URL('./diagram.svg', import.meta.url), svg, 'utf8');
console.log('Generated 02 figures/diagram.svg');
