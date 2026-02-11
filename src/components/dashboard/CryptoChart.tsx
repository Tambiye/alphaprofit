"use client";

import { useEffect, useRef } from "react";
import {
  createChart,
  ColorType,
  CandlestickSeries,
  type CandlestickData,
  type UTCTimestamp,
} from "lightweight-charts";
import styles from "./CryptoChart.module.css";

export default function CryptoChart() {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = chartRef.current;
    if (!el) return;

    const chart = createChart(el, {
      width: el.clientWidth,
      height: 360,
      layout: {
        background: { type: ColorType.Solid, color: "#0b0d12" },
        textColor: "#d1d5db",
      },
      grid: {
        vertLines: { color: "rgba(255,255,255,0.05)" },
        horzLines: { color: "rgba(255,255,255,0.05)" },
      },
      timeScale: { timeVisible: true, secondsVisible: false },
      rightPriceScale: { borderColor: "rgba(255,255,255,0.08)" },
    });

    const candleSeries = chart.addSeries(CandlestickSeries, {
      upColor: "#10b981",
      downColor: "#ef4444",
      wickUpColor: "#10b981",
      wickDownColor: "#ef4444",
      borderVisible: false,
    });

    let alive = true;
    let timer: number | null = null;

    const load = async () => {
      const res = await fetch("/api/crypto/kraken", { cache: "no-store" });
      const text = await res.text();

      if (!res.ok) throw new Error(text || "API error");

      const json = JSON.parse(text);

      // Kraken response format:
      // { result: { XBTUSD: [[time, open, high, low, close, vwap, volume, count], ...], last: ... }, error: [] }
      const result = json?.result;
      const pairKey = result ? Object.keys(result).find((k) => k !== "last") : null;
      const ohlc = pairKey ? result[pairKey] : null;

      if (!ohlc || !Array.isArray(ohlc)) {
        throw new Error("Invalid Kraken OHLC response");
      }

      const candles: CandlestickData[] = ohlc.map((r: any[]) => ({
        time: Number(r[0]) as UTCTimestamp, // already seconds
        open: Number(r[1]),
        high: Number(r[2]),
        low: Number(r[3]),
        close: Number(r[4]),
      }));

      candleSeries.setData(candles);
      chart.timeScale().fitContent();
    };

    load().catch((e) => console.error("Chart load error:", e));

    // Optional: refresh candles every 30s (safe)
    timer = window.setInterval(() => {
      if (!alive) return;
      load().catch(() => {});
    }, 30_000);

    const onResize = () => {
      if (!chartRef.current) return;
      chart.applyOptions({ width: chartRef.current.clientWidth });
    };
    window.addEventListener("resize", onResize);

    return () => {
      alive = false;
      if (timer) window.clearInterval(timer);
      window.removeEventListener("resize", onResize);
      chart.remove();
    };
  }, []);

  return <div ref={chartRef} className={styles.chart} />;
}
