"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import styles from "./Sidebar.module.css";
import Image from "next/image";

import {
  LayoutDashboard,
  BadgeDollarSign,
  ReceiptText,
  Briefcase,
  Bitcoin,
  BriefcaseBusiness,
  Users,
  LifeBuoy,
  User,
  Shield,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

type Item = {
  label: string;
  href: string;
  icon: React.ReactNode;
  badge?: string | number;
};

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const mainItems: Item[] = useMemo(
    () => [
      { label: "Dashboard", href: "/dashboard", icon: <LayoutDashboard size={18} /> },
      { label: "Profit Records", href: "/dashboard/profit", icon: <BadgeDollarSign size={18} /> },
      { label: "Transactions History", href: "/dashboard/transactions", icon: <ReceiptText size={18} /> },
      { label: "Invested Plans", href: "/dashboard/plans", icon: <Briefcase size={18} /> },

      { label: "Crypto Exchange", href: "/dashboard/exchange", icon: <Bitcoin size={18} /> },
      { label: "Invest Now", href: "/dashboard/invest", icon: <BriefcaseBusiness size={18} /> },
      // { label: "Trade", href: "/dashboard/trade", icon: <CandlestickChart size={18} /> },
      // { label: "Copy Trade", href: "/dashboard/copy-trade", icon: <Copy size={18} /> },

      { label: "Refer Users", href: "/dashboard/referrals", icon: <Users size={18} /> },
      { label: "Help/Support", href: "/dashboard/support", icon: <LifeBuoy size={18} /> },
    ],
    []
  );



  const bottomItems: Item[] = useMemo(
    () => [
      { label: "Profile", href: "/dashboard/profile", icon: <User size={18} /> },
      { label: "Security", href: "/dashboard/security", icon: <Shield size={18} /> },
      
    ],
    []
  );

  const isActive = (href: string) => {
    if (!pathname) return false;
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    
   <aside
  className={`${styles.sidebar} sidebar ${
    collapsed ? styles.collapsed : ""
  }`}
>

      <div className={styles.top}>
        <div className={styles.brandRow}>
          <div className={styles.logoWrap}>
            <Image
              src="/images/alphaprofit-blue_ukk9kg.webp"
              alt="ALPHAPROFIT logo"
              fill
              priority
              sizes={collapsed ? "56px" : "170px"}
              style={{ objectFit: "contain" }}
            />
          </div>

          <div className={styles.brandText}>
            {/* <div className={styles.brandName}>ALPHAPROFIT</div>
            <div className={styles.brandSub}>Trading Dashboard</div> */}
          </div>

          <button
            type="button"
            className={styles.collapseBtn}
            onClick={() => setCollapsed((v) => !v)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={collapsed ? "Expand" : "Collapse"}
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>

        <div className={styles.sectionLabel}>
          <span className={styles.sectionText}>Menu</span>
        </div>
      </div>

      <nav className={styles.nav}>
        {mainItems.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.item} ${active ? styles.active : ""}`}
            >
              <span className={styles.icon}>{item.icon}</span>
              <span className={styles.label}>{item.label}</span>

              {item.badge !== undefined ? (
                <span className={styles.badge} aria-label={`${item.badge} notifications`}>
                  {item.badge}
                </span>
              ) : null}

              <span className={styles.shine} aria-hidden="true" />
            </Link>
          );
        })}
      </nav>

      <div className={styles.divider} />

      <nav className={styles.nav}>
        {bottomItems.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.item} ${active ? styles.active : ""}`}
            >
              <span className={styles.icon}>{item.icon}</span>
              <span className={styles.label}>{item.label}</span>
              <span className={styles.shine} aria-hidden="true" />
            </Link>
          );
        })}
      </nav>

    <div className={styles.bottom}>
  <Link href="/dashboard/logout" className={`${styles.item} ${styles.logout}`}>
    <span className={styles.icon} aria-hidden="true">
      <LogOut size={18} />
    </span>
    <span className={styles.label}>Log out</span>
    <span className={styles.shine} aria-hidden="true" />
  </Link>
</div>
    </aside>
  );
}
