import Image from "next/image";
import styles from "./Exchange.module.css";

export default function CryptoExchangePage() {
  return (
    <div className={styles.page}>
      <div className={styles.wrap}>
        <section className={styles.center}>
          <div className={styles.illustration}>
          <Image
  src="/images/help-robot.png"
  alt="Robot assistant"
  fill
  priority
  sizes="(max-width: 768px) 260px, 360px"
  style={{ objectFit: "contain" }}
/>

          </div>

          <p className={styles.message}>
            This section will be launching soon
          </p>
        </section>

        <div className={styles.footerLine} />

        <footer className={styles.footer}>
          All Rights Reserved © Alphaprofit 2023
        </footer>
      </div>
    </div>
  );
}
