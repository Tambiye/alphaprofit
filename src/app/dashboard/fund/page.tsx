"use client";

import { useMemo, useState } from "react";
import styles from "./Fund.module.css";
import {
  Info,
  Wallet,
  ShieldCheck,
  CreditCard,
  ChevronRight,
  Copy,
  CheckCircle2,
} from "lucide-react";

type CoinKey = "eth" | "usdt" | "ltc" | "bnb" | "doge" | "btc";

type Coin = {
  key: CoinKey;
  label: string;
  symbol: string;
  networkHint?: string;
  address: string;
};

export default function FundAccountPage() {
  const coins: Coin[] = useMemo(
    () => [
      {
        key: "eth",
        label: "Ethereum",
        symbol: "ETH",
        networkHint: "ERC-20",
        address: "0x2b1a...A8d1",
      },
      {
        key: "usdt",
        label: "Tether",
        symbol: "USDT",
        networkHint: "TRC-20",
        address: "TQ9w...kF2p",
      },
      {
        key: "ltc",
        label: "Litecoin",
        symbol: "LTC",
        address: "ltc1q...9m2z",
      },
      {
        key: "bnb",
        label: "BNB",
        symbol: "BNB",
        networkHint: "BEP-20",
        address: "0x7c3e...1b90",
      },
      {
        key: "doge",
        label: "Dogecoin",
        symbol: "DOGE",
        address: "D9aK...pQ3v",
      },
      {
        key: "btc",
        label: "Bitcoin",
        symbol: "BTC",
        address: "bc1q...2x9l",
      },
    ],
    []
  );

  const [amount, setAmount] = useState<string>("");
  const [selected, setSelected] = useState<CoinKey>("eth");
  const [copied, setCopied] = useState(false);

  const selectedCoin = coins.find((c) => c.key === selected)!;

  const parsedAmount = useMemo(() => {
    const cleaned = amount.replace(/[^\d.]/g, "");
    const n = Number(cleaned);
    return Number.isFinite(n) ? n : 0;
  }, [amount]);

  const fee = useMemo(() => {
    // subtle "platform fee" feel; you can change later
    const f = parsedAmount > 0 ? Math.max(2.5, parsedAmount * 0.012) : 0;
    return Math.round(f * 100) / 100;
  }, [parsedAmount]);

  const total = useMemo(() => {
    const t = parsedAmount + fee;
    return Math.round(t * 100) / 100;
  }, [parsedAmount, fee]);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(selectedCoin.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      // ignore
    }
  }

  const canProceed = parsedAmount > 0 && String(amount).trim().length > 0;

  return (
    <div className={styles.page}>
      {/* Top actions row (matches your screenshot vibe) */}
      <div className={styles.topRow}>
        {/* <button className={`${styles.actionBtn} ${styles.actionGreen}`} type="button">
          Fund your account
        </button>
        <button className={`${styles.actionBtn} ${styles.actionRed}`} type="button">
          Withdraw funds
        </button> */}

        <div className={styles.topRight}>
          <div className={styles.langPill}>
            <span className={styles.langDot} />
            English
          </div>
          <button className={styles.iconBtn} type="button" aria-label="Info">
            <Info size={18} />
          </button>
        </div>
      </div>

      <header className={styles.header}>
        <h1 className={styles.title}>Fund My Account</h1>
        <p className={styles.subtitle}>
          Choose a crypto method, enter an amount, and proceed to generate payment details.
        </p>
      </header>

      <div className={styles.grid}>
        {/* LEFT: form */}
        <section className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.cardHeaderLeft}>
              <span className={styles.headerIcon}>
                <Wallet size={18} />
              </span>
              <div>
                <div className={styles.cardTitle}>Amount</div>
                <div className={styles.cardHint}>Enter amount in dollars ($)</div>
              </div>
            </div>

            <div className={styles.securePill}>
              <ShieldCheck size={16} />
              Secure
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

          <div className={styles.divider} />

          <div className={styles.sectionTitle}>Choose a payment method</div>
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
                    {active ? <span className={styles.activeDot} /> : <span className={styles.inactiveDot} />}
                  </div>
                  <div className={styles.methodName}>
                    {c.label} <span className={styles.methodMeta}>({c.symbol})</span>
                  </div>
                  {c.networkHint ? <div className={styles.methodNet}>{c.networkHint}</div> : <div className={styles.methodNet}>&nbsp;</div>}
                </button>
              );
            })}
          </div>

          <div className={styles.payRow}>
            <button
              type="button"
              className={`${styles.primary} ${!canProceed ? styles.disabled : ""}`}
              disabled={!canProceed}
            >
              <span className={styles.primaryIcon}>
                <CreditCard size={18} />
              </span>
              Proceed to pay
              <ChevronRight size={18} className={styles.primaryArrow} />
            </button>

            <div className={styles.tinyNote}>
              By proceeding, you agree to the platform’s funding terms.
            </div>
          </div>
        </section>

        {/* RIGHT: details / summary */}
        <aside className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.cardHeaderLeft}>
              <span className={styles.headerIcon}>
                <Info size={18} />
              </span>
              <div>
                <div className={styles.cardTitle}>Payment details</div>
                <div className={styles.cardHint}>Use the address below to complete your transfer</div>
              </div>
            </div>
          </div>

          <div className={styles.detailPanel}>
            <div className={styles.detailRow}>
              <span className={styles.k}>Selected</span>
              <span className={styles.v}>
                {selectedCoin.label} <span className={styles.muted}>({selectedCoin.symbol})</span>
              </span>
            </div>

            {selectedCoin.networkHint && (
              <div className={styles.detailRow}>
                <span className={styles.k}>Network</span>
                <span className={styles.v}>{selectedCoin.networkHint}</span>
              </div>
            )}

            <div className={styles.addrBox}>
              <div className={styles.addrTop}>
                <span className={styles.addrLabel}>Wallet address</span>
                <button type="button" className={styles.copyBtn} onClick={onCopy}>
                  {copied ? (
                    <>
                      <CheckCircle2 size={16} /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={16} /> Copy
                    </>
                  )}
                </button>
              </div>
              <div className={styles.addr}>{selectedCoin.address}</div>
              <div className={styles.addrHint}>
                Send only <b>{selectedCoin.symbol}</b> to this address. Wrong network may cause loss.
              </div>
            </div>

            <div className={styles.summary}>
              <div className={styles.summaryRow}>
                <span className={styles.k}>Amount</span>
                <span className={styles.v}>${parsedAmount.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
              </div>
              <div className={styles.summaryRow}>
                <span className={styles.k}>Fee</span>
                <span className={styles.v}>${fee.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
              </div>
              <div className={styles.summaryRowStrong}>
                <span className={styles.k}>Total</span>
                <span className={styles.v}>${total.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
              </div>
            </div>

            <div className={styles.notice}>
              <div className={styles.noticeDot} />
              <div>
                Funds reflect after confirmations. If you don’t see it after 30–60 minutes, contact support.
              </div>
            </div>
          </div>

          
        </aside>
      </div>
    </div>
  );
}
