"use client";

import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <>
      <div className={styles.divider} />
      <footer className={styles.footer}>
        All Rights Reserved © Alphaprofit {new Date().getFullYear()}
      </footer>
    </>
  );
}
