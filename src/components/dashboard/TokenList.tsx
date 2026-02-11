"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./TokenList.module.css";

const TOKENS = [
  { id: "btc", name: "Bitcoin", symbol: "BTC", image: "/images/tokens/btc.png" },
  { id: "eth", name: "Ethereum", symbol: "ETH", image: "/images/tokens/eth.png" },
  { id: "usdt", name: "Tether", symbol: "USDT", image: "/images/tokens/usdt.png" },
  { id: "ltc", name: "Litecoin", symbol: "LTC", image: "/images/tokens/ltc.png" },
  { id: "bnb", name: "BNB", symbol: "BNB", image: "/images/tokens/bnb.png" },
  { id: "doge", name: "Dogecoin", symbol: "DOGE", image: "/images/tokens/doge.png" },
];

export default function TokenList() {
  const [active, setActive] = useState("btc");

  return (
    <div className={styles.wrapper}>
      
      <div className={styles.header}>
        <h1 className={styles.title}>Trading History</h1>
        <p className={styles.subtitle}>
          View your token transactions and investment activity
        </p>
      </div>

      {/* ===== Table Panel ===== */}
      <div className={styles.panel}>
        <div className={styles.table}>

          {/* ✅ FIRST LINE (Table Header Row) */}
          <div className={styles.tableHeader}>
            <div>Tokens</div>
            <div>Transaction History</div>
          </div>

          {/* ✅ Table Body */}
          <div className={styles.tableBody}>

            {/* LEFT COLUMN */}
            <div className={styles.tokens}>
              {TOKENS.map(({ id, name, symbol, image }) => {
                const isActive = active === id;

                return (
                  <button
                    key={id}
                    onClick={() => setActive(id)}
                    className={`${styles.item} ${isActive ? styles.active : ""}`}
                    type="button"
                  >
                    <span className={styles.iconWrap}>
                      <Image
                        src={image}
                        alt={name}
                        width={45}
                        height={45}
                        priority={id === "btc"}
                      />
                    </span>

                    <span className={styles.name}>{name}</span>
                    <span className={styles.symbol}>{symbol}</span>
                  </button>
                );
              })}
            </div>

            {/* RIGHT COLUMN */}
            <div className={styles.transactions}>
              <div className={styles.emptyState}>
                Select a token to view transaction history.
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
