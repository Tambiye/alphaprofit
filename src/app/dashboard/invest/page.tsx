"use client";

import styles from "./Invest.module.css";

type Plan = {
  id: string;
  name: string;
  roi: number;
  min: number;
  max: number;
  minReturn: number;
  maxReturn: number;
  bonus: number;
  duration: string;
};

const plans: Plan[] = [
  {
    id: "basic",
    name: "Basic Plan",
    roi: 15,
    min: 500,
    max: 2000,
    minReturn: 4975,
    maxReturn: 19896,
    bonus: 5,
    duration: "14 days",
  },
  {
    id: "business",
    name: "Business Plan",
    roi: 20,
    min: 5000,
    max: 20000,
    minReturn: 24989,
    maxReturn: 64997,
    bonus: 10,
    duration: "25 days",
  },
  {
    id: "executive",
    name: "Executive Plan",
    roi: 25,
    min: 50000,
    max: 200000,
    minReturn: 249988,
    maxReturn: 499976,
    bonus: 15,
    duration: "30 days",
  },
  {
    id: "alpha",
    name: "Alpha Plan",
    roi: 30,
    min: 500000,
    max: 1000000,
    minReturn: 5000000,
    maxReturn: 25000000,
    bonus: 20,
    duration: "60 days",
  },
];

const money = (n: number) => `$${n.toLocaleString()}`;

export default function InvestPage() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>Invest Now</h1>
          <p className={styles.subtitle}>
            Choose a plan that fits your capital and expected returns.
          </p>
        </header>

        <section className={styles.grid}>
          {plans.map((p) => (
            <div key={p.id} className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={styles.plan}>{p.name}</span>
                <span className={styles.roi}>{p.roi}% ROI</span>
              </div>

              <div className={styles.bigRate}>{p.roi}%</div>

              <div className={styles.details}>
                <div><span>Minimum Deposit</span><b>{money(p.min)}</b></div>
                <div><span>Maximum Deposit</span><b>{money(p.max)}</b></div>
                <div><span>Minimum Returns</span><b>{money(p.minReturn)}</b></div>
                <div><span>Maximum Returns</span><b>{money(p.maxReturn)}</b></div>
                <div><span>Gift Bonus</span><b>{money(p.bonus)}</b></div>
                <div><span>Duration</span><b>{p.duration}</b></div>
              </div>

              <button className={styles.join}>Join Plan</button>
            </div>
          ))}
        </section>

        <footer className={styles.footer}>
          All Rights Reserved © Alphaprofit 2023
        </footer>
      </div>
    </div>
  );
}
