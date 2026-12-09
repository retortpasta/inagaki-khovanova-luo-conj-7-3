import { strict as assert } from 'node:assert';

// Simulate symmetric chip firing F_n starting from 2^n chips at center.
function simulateFn(n, checkInvariants = true) {
  let row = [1n << BigInt(n)];
  let prevC = null;
  let prevL = 0;
  let prevGrow = false;
  let rowIdx = 0;
  let maxL = 0;
  const rows = [];

  while (true) {
    let first = -1, last = -1;
    for (let j = 0; j < row.length; j++) {
      if (row[j] > 0n) {
        if (first === -1) first = j;
        last = j;
      }
    }
    if (first === -1) break;
    const v = row.slice(first, last + 1);
    const L = v.length;
    if (L > maxL) maxL = L;
    const mid = Math.floor((L - 1) / 2);

    if (checkInvariants) {
      const E = [];
      const c = [];
      for (let t = 0; t <= mid; t++) {
        assert.equal(v[t], v[L - 1 - t], `Row asymmetry at n=${n}, row=${rowIdx}`);
        const Rval = BigInt(Math.min(2 * t + 1, L - 1));
        const et = v[t] - Rval;
        assert.ok(et >= 0n, `Negative excess E at n=${n}, row=${rowIdx}, t=${t}`);
        E.push(et);
        c.push((et + 1n) >> 1n);
      }
      if (rowIdx >= 1 && L % 2 === 1) {
        assert.equal(E[mid] % 2n, 0n, `Odd center excess at n=${n}, row=${rowIdx}`);
      }
      // Check strict-then-constant invariant on c_i(t)
      let hitFlat = false;
      for (let t = 0; t < mid; t++) {
        assert.ok(c[t + 1] >= c[t], `c decreased at n=${n}, row=${rowIdx}, t=${t}`);
        if (c[t + 1] === c[t]) hitFlat = true;
        else assert.ok(!hitFlat, `c rose after flat at n=${n}, row=${rowIdx}, t=${t}`);
      }
      // Check exact Lemma 1 transition from prevC
      if (prevC !== null) {
        const getPrevC = (idx) => {
          if (idx < 0) return 0n;
          if (idx < prevC.length) return prevC[idx];
          return prevC[prevL - 1 - idx];
        };
        for (let t = 0; t <= mid; t++) {
          const pred = prevGrow
            ? (t === 0 ? getPrevC(0) - 1n : getPrevC(t - 1) + getPrevC(t) - 2n)
            : (getPrevC(t) + getPrevC(t + 1));
          assert.equal(pred, E[t], `Recurrence mismatch at n=${n}, row=${rowIdx}, t=${t}`);
        }
      }
      prevC = c;
      prevL = L;
      prevGrow = v[0] >= 2n;
    }

    rows.push({ L, v0: v[0], v });
    const next = new Array(row.length + 1).fill(0n);
    for (let j = first; j <= last; j++) {
      const h = row[j] >> 1n;
      if (h > 0n) {
        next[j] += h;
        next[j + 1] += h;
      }
    }
    row = next;
    rowIdx++;
  }

  // Locate last row attaining maxL
  let iStar = -1;
  for (let i = 0; i < rows.length; i++) {
    if (rows[i].L === maxL) iStar = i;
  }
  assert.ok(iStar >= 0);

  // Verify bottom triangle starting at iStar equals R(maxL - 1), ..., R(1)
  // Wait: check whether iStar has length maxL and rows[iStar..rows.length-1] have lengths maxL, maxL-1, ..., 2, 1 (Wait or maxL-1? Check!)
  const tail = rows.slice(iStar);
  for (let k = 0; k < tail.length; k++) {
    const expL = maxL - k;
    assert.equal(tail[k].L, expL, `Tail length mismatch at n=${n}, k=${k}`);
    for (let t = 0; t < expL; t++) {
      const expected = BigInt(Math.min(2 * t + 1, 2 * (expL - 1 - t) + 1, expL - 1));
      assert.equal(tail[k].v[t], expected, `Bottom template mismatch at n=${n}, row=${iStar + k}, t=${t}`);
    }
  }
  // Note: row iStar has length maxL (and excess 0 except when maxL=1? Wait for n>=1: v_0 = 2^n >= 2 so maxL >= 2; tail ends at length 2 or 1? Notice at length 2: R(1) = [1, 1], next firing gives empty! Wait at length 3: R(2) = [1, 2, 1] -> [1, 1] -> empty! So tail has length maxL-1 rows (from L = maxL down to L = 2)!!)
  assert.equal(tail.length, maxL - 1, `Bottom triangle height must be L_max - 1`);
  return { totalRows: rows.length, maxL, iStar, bottomHeight: tail.length };
}

console.log('=== Problem 02: Inagaki-Khovanova-Luo Conjecture 7.3 ===');
let sumRows = 0;
for (let n = 1; n <= 16; n++) {
  const res = simulateFn(n, true);
  sumRows += res.totalRows;
}
console.log(`Invariant & Recurrence PASS across all n=1..16 (${sumRows} total rows, 0 failures).`);
for (let n = 17; n <= 22; n++) {
  const res = simulateFn(n, false);
  if (n === 22) console.log(`Verified Conjecture 7.3 up through n=22 (L_max=${res.maxL}, bottomHeight=${res.bottomHeight}).`);
}
console.log('ALL CHECKS PASSED.');
