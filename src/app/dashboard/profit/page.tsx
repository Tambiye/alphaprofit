import styles from "./Profit.module.css";

type ProfitRow = {
  id: string;
  planName: string;
  amount: number;
  createdAt: string;
};

const rows: ProfitRow[] = [
  { id: "1", planName: "Starter Plan", amount: 12500, createdAt: "2026-02-09 10:14" },
  { id: "2", planName: "Pro Plan", amount: 68000, createdAt: "2026-02-03 18:52" },
  { id: "3", planName: "VIP Plan", amount: 150000, createdAt: "2026-01-28 09:06" },
];

function formatMoney(n: number) {
  return `$${n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function ProfitPage() {
  return (
    <div className={styles.page}>
      <div className={styles.wrap}>
        <h1 className={styles.title}>Profit Records</h1>

        <div className={styles.panel}>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th className={`${styles.thCell} ${styles.thLeft}`}>Plan Name</th>
                  <th className={`${styles.thCell} ${styles.thRight}`}>Amount</th>
                  <th className={`${styles.thCell} ${styles.thRight}`}>Time Created</th>
                </tr>
              </thead>

              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} className={styles.row}>
                    <td className={`${styles.cell} ${styles.tdLeft}`}>
                      {r.planName}
                    </td>
                    <td className={`${styles.cell} ${styles.tdRight}`}>
                      {formatMoney(r.amount)}
                    </td>
                    <td className={`${styles.cell} ${styles.tdRight}`}>
                      {r.createdAt}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className={styles.footer}>
            All Rights Reserved © Alphaprofit 2023
          </div>
        </div>
      </div>
    </div>
  );
}
