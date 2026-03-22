/**
 * Top navigation: which primary nav item is highlighted (demo-only).
 */
import { useState, useCallback } from "react";

const NAV_ITEMS = [
  "Service Dashboard",
  "Finance Forecast",
  "Human Resources",
  "Users",
  "Compliances & Verification",
];

export default function useTopNav() {
  const [active, setActive] = useState("Human Resources");

  const handleNavClick = useCallback((item) => setActive(item), []);

  return {
    navItems: NAV_ITEMS,
    active,
    handleNavClick,
  };
}
