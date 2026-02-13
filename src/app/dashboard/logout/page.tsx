"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import styles from "./Logout.module.css";
import { LogOut, ArrowLeft } from "lucide-react";
import { signOut } from "next-auth/react";
import { useState } from "react";

export default function LogoutPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const onCancel = () => {
    router.back();
  };

  const onContinue = async () => {
    setLoading(true);
    await signOut({ callbackUrl: "/login" });
  };

  return (
    <div className={styles.page}>
      <div className={styles.overlay}>
        <div className={styles.modal} role="dialog" aria-modal="true">
          <div className={styles.robotWrap}>
            <Image
              src="/images/help-robot.png"
              alt="Robot assistant"
              fill
              priority
              sizes="180px"
              style={{ objectFit: "contain" }}
            />
          </div>

          <h1 className={styles.title}>Log out of your account?</h1>

          <p className={styles.desc}>
            You’re about to sign out. Next time you return, you’ll need to log in
            again to access your dashboard.
          </p>

          <div className={styles.actions}>
            <button
              className={styles.primary}
              type="button"
              onClick={onContinue}
              disabled={loading}
            >
              <LogOut size={18} />
              {loading ? "Signing out..." : "Continue"}
            </button>

            <button
              className={styles.secondary}
              type="button"
              onClick={onCancel}
              disabled={loading}
            >
              <ArrowLeft size={18} />
              Cancel
            </button>
          </div>

          <div className={styles.tip}>Tip: Always log out when using a public device.</div>
        </div>
      </div>
    </div>
  );
}
