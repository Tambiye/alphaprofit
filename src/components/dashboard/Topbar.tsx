"use client";

import { useRouter } from "next/navigation";
import styles from "./Topbar.module.css";
import { BadgeCheck, CircleUser, Globe, PlusCircle, Wallet } from "lucide-react";

type TopbarProps = {
  displayName?: string;
  verified?: boolean;
  onFund?: () => void;
  onWithdraw?: () => void;
  onProfile?: () => void;
};

export default function Topbar({
  displayName,
  verified = false,
  onFund,
  onWithdraw,
  onProfile,
}: TopbarProps) {
  const router = useRouter();

  return (
    <header className={`${styles.topbar} topbar`}>
      <div className={styles.sparkLine} />

      <div className={`xui-container xui-py-1 ${styles.inner}`}>
        <div className="xui-d-flex xui-flex-ai-center xui-flex-jc-space-between xui-grid-gap-1-half">
          {/* LEFT */}
          <div className={`${styles.left} xui-min-w-0`}>
            {displayName && (
              <h1
                className={`${styles.greeting} xui-font-sz-[22px] xui-lg-font-sz-[24px] xui-m-0 xui-d-flex xui-flex-ai-center xui-grid-gap-half`}
              >
                {displayName}
                {verified && (
                  <BadgeCheck size={18} fill="#3B82F6" stroke="white" />
                )}
              </h1>
            )}
          </div>

          {/* RIGHT */}
          <div className={styles.actions}>
            {/* FUND */}
            <button
              type="button"
              className={`${styles.btn} ${styles.primary}`}
              onClick={onFund ?? (() => router.push("/dashboard/fund"))}
            >
              <PlusCircle size={18} />
              <span className={styles.btnText}>Fund your account</span>
            </button>

            {/* WITHDRAW */}
            <button
              type="button"
              className={`${styles.btn} ${styles.danger}`}
              onClick={onWithdraw ?? (() => router.push("/dashboard/withdraw"))}
            >
              <Wallet size={18} />
              <span className={styles.btnText}>Withdraw funds</span>
            </button>

            {/* LANGUAGE */}
            <div className={`xui-d-flex xui-flex-ai-center xui-grid-gap-half ${styles.pill}`}>
              <Globe size={18} />
              <select
                className={`${styles.select} xui-bg-transparent xui-text-inherit xui-bdr-none`}
                aria-label="Language"
                title="Language"
              >
                <option value="English">English</option>
                <option value="French">French</option>
                <option value="Italian">Italian</option>
              </select>
            </div>

            {/* PROFILE */}
            <button
              type="button"
              className={`${styles.pill} ${styles.profileBtn}`}
              onClick={onProfile ?? (() => router.push("/dashboard/profile"))}
              aria-label="Profile"
              title="Profile"
            >
              <CircleUser size={30} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
