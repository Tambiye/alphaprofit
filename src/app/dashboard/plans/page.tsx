import styles from "./Plans.module.css";

type PlanRow = {
  id: string;
  name: string;
  amount: number;
  timeInvested: string;
};

const rows: PlanRow[] = [
  { id: "1", name: "Basic Plan", amount: 750, timeInvested: "2 Years Ago" },
  { id: "2", name: "Basic Plan", amount: 500, timeInvested: "2 Years Ago" },
  { id: "3", name: "Business Plan", amount: 10000, timeInvested: "2 Years Ago" },
];

function money(n: number) {
  return `$${n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function PlansPage() {
  return (
    <div className={styles.page}>
      <div className={styles.wrap}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>Invested Plans</h1>
            <p className={styles.subtitle}>Your active and historical plan investments.</p>
          </div>

          <div className={styles.headerRight}>
            <button className={styles.btnGhost} type="button">Export</button>
            <button className={styles.btnPrimary} type="button">Invest Now</button>
          </div>
        </header>

        <section className={styles.panel}>
          <div className={styles.panelGlow} aria-hidden="true" />

          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead className={styles.thead}>
                <tr className={styles.headRow}>
                  <th className={`${styles.thCell} ${styles.thLeft}`}>Name</th>
                  <th className={`${styles.thCell} ${styles.thCenter}`}>Amount</th>
                  <th className={`${styles.thCell} ${styles.thRight}`}>Time Invested</th>
                </tr>
              </thead>

              <tbody className={styles.tbody}>
                {rows.map((r) => (
                  <tr key={r.id} className={styles.row}>
                    <td className={`${styles.cell} ${styles.tdLeft}`}>
                      <span className={styles.planName}>{r.name}</span>
                    </td>

                    <td className={`${styles.cell} ${styles.tdCenter}`}>
                      <span className={styles.money}>{money(r.amount)}</span>
                    </td>

                    <td className={`${styles.cell} ${styles.tdRight}`}>
                      <span className={styles.time}>{r.timeInvested}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <footer className={styles.footer}>
            All Rights Reserved © Alphaprofit 2023
          </footer>
        </section>
      </div>
    </div>
  );
}
