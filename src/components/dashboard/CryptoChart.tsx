"use client";

import { useEffect, useRef, memo } from "react";
import styles from "./CryptoChart.module.css";

type Props = {
  symbol?: string;   // e.g. "BINANCE:BTCUSDT"
  interval?: string; // "1", "5", "15", "60", "240", "D"
};

function CryptoChart({ symbol = "BINANCE:BTCUSDT", interval = "60" }: Props) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!container.current) return;

    // Prevent duplicates on re-render / fast refresh
    container.current.innerHTML = "";

    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
    script.type = "text/javascript";
    script.async = true;

    script.innerHTML = JSON.stringify({
      autosize: true,
      symbol,
      interval,
      timezone: "Etc/UTC",
      theme: "dark",
      style: "1",
      locale: "en",
      hide_side_toolbar: true,
      allow_symbol_change: true,
      withdateranges: false,
      details: false,
      calendar: false,
      backgroundColor: "#0b0d12",
      gridColor: "rgba(255,255,255,0.06)",
      hide_top_toolbar: false,
      save_image: false,
    });

    container.current.appendChild(script);
  }, [symbol, interval]);

  return (
    <div className={styles.chartWrap}>
      <div ref={container} className={styles.tvContainer} />
    </div>
  );
}

export default memo(CryptoChart);
