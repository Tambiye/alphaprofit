"use client";

import { useEffect } from "react";
import { apply } from "@richaadgigi/stylexui";

export default function StyleXuiClient() {
  useEffect(() => {
    apply();
  }, []);

  return null;
}
