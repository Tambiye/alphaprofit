"use client";

import React from "react";
import {
  Wallet,
  TrendingUp,
  Gift,
  ArrowDownToLine,
  ArrowUpToLine,
  LucideIcon,
} from "lucide-react";
import styles from "./StatCard.module.css";

const ICONS: Record<string, LucideIcon> = {
  wallet: Wallet,
  profit: TrendingUp,
  bonus: Gift,
  deposit: ArrowUpToLine,
  withdraw: ArrowDownToLine,
  topup: ArrowDownToLine,
};

type StatCardProps = {
  label: string;
  value: string;
  subLabel?: string;
  subValue?: string;
  iconName?: keyof typeof ICONS;
  interactive?: boolean;
};

export default function StatCard({
  label,
  value,
  subLabel,
  subValue,
  iconName,
  interactive = true,
}: StatCardProps) {
  const Icon = iconName ? ICONS[iconName] : null;

  return (
    <div className={`${styles.card} ${interactive ? styles.interactive : ""}`}>
      <div className={styles.cardGlow} />

      {Icon && (
        <div className={styles.iconWrapper}>
          <Icon size={24} />
        </div>
      )}

      <div className={styles.content}>
        <p className={styles.label}>{label}</p>
        <div className={styles.value}>{value}</div>

        {(subLabel || subValue) && (
          <div className={styles.meta}>
            {subLabel && <span className={styles.metaLabel}>{subLabel}</span>}
            {subValue && <span className={styles.metaValue}>{subValue}</span>}
          </div>
        )}
      </div>
    </div>
  );
}
