# チップ発火三角形 $F_n$ の底部三角形の高さに関する Inagaki–Khovanova–Luo 予想 7.3 の証明

**Yusuke Saito** · 2026年12月9日 · 未査読プレプリント

[論文 (PDF)](paper/main.pdf) · [English README](README.md) · [証明全文](PROOF.md) · [定理と信頼境界](STATEMENTS.md) · [一次資料](SOURCES.md)

R. Inagaki, T. Khovanova, A. Luo (`arXiv:2601.09125v2`, 2026年11月) における未解決予想 **Conjecture 7.3**（「$2^n$ 個のチップから始まる対称チップ発火三角形 $F_n$ の底部三角形の高さは最大行長 $L_{\max}$ に対して $L_{\max} - 1$ である」）を、すべての $n \ge 1$ について無条件に証明しました。

![チップ発火三角形図](figures/diagram.svg)

## 主結果

余剰量 $E_i(t) := v_i(t) - \min(2t + 1, L_i - 1)$ および $c_i(t) := \lceil E_i(t)/2 \rceil$ に対し：
1. すべての行 $i \ge 0$ で $E_i(t) \ge 0$ であり、$c_i(0) < \dots < c_i(p_i) = \dots = c_i(m_i)$（**狭義単調増加のち定数**不変量）が成り立つ。
2. 最大行長 $L_{\max}$ を達成する最後の行 $i^*$ では行 $i^*$・$i^*+1$ の両方が縮小するため $c_{i^*}(0) = c_{i^*}(1) = 0 \implies E_{i^*} \equiv 0$ が強制され、高さ $L_{\max} - 1$ の底部三角形が出現する。

## 検証方法

```bash
node figures/draw.mjs
node verify.mjs
```

## 注意事項

本研究は査読前プレプリントであり、AI支援のもとで導出され、`verify.mjs` により $n=1\dots 16$ の全 6,162 行の不変量と $n \le 22$ の厳密一致が検査済みです。
