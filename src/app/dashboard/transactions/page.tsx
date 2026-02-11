"use client";

import { useMemo, useState } from "react";
import styles from "./Transactions.module.css";

type TxStatus = "pending" | "completed" | "failed";
type TxType = "deposit" | "withdrawal";

type TxRow = {
  id: string;
  type: TxType;
  amount: number;
  charge: number;
  method: string;
  status: TxStatus;
  timeCreated: string;
};

const rowsSeed: TxRow[] = [
  { id: "tx1", type: "deposit", amount: 500, charge: 0, method: "Tether (USDT)", status: "pending", timeCreated: "2 years ago" },
  { id: "tx2", type: "deposit", amount: 4000, charge: 0, method: "Tether (USDT)", status: "pending", timeCreated: "2 years ago" },
  { id: "tx3", type: "deposit", amount: 50000, charge: 0, method: "Ethereum (ETH)", status: "pending", timeCreated: "2 years ago" },
  { id: "tx4", type: "withdrawal", amount: 100, charge: 0, method: "Bitcoin (BTC)", status: "completed", timeCreated: "2 years ago" },
];

function money(n: number) {
  return `$${n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function statusLabel(s: TxStatus) {
  if (s === "pending") return "Pending";
  if (s === "completed") return "Completed";
  return "Failed";
}

type Filter = "all" | "deposit" | "withdrawal";

export default function TransactionsPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();

    return rowsSeed.filter((r) => {
      const matchesFilter = filter === "all" ? true : r.type === filter;
      const matchesQuery =
        !q ||
        r.method.toLowerCase().includes(q) ||
        r.status.toLowerCase().includes(q) ||
        (r.type === "deposit" ? "deposit" : "withdrawal").includes(q);

      return matchesFilter && matchesQuery;
    });
  }, [query, filter]);

  return (
    <div className={styles.page}>
      <div className={styles.wrap}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>Transactions</h1>
            <p className={styles.subtitle}>View your deposits, withdrawals, charges, and status.</p>
          </div>

          <div className={styles.headerRight}>
            <button className={styles.btnGhost} type="button">Export</button>
            <button className={styles.btnPrimary} type="button">New Transaction</button>
          </div>
        </header>

        <section className={styles.panel}>
          <div className={styles.panelGlow} aria-hidden="true" />

          <div className={styles.panelTop}>
            <div className={styles.searchWrap}>
              <input
                className={styles.search}
                placeholder="Search payment method, status…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <span className={styles.searchHint}>⌘K</span>
            </div>

            <div className={styles.filters}>
              <button
                className={styles.filterBtn}
                type="button"
                onClick={() => setFilter("all")}
                aria-pressed={filter === "all"}
              >
                All
              </button>
              <button
                className={styles.filterBtn}
                type="button"
                onClick={() => setFilter("deposit")}
                aria-pressed={filter === "deposit"}
              >
                Deposits
              </button>
              <button
                className={styles.filterBtn}
                type="button"
                onClick={() => setFilter("withdrawal")}
                aria-pressed={filter === "withdrawal"}
              >
                Withdrawals
              </button>
            </div>
          </div>

          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead className={styles.thead}>
                <tr className={styles.headRow}>
                  <th className={`${styles.thCell} ${styles.thIcon}`}></th>
                  <th className={`${styles.thCell} ${styles.thLeft}`}>Type</th>
                  <th className={`${styles.thCell} ${styles.thLeft}`}>Amount</th>
                  <th className={`${styles.thCell} ${styles.thLeft}`}>Charge</th>
                  <th className={`${styles.thCell} ${styles.thLeft}`}>Payment Method</th>
                  <th className={`${styles.thCell} ${styles.thLeft}`}>Status</th>
                  <th className={`${styles.thCell} ${styles.thLeft}`}>Time Created</th>
                  <th className={`${styles.thCell} ${styles.thRight}`}></th>
                </tr>
              </thead>

              <tbody className={styles.tbody}>
                {rows.length === 0 ? (
                  <tr className={styles.row}>
                    <td className={styles.cell} colSpan={8}>
                      <div style={{ padding: 24, color: "rgba(255,255,255,0.6)" }}>
                        No transactions match your search.
                      </div>
                    </td>
                  </tr>
                ) : (
                  rows.map((r) => (
                    <tr className={styles.row} key={r.id}>
                      <td className={`${styles.cell} ${styles.tdIcon}`}>
                        <span
                          className={`${styles.typeIcon} ${
                            r.type === "deposit" ? styles.depositIcon : styles.withdrawIcon
                          }`}
                          aria-hidden="true"
                        >
                          {r.type === "deposit" ? "↑" : "↓"}
                        </span>
                      </td>

                      <td className={`${styles.cell} ${styles.tdLeft}`}>
                        <span className={styles.typeText}>{r.type === "deposit" ? "Deposit" : "Withdrawal"}</span>
                      </td>

                      <td className={`${styles.cell} ${styles.tdLeft}`}>
                        <span className={styles.amount}>{r.amount.toLocaleString()}</span>
                      </td>

                      <td className={`${styles.cell} ${styles.tdLeft}`}>
                        <span className={styles.charge}>{money(r.charge)}</span>
                      </td>

                      <td className={`${styles.cell} ${styles.tdLeft}`}>
                        <span className={styles.method}>{r.method}</span>
                      </td>

                      <td className={`${styles.cell} ${styles.tdLeft}`}>
                        <span
                          className={`${styles.badge} ${
                            r.status === "pending"
                              ? styles.badgePending
                              : r.status === "completed"
                              ? styles.badgeCompleted
                              : styles.badgeFailed
                          }`}
                        >
                          {statusLabel(r.status)}
                        </span>
                      </td>

                      <td className={`${styles.cell} ${styles.tdLeft}`}>
                        <span className={styles.time}>{r.timeCreated}</span>
                      </td>

                      <td className={`${styles.cell} ${styles.tdRight}`}>
                        <button className={styles.seeMore} type="button">See more</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <footer className={styles.footer}>All Rights Reserved © Alphaprofit 2023</footer>
        </section>
      </div>
    </div>
  );
}
