"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import styles from "./Logout.module.css";
import { LogOut, ArrowLeft } from "lucide-react";

export default function LogoutPage() {
  const router = useRouter();

  const onCancel = () => {
    router.back(); // goes back to where user came from
  };

  const onContinue = () => {
    // ✅ Replace this with your real logout logic
    // Example ideas:
    // localStorage.removeItem("token");
    // router.push("/login");

    router.push("/"); // change to /login when ready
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
            <button className={styles.primary} type="button" onClick={onContinue}>
              <LogOut size={18} />
              Continue
            </button>

            <button className={styles.secondary} type="button" onClick={onCancel}>
              <ArrowLeft size={18} />
              Cancel
            </button>
          </div>

          <div className={styles.tip}>
            Tip: Always log out when using a public device.
          </div>
        </div>
      </div>
    </div>
  );
}
