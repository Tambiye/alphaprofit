"use client";

import CryptoChart from "./CryptoChart";
import styles from "./ChartShell.module.css";

export default function ChartShell() {
  return (
    <section className={styles.shell}>
      <div className={styles.topBar}>
        <div className={styles.leftTop}>
          <div className={styles.search}>
            <span className={styles.searchIcon}>⌕</span>
            <span className={styles.symbol}>BTCUSD</span>
          </div>

          <div className={styles.timeframes}>
            {["1m", "5m", "30m", "1h", "1d"].map((t) => (
              <button key={t} className={t === "5m" ? styles.tfActive : styles.tfBtn}>
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.rightTop}>
          <button className={styles.topBtn}>Indicators</button>
          <button className={styles.iconBtn}>⚙</button>
        </div>
      </div>

      <div className={styles.body}>
        <aside className={styles.leftRail}>
          {["＋", "／", "⌁", "⤧", "T", "☺", "📏", "🔍", "🏠"].map((i, idx) => (
            <button key={idx} className={styles.railBtn} title="Tool">
              {i}
            </button>
          ))}
        </aside>

        <div className={styles.chartWrap}>
          <CryptoChart />
        </div>
      </div>
    </section>
  );
}
