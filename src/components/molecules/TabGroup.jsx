/**
 * Pill-style tab buttons (e.g. Service Providers / Customers).
 */
import { memo, useCallback } from "react";
import Button from "../atoms/Button";

const TabGroup = memo(function TabGroup({ tabs, activeTab, onTabChange }) {
  const handleClick = useCallback(
    (key) => onTabChange(key),
    [onTabChange],
  );

  return (
    <div className="flex gap-2">
      {tabs.map((tab) => (
        <Button
          key={tab.key}
          variant="tab"
          active={activeTab === tab.key}
          onClick={() => handleClick(tab.key)}
        >
          {tab.label}
        </Button>
      ))}
    </div>
  );
});

export default TabGroup;
