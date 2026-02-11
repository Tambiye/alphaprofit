"use client";

import { useState } from "react";
import styles from "./Referrals.module.css";

export default function ReferralsPage() {
  const [copied, setCopied] = useState(false);

  const referralLink = "https://app.alphaprofit.co/register?code=od39lci";

  const copyLink = async () => {
    await navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Header */}
        <header className={styles.header}>
          <h1 className={styles.title}>Referrals</h1>
          <span className={styles.balance}>$0.00</span>
        </header>

        <div className={styles.divider} />

        {/* Referral Box */}
        <section className={styles.box}>
          <p className={styles.description}>
            Copy this link to earn referral bonus. Share your link to families
            and friends to get <b>$10</b> for each referrals.
          </p>

          <div className={styles.linkRow}>
          <label htmlFor="referral-link" className={styles.srOnly}>
  Referral link
</label>

<input
  id="referral-link"
  type="text"
  className={styles.link}
  value={referralLink}
  readOnly
/>


            <button
              className={styles.copyBtn}
              onClick={copyLink}
              aria-label="Copy referral link"
            >
              {copied ? "✓" : "⧉"}
            </button>
          </div>
        </section>

        <div className={styles.divider} />

        {/* Footer */}
        <footer className={styles.footer}>
          All Rights Reserved © Alphaprofit 2023
        </footer>
      </div>
    </div>
  );
}
