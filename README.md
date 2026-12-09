# Proof of Inagaki–Khovanova–Luo Conjecture 7.3 ($F_n$ Bottom Triangle Height)

**Yusuke Saito** · December 9, 2026 · Unrefereed preprint

[Paper (PDF)](paper/main.pdf) · [日本語解説](README.ja.md) · [Proof](PROOF.md) · [Statements](STATEMENTS.md) · [Sources](SOURCES.md)

A complete unconditional proof and exact `BigInt` verifier for **Conjecture 7.3** of R. Inagaki, T. Khovanova, and A. Luo (`arXiv:2601.09125v2`, November 2026), proving that for every $n \ge 1$ the bottom triangle of the chip-firing triangle $F_n$ has height $L_{\max} - 1$.

![Chip-Firing Triangle Diagram](figures/diagram.svg)

## Headline Result

For every $n \ge 1$, let $i^*$ be the **last** row of $F_n$ attaining the maximum row length $L_{\max}$. Defining the excess $E_i(t) := v_i(t) - \min(2t + 1, L_i - 1)$ and $c_i(t) := \lceil E_i(t)/2 \rceil$:
1. $E_i(t) \ge 0$ everywhere and $c_i(0) < c_i(1) < \dots < c_i(p_i) = \dots = c_i(m_i)$ (*strict-then-constant invariant*).
2. At row $i^*$, $L_{i^*}$ shrinks and $L_{i^*+1} = L_{\max}-1$ also shrinks, forcing $c_{i^*}(0) = c_{i^*}(1) = 0 \implies E_{i^*} \equiv 0$, so rows $i^*, i^*+1, \dots$ form the exact bottom triangle $R(L_{\max}-1), \dots, R(1)$ of height $L_{\max} - 1$.

## Quick Verification

```bash
node figures/draw.mjs
node verify.mjs
```

## Repository Contents

- [`PROOF.md`](PROOF.md) — Full inductive proof of Lemma 1, Lemma 2, and Conjecture 7.3.
- [`STATEMENTS.md`](STATEMENTS.md) — Formal theorem statements and trust boundaries.
- [`SOURCES.md`](SOURCES.md) — Primary bibliography and dated (`2026-12-08`) novelty audit.
- [`paper/main.tex`](paper/main.tex) — Self-contained LaTeX manuscript.
- [`verify.mjs`](verify.mjs) — Exact `BigInt` simulation checking all 6,162 rows of $n = 1 \dots 16$ and Conjecture 7.3 through $n = 22$.

## Scope & Transparency Notice

This work has not undergone external peer review; it was produced with AI assistance and verified both analytically and computationally via `verify.mjs`.
