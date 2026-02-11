import Image from "next/image";
import styles from "./Support.module.css";

export default function SupportPage() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Center Content */}
        <section className={styles.center}>
          <div className={styles.imageWrap}>
            <Image
              src="/images/help-robot.png"
              alt="Customer support robot"
              fill
              priority
              sizes="(max-width: 768px) 240px, 320px"
              style={{ objectFit: "contain" }}
            />
          </div>

          <p className={styles.text}>
            We’re always here to support you. Have any questions?
            <br />
            Send us a message at{" "}
            <a
              href="mailto:support@alphaprofit.co"
              className={styles.email}
            >
              support@alphaprofit.co
            </a>{" "}
            and we’ll be happy to help.
          </p>
        </section>

        {/* Divider */}
        <div className={styles.divider} />

        {/* Footer */}
        <footer className={styles.footer}>
          All Rights Reserved © Alphaprofit 2023
        </footer>
      </div>
    </div>
  );
}
