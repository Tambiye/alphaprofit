"use client";

import { useMemo, useState } from "react";
import styles from "./Security.module.css";
import {
  KeyRound,
  ShieldCheck,
  Smartphone,
  Eye,
  EyeOff,
  Save,
  Laptop,
  Globe,
  LogOut,
  BadgeCheck,
} from "lucide-react";

function strengthScore(pw: string) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score; // 0..4
}

export default function SecurityPage() {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const [show, setShow] = useState({
    old: false,
    next: false,
    confirm: false,
  });

  const [pw, setPw] = useState({
    old: "",
    next: "",
    confirm: "",
  });

  const score = useMemo(() => strengthScore(pw.next), [pw.next]);

  const strengthLabel = useMemo(() => {
    if (!pw.next) return "—";
    if (score <= 1) return "Weak";
    if (score === 2) return "Fair";
    if (score === 3) return "Good";
    return "Strong";
  }, [pw.next, score]);

  const strengthClass = useMemo(() => {
    if (!pw.next) return styles.meter0;
    if (score <= 1) return styles.meter1;
    if (score === 2) return styles.meter2;
    if (score === 3) return styles.meter3;
    return styles.meter4;
  }, [pw.next, score]);

  const valid = pw.old.length > 0 && pw.next.length >= 8 && pw.next === pw.confirm;

  const [twoFA, setTwoFA] = useState(false);

  const sessions = useMemo(
    () => [
      {
        device: "Windows • Chrome",
        location: "Port Harcourt, NG",
        ip: "102.89.***.**",
        current: true,
      },
      {
        device: "Android • Mobile",
        location: "Lagos, NG",
        ip: "197.21.***.**",
        current: false,
      },
    ],
    []
  );

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(false);
    if (!valid) return;

    setSaving(true);
    await new Promise((r) => setTimeout(r, 700));
    setSaving(false);
    setSaved(true);

    setPw({ old: "", next: "", confirm: "" });
  };

  return (
    <div className={styles.page}>
      <div className={styles.wrap}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>Security</h1>
            <p className={styles.subtitle}>
              Protect your account with a strong password and extra verification.
            </p>
          </div>

          <div className={styles.statusPill}>
            <ShieldCheck size={18} />
            Account Protection
          </div>
        </header>

        <div className={styles.divider} />

        <div className={styles.grid}>
          {/* LEFT: Change password */}
          <section className={styles.block}>
            <div className={styles.blockHead}>
              <div className={styles.blockTitle}>Change Password</div>
              <div className={styles.hintPill}>
                <BadgeCheck size={16} />
                Recommended every 30 days
              </div>
            </div>

            <form className={styles.form} onSubmit={submit}>
              {/* Old */}
              <div className={styles.field}>
                <label className={styles.label} htmlFor="oldPw">
                  Old Password
                </label>

                <div className={styles.inputRow}>
                  <span className={styles.iconBox} aria-hidden="true">
                    <KeyRound size={18} />
                  </span>

                  <input
                    id="oldPw"
                    className={styles.input}
                    type={show.old ? "text" : "password"}
                    value={pw.old}
                    onChange={(e) => {
                      setPw((p) => ({ ...p, old: e.target.value }));
                      setSaved(false);
                    }}
                    placeholder="Enter your old password"
                  />

                  <button
                    type="button"
                    className={styles.eyeBtn}
                    onClick={() => setShow((s) => ({ ...s, old: !s.old }))}
                    aria-label={show.old ? "Hide old password" : "Show old password"}
                    title={show.old ? "Hide old password" : "Show old password"}
                  >
                    <span className={styles.srOnly}>
                      {show.old ? "Hide old password" : "Show old password"}
                    </span>
                    {show.old ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* New */}
              <div className={styles.field}>
                <label className={styles.label} htmlFor="newPw">
                  New Password
                </label>

                <div className={styles.inputRow}>
                  <span className={styles.iconBox} aria-hidden="true">
                    <KeyRound size={18} />
                  </span>

                  <input
                    id="newPw"
                    className={styles.input}
                    type={show.next ? "text" : "password"}
                    value={pw.next}
                    onChange={(e) => {
                      setPw((p) => ({ ...p, next: e.target.value }));
                      setSaved(false);
                    }}
                    placeholder="Enter a new & secured password"
                  />

                  <button
                    type="button"
                    className={styles.eyeBtn}
                    onClick={() => setShow((s) => ({ ...s, next: !s.next }))}
                    aria-label={show.next ? "Hide new password" : "Show new password"}
                    title={show.next ? "Hide new password" : "Show new password"}
                  >
                    <span className={styles.srOnly}>
                      {show.next ? "Hide new password" : "Show new password"}
                    </span>
                    {show.next ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                {/* Strength */}
                <div className={styles.strengthRow}>
                  <div className={`${styles.meter} ${strengthClass}`} aria-hidden="true" />
                  <div className={styles.strengthText}>
                    Strength: <b>{strengthLabel}</b>
                  </div>
                </div>

                <div className={styles.rules}>
                  <span className={pw.next.length >= 8 ? styles.ok : styles.no}>• 8+ characters</span>
                  <span className={/[A-Z]/.test(pw.next) ? styles.ok : styles.no}>• 1 uppercase</span>
                  <span className={/[0-9]/.test(pw.next) ? styles.ok : styles.no}>• 1 number</span>
                  <span className={/[^A-Za-z0-9]/.test(pw.next) ? styles.ok : styles.no}>• 1 symbol</span>
                </div>
              </div>

              {/* Confirm */}
              <div className={styles.field}>
                <label className={styles.label} htmlFor="confirmPw">
                  Confirm Password
                </label>

                <div className={styles.inputRow}>
                  <span className={styles.iconBox} aria-hidden="true">
                    <KeyRound size={18} />
                  </span>

                  <input
                    id="confirmPw"
                    className={styles.input}
                    type={show.confirm ? "text" : "password"}
                    value={pw.confirm}
                    onChange={(e) => {
                      setPw((p) => ({ ...p, confirm: e.target.value }));
                      setSaved(false);
                    }}
                    placeholder="Confirm your new password"
                  />

                  <button
                    type="button"
                    className={styles.eyeBtn}
                    onClick={() => setShow((s) => ({ ...s, confirm: !s.confirm }))}
                    aria-label={show.confirm ? "Hide confirm password" : "Show confirm password"}
                    title={show.confirm ? "Hide confirm password" : "Show confirm password"}
                  >
                    <span className={styles.srOnly}>
                      {show.confirm ? "Hide confirm password" : "Show confirm password"}
                    </span>
                    {show.confirm ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                {pw.confirm && pw.confirm !== pw.next ? (
                  <div className={styles.warn}>Passwords do not match.</div>
                ) : null}
              </div>

              <button className={styles.primaryBtn} type="submit" disabled={!valid || saving}>
                <Save size={18} />
                {saving ? "Updating..." : saved ? "Password Updated" : "Change Password"}
              </button>

              {saved ? <div className={styles.success}>Your password was changed successfully.</div> : null}
            </form>
          </section>

          {/* RIGHT: 2FA + Sessions */}
          <section className={styles.stack}>
            {/* 2FA */}
            <div className={styles.block}>
              <div className={styles.blockHead}>
                <div className={styles.blockTitle}>Two-Factor Authentication</div>
                <div className={twoFA ? styles.goodPill : styles.badPill}>
                  <ShieldCheck size={16} />
                  {twoFA ? "Enabled" : "Disabled"}
                </div>
              </div>

              <div className={styles.twoFaRow}>
                <div className={styles.twoFaLeft}>
                  <div className={styles.twoFaTitle}>
                    <Smartphone size={18} />
                    Protect your account
                  </div>
                  <div className={styles.twoFaSub}>
                    Enable 2FA to require a verification code during login.
                  </div>
                </div>

                <button
                  type="button"
                  className={twoFA ? styles.toggleOff : styles.toggleOn}
                  onClick={() => setTwoFA((v) => !v)}
                  role="switch"
                  aria-checked={twoFA}
                  aria-label="Two-factor authentication"
                  title="Two-factor authentication"
                >
                  {twoFA ? "Disable" : "Enable"}
                </button>
              </div>

              <div className={styles.tip}>Tip: Use Google Authenticator or Authy for best security.</div>
            </div>

            {/* Sessions */}
            <div className={styles.block}>
              <div className={styles.blockHead}>
                <div className={styles.blockTitle}>Device Sessions</div>
                <div className={styles.hintPill}>
                  <Globe size={16} />
                  Manage active logins
                </div>
              </div>

              <div className={styles.sessions}>
                {sessions.map((s, idx) => (
                  <div key={idx} className={styles.session}>
                    <div className={styles.sessionIcon} aria-hidden="true">
                      <Laptop size={18} />
                    </div>

                    <div className={styles.sessionInfo}>
                      <div className={styles.sessionTop}>
                        <span className={styles.sessionDevice}>{s.device}</span>
                        {s.current ? <span className={styles.current}>Current</span> : null}
                      </div>
                      <div className={styles.sessionSub}>
                        {s.location} • IP {s.ip}
                      </div>
                    </div>

                    {!s.current ? (
                      <button
                        type="button"
                        className={styles.logoutBtn}
                        aria-label="Log out of this device"
                        title="Log out of this device"
                      >
                        <span className={styles.srOnly}>Log out of this device</span>
                        <LogOut size={18} />
                      </button>
                    ) : (
                      <div className={styles.logoutBtnGhost} aria-hidden="true" />
                    )}
                  </div>
                ))}
              </div>

              <button type="button" className={styles.secondaryBtn}>
                Log out of all devices
              </button>
            </div>
          </section>
        </div>

        <div className={styles.divider} />
        <footer className={styles.footer}>All Rights Reserved © Alphaprofit 2023</footer>
      </div>
    </div>
  );
}
