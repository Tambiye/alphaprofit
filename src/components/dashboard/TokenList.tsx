"use client";

import { useState } from "react";
import {
  Bitcoin,
  Hexagon,
  CircleDollarSign,
  Coins,
  Layers,
  Dog,
} from "lucide-react";
import styles from "./TokenList.module.css";

type Token = {
  id: string;
  name: string;
  symbol: string;
  Icon: React.ElementType;
};

const TOKENS: Token[] = [
  { id: "btc", name: "Bitcoin", symbol: "BTC", Icon: Bitcoin },
  { id: "eth", name: "Ethereum", symbol: "ETH", Icon: Hexagon },
  { id: "usdt", name: "Tether", symbol: "USDT", Icon: CircleDollarSign },
  { id: "ltc", name: "Litecoin", symbol: "LTC", Icon: Coins },
  { id: "bnb", name: "BNB", symbol: "BNB", Icon: Layers },
  { id: "doge", name: "Dogecoin", symbol: "DOGE", Icon: Dog },
];

export default function TokenList() {
  const [active, setActive] = useState("btc");

  return (
    <div className={styles.list}>
      {TOKENS.map(({ id, name, symbol, Icon }) => {
        const isActive = active === id;

        return (
          <button
            key={id}
            onClick={() => setActive(id)}
            className={`${styles.item} ${isActive ? styles.active : ""}`}
          >
            <span className={styles.iconWrap}>
              <Icon size={20} />
            </span>

            <span className={styles.name}>{name}</span>
            <span className={styles.symbol}>{symbol}</span>
          </button>
        );
      })}
    </div>
  );
}
