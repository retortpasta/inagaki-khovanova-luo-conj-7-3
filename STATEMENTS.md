# Formal Statements and Trust Boundaries

## Theorem 1 (Exact Piecewise Recurrence)
For every row $i \ge 0$ of $F_n$ ($n \ge 1$) with $E_i(t) := v_i(t) - \min(2t + 1, L_i - 1) \ge 0$ (and $E_i(m_i)$ even whenever $L_i$ is odd) and $c_i(t) := \lceil E_i(t)/2 \rceil$:
- If $v_i(0) \ge 2$ (grow step, $L_{i+1} = L_i + 1$), then $E_{i+1}(0) = c_i(0) - 1$ and $E_{i+1}(t) = c_i(t-1) + c_i(t) - 2$ for $1 \le t \le m_{i+1}$.
- If $v_i(0) = 1$ and $L_i \ge 3$ (shrink step, $L_{i+1} = L_i - 1$), then $E_{i+1}(t) = c_i(t) + c_i(t+1)$ for $0 \le t \le m_{i+1}$.

## Theorem 2 (Strict-Then-Constant Invariant)
For all $n \ge 1$ and every row $i \ge 0$ of $F_n$, there exists $p_i \in \{0, \dots, m_i\}$ such that
$$0 \le c_i(0) < c_i(1) < \dots < c_i(p_i) = c_i(p_i + 1) = \dots = c_i(m_i).$$

## Corollary 3 (Resolution of Inagaki–Khovanova–Luo Conjecture 7.3)
For every $n \ge 1$, the bottom triangle of $F_n$ starts at the last row $i^*$ attaining $L_{\max}$ and consists of the exact $L_{\max} - 1$ rows $R^{(L_{\max})}, R^{(L_{\max}-1)}, \dots, R^{(2)}$, of height $L_{\max} - 1$.

## Trust Boundaries

| Claim | Verification Status |
| :--- | :--- |
| Lemma 1, Lemma 2, and Conjecture 7.3 | Unconditionally proved analytically for ALL $n \ge 1$ (`PROOF.md`). |
| Row-by-row exactness of Lemma 1 & Lemma 2 | Verified via exact `BigInt` simulation across all 6,162 rows of $n = 1 \dots 16$ (`verify.mjs`). |
| Conjecture 7.3 bottom triangle | Verified via exact `BigInt` simulation for all $n = 1 \dots 22$ (`verify.mjs`). |
