# Proof of Inagaki–Khovanova–Luo Conjecture 7.3

## 1. Setup and Bottom-Triangle Template

Starting from row $i = 0$ with $v_0 = (2^n)$ ($L_0 = 1$, $n \ge 1$), the chip-firing triangle $F_n$ updates row $i$ of positive symmetric integers $v_i(0), \dots, v_i(L_i - 1)$ ($v_i(t) = v_i(L_i - 1 - t)$) by setting $\tilde{v}(j) = \lfloor v_i(j-1)/2 \rfloor + \lfloor v_i(j)/2 \rfloor$ for $0 \le j \le L_i$ (with $v_i(-1) = v_i(L_i) = 0$) and trimming leading and trailing zeros.

- If $v_i(0) \ge 2$, then $\tilde{v}(0) = \lfloor v_i(0)/2 \rfloor \ge 1$, so row $i+1$ **grows** to length $L_{i+1} = L_i + 1$ with $v_{i+1}(j) = \tilde{v}(j)$.
- If $v_i(0) = 1$, then $\tilde{v}(0) = 0$. Provided $L_i \ge 3$ (since $v_i(1) \ge 2$ as shown below), $\tilde{v}(1) \ge 1$, so row $i+1$ **shrinks** to length $L_{i+1} = L_i - 1$ with $v_{i+1}(t) = \tilde{v}(t+1)$. When $L_i = 2$ and $v_i = (1, 1)$, all entries of $\tilde{v}$ vanish and the triangle terminates.

Define the bottom-triangle template of length $L \ge 1$ for $0 \le t \le m := \lfloor (L - 1)/2 \rfloor$:
$$R_t^{(L)} := \min(2t + 1, L - 1), \qquad R_{L - 1 - t}^{(L)} := R_t^{(L)}.$$
Define the excess and ceiling half-excess on row $i$ ($0 \le t \le m_i := \lfloor (L_i - 1)/2 \rfloor$):
$$E_i(t) := v_i(t) - R_t^{(L_i)}, \qquad c_i(t) := \left\lceil \frac{E_i(t)}{2} \right\rceil,$$
extended symmetrically by $c_i(L_i - 1 - t) = c_i(t)$.

---

## 2. Exact Transition Recurrence (Lemma 1)

Observe that for any integer $E \ge 0$ and any $t \ge 0$:
$$\left\lfloor \frac{(2t + 1) + E}{2} \right\rfloor = t + \left\lfloor \frac{1 + E}{2} \right\rfloor = t + \left\lceil \frac{E}{2} \right\rceil.$$
When $L_i$ is odd, the unique center index is $t = m_i = (L_i - 1)/2$, where $R_{m_i}^{(L_i)} = L_i - 1 = 2m_i$. If $E_i(m_i)$ is **even**, then $\lfloor (2m_i + E_i(m_i))/2 \rfloor = m_i + \frac{E_i(m_i)}{2} = m_i + c_i(m_i)$ as well. Hence, whenever $E_i \ge 0$ and $E_i(m_i)$ is even for odd $L_i$, **every** $j \in \{0, \dots, L_i - 1\}$ satisfies
$$\left\lfloor \frac{v_i(j)}{2} \right\rfloor = \min(j, L_i - 1 - j) + c_i(j)$$
for $0 \le j \le m_i$? Wait: check carefully!
- At $0 \le j < m_i$: $R_j^{(L_i)} = 2j + 1$, so $\lfloor v_i(j)/2 \rfloor = j + c_i(j)$!
- At $j = m_i$ when $L_i = 2m_i + 1$ (odd): $R_{m_i}^{(L_i)} = 2m_i$, and if $E_i(m_i)$ is even, $\lfloor v_i(m_i)/2 \rfloor = m_i + c_i(m_i)$!
- At $j = m_i$ when $L_i = 2m_i + 2$ (even): $R_{m_i}^{(L_i)} = \min(2m_i + 1, 2m_i + 1) = 2m_i + 1$, so $\lfloor v_i(m_i)/2 \rfloor = m_i + c_i(m_i)$ automatically!
Therefore, **at every $0 \le j \le m_i$ (and symmetrically for $L_i - 1 - j$):**
$$\left\lfloor \frac{v_i(j)}{2} \right\rfloor = \min(j, L_i - 1 - j) + c_i(j).$$

### Grow Step ($v_i(0) \ge 2 \iff E_i(0) \ge 1 \iff c_i(0) \ge 1$, $L_{i+1} = L_i + 1$)
- At $t = 0$: $v_{i+1}(0) = \lfloor v_i(0)/2 \rfloor = 0 + c_i(0)$, and $R_0^{(L_{i+1})} = \min(1, L_i) = 1$, so
  $$E_{i+1}(0) = c_i(0) - 1.$$
- At $1 \le t \le m_{i+1}$ (note $L_{i+1} - 1 = L_i$, so $2t \le L_i \implies 2t + 1 \le L_{i+1}$, Wait: at center $t = m_{i+1}$ when $L_{i+1} = 2t+1$ is odd, i.e., $L_i = 2t$ is even: $t - 1 = m_i$, and $c_i(t) = c_i(L_i - 1 - t) = c_i(m_i) = c_i(t-1)$! Check the non-excess terms: $\lfloor v_i(t-1)/2 \rfloor + \lfloor v_i(t)/2 \rfloor = (t-1 + c_i(t-1)) + (t + c_i(t))$? Careful when $t = m_{i+1} = L_i/2$: $\min(t, L_i - 1 - t) = L_i - 1 - t = t - 1$, so the constant part is $(t-1) + (t-1) = 2t - 2$, while $R_t^{(L_{i+1})} = L_i = 2t$! In general, for $1 \le t < m_{i+1}$ or even $L_{i+1}$, constant part is $(t-1) + t = 2t - 1$ while $R_t^{(L_{i+1})} = 2t + 1$):
  In **both** cases (interior AND odd center!), subtracting $R_t^{(L_{i+1})}$ from the constant parts gives $-2$, yielding universally:
  $$E_{i+1}(t) = c_i(t-1) + c_i(t) - 2 \qquad (1 \le t \le m_{i+1}).$$
  Furthermore, at an odd center of row $i+1$ ($L_i$ even), $c_i(t) = c_i(t-1)$, so $E_{i+1}(m_{i+1}) = 2c_i(t-1) - 2$ is automatically **even**.

### Shrink Step ($v_i(0) = 1 \iff E_i(0) = 0 \iff c_i(0) = 0$, $L_{i+1} = L_i - 1$)
- For $0 \le t \le m_{i+1}$, $v_{i+1}(t) = \lfloor v_i(t)/2 \rfloor + \lfloor v_i(t+1)/2 \rfloor$. Comparing $(t + \min(t+1, L_i - 2 - t))$ with $\min(2t + 1, L_i - 2) = R_t^{(L_{i+1})}$ shows exact cancellation at both $t < m_{i+1}$ ($t + (t+1) = 2t + 1$) and at an odd center $t = m_{i+1} = L_i/2 - 1$ ($t + t = 2t = L_i - 2$):
  $$E_{i+1}(t) = c_i(t) + c_i(t+1) \qquad (0 \le t \le m_{i+1}).$$
  At an odd center of row $i+1$ ($L_i$ even), $c_i(t+1) = c_i(t)$, so $E_{i+1}(m_{i+1}) = 2 c_i(t)$ is automatically **even**. $\square$

---

## 3. Strict-Then-Constant Invariant (Lemma 2)

**Claim:** For every row $i \ge 0$ of $F_n$ ($n \ge 1$):
1. $E_i(t) \ge 0$ for all $0 \le t \le m_i$, and $E_i(m_i)$ is even whenever $L_i$ is odd.
2. There exists $p_i \in \{0, \dots, m_i\}$ such that
   $$c_i(0) < c_i(1) < \dots < c_i(p_i) = c_i(p_i + 1) = \dots = c_i(m_i).$$

**Proof by induction on $i$:**
- **Base case $i = 0$:** $L_0 = 1$, $m_0 = 0$, $R_0^{(1)} = 0$, $E_0(0) = 2^n \ge 2$ (even), trivially satisfying (1) and (2) with $p_0 = 0$.
- **Inductive step (Grow, $c_i(0) \ge 1$):**
  - Since $c_i(t) \ge c_i(0) \ge 1$ for all $t$, $E_{i+1}(0) = c_i(0) - 1 \ge 0$ and $E_{i+1}(t) = c_i(t-1) + c_i(t) - 2 \ge 0$.
  - Let $C := c_i(p_i) = \dots = c_i(m_i)$. For all $t \ge p_i + 1$ (note $m_{i+1} \le m_i + 1$, and by reflection $c_i(m_i + 1)$ if needed is $C$), $E_{i+1}(t) = 2C - 2$, so $c_{i+1}(t) = C - 1$ is constant.
  - For $1 \le t \le p_i$ (when $p_i \ge 1$): for $t \ge 2$, $E_{i+1}(t) - E_{i+1}(t-1) = c_i(t) - c_i(t-2) \ge 2$, so $\lceil E_{i+1}(t)/2 \rceil > \lceil E_{i+1}(t-1)/2 \rceil$.
  - For $t = 0$ vs $t = 1$: if $p_i = 0$, then $c_i \equiv C$, so $E_{i+1}(0) = C - 1$, $E_{i+1}(1) = 2C - 2$, giving $c_{i+1}(0) = \lceil(C-1)/2\rceil \le C - 1 = c_{i+1}(1)$ (with flat transition at $p_{i+1} \in \{0, 1\}$). If $p_i \ge 1$, then $c_i(1) \ge c_i(0) + 1$, so $E_{i+1}(1) \ge 2c_i(0) - 1 \implies c_{i+1}(1) \ge c_i(0) > \lceil(c_i(0)-1)/2\rceil = c_{i+1}(0)$ because $c_i(0) \ge 1$.
  - Thus $c_{i+1}$ is strictly increasing up to $p_{i+1} \in \{0, 1, p_i, p_i+1\}$ and constant thereafter!
- **Inductive step (Shrink, $c_i(0) = 0$):**
  - $E_{i+1}(t) = c_i(t) + c_i(t+1) \ge 0$.
  - For $t \ge p_i$, $E_{i+1}(t) = 2C \implies c_{i+1}(t) = C$ (constant).
  - For $0 \le t \le p_i - 2$, $E_{i+1}(t+1) - E_{i+1}(t) = c_i(t+2) - c_i(t) \ge 2 \implies c_{i+1}(t+1) > c_{i+1}(t)$.
  - At $t = p_i - 1$ (if $p_i \ge 1$): $E_{i+1}(p_i - 1) = c_i(p_i - 1) + C \le 2C - 1 < 2C = E_{i+1}(p_i)$, so $c_{i+1}(p_i - 1) \le C = c_{i+1}(p_i)$ (equality iff $c_i(p_i - 1) = C - 1$, shifting $p_{i+1}$ to $p_i - 1$; otherwise $p_{i+1} = p_i$).
  - Thus (1) and (2) hold for $i+1$. $\square$

---

## 4. Proof of Conjecture 7.3

Let $i^*$ be the **last** row index of $F_n$ achieving the maximum row length $L_{\max}$.
1. If $L_{\max} = 1$ (impossible for $n \ge 1$ since $v_0(0) = 2^n \ge 2$), the theorem is vacuous; for $n \ge 1$, $L_{\max} \ge 2$ and row $i^*$ cannot grow (otherwise $L_{i^*+1} = L_{\max} + 1 > L_{\max}$). Hence $v_{i^*}(0) = 1$, i.e., $E_{i^*}(0) = 0$, so $c_{i^*}(0) = 0$.
2. If $L_{\max} = 2$, $E_{i^*} \equiv 0$ immediately gives $v_{i^*} = (1, 1)$ (height $1 = L_{\max} - 1$).
3. If $L_{\max} \ge 3$, row $i^* + 1$ has length $L_{\max} - 1 \ge 2$ and **cannot** grow back to $L_{\max}$ (because $i^*$ was the **last** row of length $L_{\max}$). Therefore row $i^* + 1$ must shrink (or terminate if $L_{\max} = 3$, where $L_{i^*+1} = 2$ and $v_{i^*+1}(0) = 1 \implies E_{i^*+1}(0) = 0$), so $E_{i^*+1}(0) = 0$.
4. By Lemma 1 (Shrink step from $i^*$ to $i^*+1$), $0 = E_{i^*+1}(0) = c_{i^*}(0) + c_{i^*}(1) = 0 + c_{i^*}(1) \implies c_{i^*}(1) = 0$.
5. Since $c_{i^*}(0) = c_{i^*}(1) = 0$, the Strict-Then-Constant Invariant (Lemma 2) forces $p_{i^*} = 0$, whence $c_{i^*}(t) = 0$ for all $0 \le t \le m_{i^*}$. Since $E_{i^*}(t) \ge 0$ and $\lceil E_{i^*}(t)/2 \rceil = 0$, we obtain $E_{i^*}(t) = 0$ identically.
6. Thus $v_{i^*} = R^{(L_{\max})}$ (the canonical row of $R(L_{\max} - 1)$), and iterating the Shrink rule with $c \equiv 0$ yields $v_{i^* + k} = R^{(L_{\max} - k)}$ for $k = 0, \dots, L_{\max} - 2$ (ending at $v_{i^* + L_{\max} - 2} = (1, 1)$), which has exact height $L_{\max} - 1$. $\blacksquare$
