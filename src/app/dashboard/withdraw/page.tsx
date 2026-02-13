"use client";

import { useMemo, useState } from "react";
import styles from "./Withdraw.module.css";
import {
  BadgeCheck,
  ChevronRight,
  Copy,
  CheckCircle2,
  ShieldAlert,
  Wallet,
  Landmark,
} from "lucide-react";

type CoinKey = "eth" | "usdt" | "ltc" | "bnb" | "doge" | "btc";

type Coin = {
  key: CoinKey;
  label: string;
  symbol: string;
  networkHint?: string;
  minWithdraw: number;
};

export default function WithdrawPage() {
  const coins: Coin[] = useMemo(
    () => [
      { key: "eth", label: "Ethereum", symbol: "ETH", networkHint: "ERC-20", minWithdraw: 50 },
      { key: "usdt", label: "Tether", symbol: "USDT", networkHint: "TRC-20", minWithdraw: 20 },
      { key: "ltc", label: "Litecoin", symbol: "LTC", minWithdraw: 30 },
      { key: "bnb", label: "BNB", symbol: "BNB", networkHint: "BEP-20", minWithdraw: 40 },
      { key: "doge", label: "Dogecoin", symbol: "DOGE", minWithdraw: 25 },
      { key: "btc", label: "Bitcoin", symbol: "BTC", minWithdraw: 80 },
    ],
    []
  );

  const [amount, setAmount] = useState<string>("");
  const [selected, setSelected] = useState<CoinKey>("usdt");
  const [address, setAddress] = useState<string>("");
  const [note, setNote] = useState<string>("");
  const [copied, setCopied] = useState(false);

  const selectedCoin = coins.find((c) => c.key === selected)!;

  const parsedAmount = useMemo(() => {
    const cleaned = amount.replace(/[^\d.]/g, "");
    const n = Number(cleaned);
    return Number.isFinite(n) ? n : 0;
  }, [amount]);

  const isValidAddress = address.trim().length >= 18;
  const meetsMin = parsedAmount >= selectedCoin.minWithdraw;
  const canSubmit = parsedAmount > 0 && isValidAddress && meetsMin;

  const estProcessing = useMemo(() => {
    if (selected === "btc") return "30–90 mins";
    if (selected === "eth") return "10–30 mins";
    return "5–25 mins";
  }, [selected]);

  async function copyExample() {
    try {
      const example = selectedCoin.key === "btc" ? "bc1q...2x9l" : "0x2b1a...A8d1";
      await navigator.clipboard.writeText(example);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {}
  }

  function submit() {
    alert("Withdrawal request submitted (UI demo). Connect to your backend next.");
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Withdrawal</h1>
        <div className={styles.rule} />
      </header>

      <div className={styles.grid}>
        <section className={styles.card}>
          <div className={styles.sectionHead}>
            <div className={styles.sectionLeft}>
              <span className={styles.iconBubble}>
                <Wallet size={18} />
              </span>
              <div>
                <div className={styles.sectionTitle}>Withdraw funds</div>
                <div className={styles.sectionHint}>
                  Enter amount, select method, and paste your destination wallet address.
                </div>
              </div>
            </div>

            <div className={styles.securePill}>
              <BadgeCheck size={16} />
              Verified flow
            </div>
          </div>

          <label className={styles.label} htmlFor="amount">
            Amount in dollars ($)
          </label>

          <div className={styles.amountRow}>
            <div className={styles.amountPrefix}>$</div>
            <input
              id="amount"
              className={styles.input}
              inputMode="decimal"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          <div className={styles.helperRow}>
            <span className={styles.helperText}>
              Minimum for {selectedCoin.symbol}: <b>${selectedCoin.minWithdraw.toLocaleString()}</b>
            </span>

            {!meetsMin && parsedAmount > 0 && (
              <span className={styles.helperWarn}>Amount is below minimum</span>
            )}
          </div>

          <div className={styles.divider} />

          <div className={styles.bigTitle}>Choose a payment method</div>
          <div className={styles.methods}>
            {coins.map((c) => {
              const active = c.key === selected;
              return (
                <button
                  key={c.key}
                  type="button"
                  className={`${styles.method} ${active ? styles.methodActive : ""}`}
                  onClick={() => setSelected(c.key)}
                >
                  <div className={styles.methodTop}>
                    <span className={styles.methodSymbol}>{c.symbol}</span>
                    <span className={active ? styles.activeDot : styles.inactiveDot} />
                  </div>

                  <div className={styles.methodName}>
                    {c.label} <span className={styles.methodMeta}>({c.symbol})</span>
                  </div>

                  {c.networkHint ? (
                    <div className={styles.methodNet}>{c.networkHint}</div>
                  ) : (
                    <div className={styles.methodNet}>&nbsp;</div>
                  )}
                </button>
              );
            })}
          </div>

          <div className={styles.divider} />

          <label className={styles.label} htmlFor="addr">
            Wallet Address
          </label>

          <textarea
            id="addr"
            className={`${styles.textarea} ${
              !isValidAddress && address.length > 0 ? styles.invalid : ""
            }`}
            placeholder={`Paste your ${selectedCoin.symbol} wallet address here...`}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />

          <div className={styles.helperRow}>
            <span className={styles.helperText}>Make sure the address matches the selected network.</span>
            <button type="button" className={styles.copyExample} onClick={copyExample}>
              {copied ? (
                <>
                  <CheckCircle2 size={16} /> Copied
                </>
              ) : (
                <>
                  <Copy size={16} /> Copy example
                </>
              )}
            </button>
          </div>

          <label className={styles.label} htmlFor="note">
            Note (optional)
          </label>
          <input
            id="note"
            className={styles.input}
            placeholder="e.g. Weekend withdrawal"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />

          <button
            type="button"
            className={`${styles.primary} ${!canSubmit ? styles.disabled : ""}`}
            disabled={!canSubmit}
            onClick={submit}
          >
            Send Request
            <ChevronRight size={18} className={styles.primaryArrow} />
          </button>

          <div className={styles.footerLine} />
          <div className={styles.footerText}>All Rights Reserved © Alphaprofit 2023</div>
        </section>

        <aside className={`${styles.card} ${styles.stickyCard}`}>
          <div className={styles.sectionHead}>
            <div className={styles.sectionLeft}>
              <span className={styles.iconBubble}>
                <Landmark size={18} />
              </span>
              <div>
                <div className={styles.sectionTitle}>Request summary</div>
                <div className={styles.sectionHint}>Review before submitting</div>
              </div>
            </div>
          </div>

          <div className={styles.summaryBox}>
            <div className={styles.summaryRow}>
              <span className={styles.k}>Method</span>
              <span className={styles.v}>
                {selectedCoin.label} <span className={styles.muted}>({selectedCoin.symbol})</span>
              </span>
            </div>

            {selectedCoin.networkHint && (
              <div className={styles.summaryRow}>
                <span className={styles.k}>Network</span>
                <span className={styles.v}>{selectedCoin.networkHint}</span>
              </div>
            )}

            <div className={styles.summaryRow}>
              <span className={styles.k}>Amount</span>
              <span className={styles.v}>
                ${parsedAmount.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </span>
            </div>

            <div className={styles.summaryRowStrong}>
              <span className={styles.k}>Est. processing</span>
              <span className={styles.v}>{estProcessing}</span>
            </div>

            <div className={styles.addrMini}>
              <div className={styles.addrMiniLabel}>Destination address</div>
              <div className={styles.addrMiniValue}>{address.trim() ? address.trim() : "—"}</div>
            </div>
          </div>

          <div className={styles.notice}>
            <div className={styles.noticeDot} />
            <div className={styles.noticeText}>
              <b>Important:</b> withdrawals may be delayed for security checks. Ensure your wallet address
              is correct and matches the selected network.
            </div>
          </div>

          <div className={styles.warn}>
            <ShieldAlert size={18} />
            <div>Double-check address format. Wrong network or address may cause permanent loss.</div>
          </div>
        </aside>
      </div>
    </div>
  );
}
