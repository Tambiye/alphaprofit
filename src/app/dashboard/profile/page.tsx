"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import styles from "./Profile.module.css";
import {
  User,
  Mail,
  AtSign,
  MapPin,
  Phone,
  Save,
  ChevronDown,
  ShieldCheck,
  Camera,
  Lock,
  KeyRound,
  Eye,
  EyeOff,
  BadgeCheck,
} from "lucide-react";

type FormState = {
  fullName: string;
  email: string;
  username: string;
  country: string;
  phone: string;
};

const countries = [
  "Nigeria",
  "Ghana",
  "South Africa",
  "Kenya",
  "United Kingdom",
  "United States",
  "Canada",
  "France",
  "Italy",
];

export default function ProfilePage() {
  const balance = useMemo(() => "$0.00", []);

  // Profile form
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState<FormState>({
    fullName: "Test User",
    email: "gigirichardofficial@gmail.com",
    username: "testuser",
    country: "",
    phone: "",
  });

  // Avatar
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [avatarUrl, setAvatarUrl] = useState<string>("/images/help-robot.png"); // replace later if you want
  const [avatarNote, setAvatarNote] = useState<string>("");

  // Password
  const [pwSaving, setPwSaving] = useState(false);
  const [pwSaved, setPwSaved] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [passwords, setPasswords] = useState({
    current: "",
    next: "",
    confirm: "",
  });

  // Security / 2FA
  const [twoFAEnabled, setTwoFAEnabled] = useState(false);

  const onChange =
    (key: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setForm((p) => ({ ...p, [key]: e.target.value }));
      setSaved(false);
    };

  const onSubmitProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    await new Promise((r) => setTimeout(r, 650));
    setSaving(false);
    setSaved(true);
  };

  const onPickAvatar = () => fileRef.current?.click();

  const onAvatarFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;

    // basic checks
    if (!f.type.startsWith("image/")) {
      setAvatarNote("Please choose an image file.");
      return;
    }
    if (f.size > 2 * 1024 * 1024) {
      setAvatarNote("Max file size is 2MB.");
      return;
    }

    const url = URL.createObjectURL(f);
    setAvatarUrl(url);
    setAvatarNote("Avatar updated (local preview). Save your changes.");
    setSaved(false);
  };

  const onSubmitPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwSaved(false);

    if (!passwords.current || !passwords.next || !passwords.confirm) return;
    if (passwords.next.length < 8) return;
    if (passwords.next !== passwords.confirm) return;

    setPwSaving(true);
    await new Promise((r) => setTimeout(r, 700));
    setPwSaving(false);
    setPwSaved(true);
    setPasswords({ current: "", next: "", confirm: "" });
  };

  const pwOk =
    passwords.current.length > 0 &&
    passwords.next.length >= 8 &&
    passwords.confirm === passwords.next;

  return (
    <div className={styles.page}>
      <div className={styles.wrap}>
        {/* Header */}
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>Profile</h1>
            <p className={styles.subtitle}>
              Update your details, security and verification settings.
            </p>
          </div>

          <div className={styles.rightMeta}>
            <div className={styles.balanceLabel}>Balance</div>
            <div className={styles.balanceValue}>{balance}</div>
          </div>
        </header>

        <div className={styles.divider} />

        {/* GRID LAYOUT */}
        <div className={styles.grid}>
          {/* LEFT: PROFILE + AVATAR */}
          <section className={styles.block}>
            <div className={styles.blockHead}>
              <div className={styles.blockTitle}>Personal Info</div>
              <div className={styles.securityPill}>
                <ShieldCheck size={16} />
                Secured
              </div>
            </div>

            {/* Avatar */}
            <div className={styles.avatarRow}>
              <div className={styles.avatarWrap}>
                <Image
                  src={avatarUrl}
                  alt="Profile avatar"
                  fill
                  sizes="96px"
                  style={{ objectFit: "cover" }}
                />
              </div>

              <div className={styles.avatarMeta}>
                <div className={styles.avatarTitle}>Profile Photo</div>
                <div className={styles.avatarSub}>
                  PNG/JPG up to 2MB. Recommended: 400×400.
                </div>

                <div className={styles.avatarActions}>
                  <button type="button" className={styles.avatarBtn} onClick={onPickAvatar}>
                    <Camera size={18} />
                    Change photo
                  </button>
                 <input
  ref={fileRef}
  className={styles.hiddenFile}
  type="file"
  accept="image/*"
  onChange={onAvatarFile}
  aria-label="Upload profile picture"
/>

                </div>

                {avatarNote ? <div className={styles.avatarNote}>{avatarNote}</div> : null}
              </div>
            </div>

            <form className={styles.form} onSubmit={onSubmitProfile}>
              <div className={styles.fields}>
                <div className={styles.field}>
                  <label className={styles.label}>Fullname</label>
                  <div className={styles.inputRow}>
                    <span className={styles.iconBox} aria-hidden="true">
                      <User size={18} />
                    </span>
                    <input
                      className={styles.input}
                      value={form.fullName}
                      onChange={onChange("fullName")}
                      placeholder="Enter your full name"
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Email Address</label>
                  <div className={styles.inputRow}>
                    <span className={styles.iconBox} aria-hidden="true">
                      <Mail size={18} />
                    </span>
                    <input
                      className={styles.input}
                      value={form.email}
                      onChange={onChange("email")}
                      placeholder="Enter your email"
                      type="email"
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Username</label>
                  <div className={styles.inputRow}>
                    <span className={styles.iconBox} aria-hidden="true">
                      <AtSign size={18} />
                    </span>
                    <input
                      className={styles.input}
                      value={form.username}
                      onChange={onChange("username")}
                      placeholder="Enter username"
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Country</label>
                  <div className={styles.inputRow}>
                    <span className={styles.iconBox} aria-hidden="true">
                      <MapPin size={18} />
                    </span>

                    <div className={styles.selectWrap}>
                     <select
  className={styles.select}
  value={form.country}
  onChange={onChange("country")}
  aria-label="Country"
>

                        <option value="">Select country</option>
                        {countries.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                      <span className={styles.chev} aria-hidden="true">
                        <ChevronDown size={18} />
                      </span>
                    </div>
                  </div>
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Mobile No (Optional)</label>
                  <div className={styles.inputRow}>
                    <span className={styles.iconBox} aria-hidden="true">
                      <Phone size={18} />
                    </span>
                    <input
                      className={styles.input}
                      value={form.phone}
                      onChange={onChange("phone")}
                      placeholder="Enter your mobile number"
                      inputMode="tel"
                    />
                  </div>
                </div>
              </div>

              <div className={styles.actions}>
                <button className={styles.saveBtn} type="submit" disabled={saving}>
                  <Save size={18} />
                  {saving ? "Saving..." : saved ? "Saved" : "Save Changes"}
                </button>

                {saved ? <span className={styles.savedHint}>Changes saved successfully.</span> : null}
              </div>
            </form>
          </section>

          {/* RIGHT: SECURITY */}
          <section className={styles.stack}>
            {/* Password */}
            <div className={styles.block}>
              <div className={styles.blockHead}>
                <div className={styles.blockTitle}>Password</div>
                <div className={styles.miniPill}>
                  <Lock size={16} />
                  Strong password recommended
                </div>
              </div>

              <form onSubmit={onSubmitPassword}>
                <div className={styles.fields}>
                  <div className={styles.field}>
                    <label className={styles.label}>Current Password</label>
                    <div className={styles.inputRow}>
                      <span className={styles.iconBox} aria-hidden="true">
                        <KeyRound size={18} />
                      </span>
                      <input
                        className={styles.input}
                        type={showPw ? "text" : "password"}
                        value={passwords.current}
                        onChange={(e) => {
                          setPasswords((p) => ({ ...p, current: e.target.value }));
                          setPwSaved(false);
                        }}
                        placeholder="Enter current password"
                      />
                      <button
                        type="button"
                        className={styles.eyeBtn}
                        onClick={() => setShowPw((v) => !v)}
                        aria-label={showPw ? "Hide password" : "Show password"}
                      >
                        {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label}>New Password</label>
                    <div className={styles.inputRow}>
                      <span className={styles.iconBox} aria-hidden="true">
                        <KeyRound size={18} />
                      </span>
                      <input
                        className={styles.input}
                        type={showPw ? "text" : "password"}
                        value={passwords.next}
                        onChange={(e) => {
                          setPasswords((p) => ({ ...p, next: e.target.value }));
                          setPwSaved(false);
                        }}
                        placeholder="Min 8 characters"
                      />
                    </div>
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label}>Confirm New Password</label>
                    <div className={styles.inputRow}>
                      <span className={styles.iconBox} aria-hidden="true">
                        <KeyRound size={18} />
                      </span>
                      <input
                        className={styles.input}
                        type={showPw ? "text" : "password"}
                        value={passwords.confirm}
                        onChange={(e) => {
                          setPasswords((p) => ({ ...p, confirm: e.target.value }));
                          setPwSaved(false);
                        }}
                        placeholder="Repeat new password"
                      />
                    </div>
                  </div>
                </div>

                <div className={styles.actions}>
                  <button
                    className={styles.saveBtn}
                    type="submit"
                    disabled={pwSaving || !pwOk}
                  >
                    <Save size={18} />
                    {pwSaving ? "Updating..." : pwSaved ? "Updated" : "Update Password"}
                  </button>

                  {!pwOk && (passwords.current || passwords.next || passwords.confirm) ? (
                    <span className={styles.warnHint}>
                      Password must be 8+ characters and match confirmation.
                    </span>
                  ) : null}

                  {pwSaved ? (
                    <span className={styles.savedHint}>Password updated successfully.</span>
                  ) : null}
                </div>
              </form>
            </div>

            {/* 2FA / Security */}
            <div className={styles.block}>
              <div className={styles.blockHead}>
                <div className={styles.blockTitle}>Security</div>
                <div className={twoFAEnabled ? styles.goodPill : styles.badPill}>
                  <BadgeCheck size={16} />
                  {twoFAEnabled ? "2FA Enabled" : "2FA Disabled"}
                </div>
              </div>

              <div className={styles.securityCard}>
                <div className={styles.securityText}>
                  <div className={styles.securityTitle}>Two-Factor Authentication (2FA)</div>
                  <div className={styles.securitySub}>
                    Add an extra layer of protection to your account. Recommended for all users.
                  </div>
                </div>

                <button
                  type="button"
                  className={twoFAEnabled ? styles.secBtnOff : styles.secBtnOn}
                  onClick={() => setTwoFAEnabled((v) => !v)}
                >
                  {twoFAEnabled ? "Disable" : "Enable"}
                </button>
              </div>

              <div className={styles.tip}>
                Tip: Use Google Authenticator or Authy for best security.
              </div>
            </div>
          </section>
        </div>

        <div className={styles.divider} />

        <footer className={styles.footer}>All Rights Reserved © Alphaprofit 2023</footer>
      </div>
    </div>
  );
}
