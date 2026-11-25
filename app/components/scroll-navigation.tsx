"use client";

import { useEffect } from "react";
import { installPortfolioScroll } from "./portfolio-scroll";

export function ScrollNavigation() {
  useEffect(installPortfolioScroll, []);
  return null;
}
