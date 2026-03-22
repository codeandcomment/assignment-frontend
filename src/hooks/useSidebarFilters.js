/**
 * Sidebar filter panel logic: draft state, field handlers, apply/clear + toast.
 */
import { useState, useCallback, useMemo } from "react";
import { useToast } from "../context/ToastContext";
import localDateInputMax, { localDateStartMax } from "../utils/localDateInputMax";

const REG_STATUS_OPTIONS = [
  { key: "onboarded", label: "Onboarded" },
  { key: "rejected", label: "Rejected" },
];

const VENDOR_TYPE_OPTIONS = [
  { key: "independent", label: "Independent" },
  { key: "company", label: "Company" },
];

const SERVICE_OPTIONS = [
  { key: "housekeeping", label: "Housekeeping" },
  { key: "windowCleaning", label: "Window Cleaning" },
  { key: "carValet", label: "Car Valet" },
];

export default function useSidebarFilters({ emptyFilters, onApplyFilters, onClose }) {
  const [draft, setDraft] = useState({ ...emptyFilters });
  const toast = useToast();

  /** Upper bound for end date (today, local). */
  const dateEndMax = useMemo(() => localDateInputMax(), []);
  /** Upper bound for start date (yesterday = today − 1, local). */
  const dateStartMax = useMemo(() => localDateStartMax(), []);

  const update = useCallback(
    (key, value) => setDraft((prev) => ({ ...prev, [key]: value })),
    [],
  );

  const handlePostcodeChange = useCallback((e) => update("postcode", e.target.value), [update]);
  const handleRegStatusChange = useCallback((val) => update("regStatus", val), [update]);
  const handleDateStartChange = useCallback(
    (e) => {
      const v = e.target.value;
      const max = localDateStartMax();
      if (v && v > max) {
        update("dateStart", max);
        toast("Start date cannot be today or later", "error");
        return;
      }
      update("dateStart", v);
    },
    [update, toast],
  );
  const handleDateEndChange = useCallback(
    (e) => {
      const v = e.target.value;
      const max = localDateInputMax();
      if (v && v > max) {
        update("dateEnd", max);
        toast("End date cannot be after today", "error");
        return;
      }
      update("dateEnd", v);
    },
    [update, toast],
  );
  const handleVendorTypeChange = useCallback((val) => update("vendorType", val), [update]);
  const handleServiceChange = useCallback((val) => update("serviceOffering", val), [update]);

  const handleApply = useCallback(() => {
    const startMax = localDateStartMax();
    if (draft.dateStart && draft.dateStart > startMax) {
      toast("Start date cannot be today or later", "error");
      return;
    }
    const max = localDateInputMax();
    if (draft.dateEnd && draft.dateEnd > max) {
      toast("End date cannot be after today", "error");
      return;
    }
    onApplyFilters({ ...draft });
    onClose();
    toast("Filters applied successfully", "success");
  }, [draft, onApplyFilters, onClose, toast]);

  const handleClear = useCallback(() => {
    const reset = { ...emptyFilters };
    setDraft(reset);
    onApplyFilters(reset);
    toast("All filters cleared", "info");
  }, [emptyFilters, onApplyFilters, toast]);

  return {
    draft,
    dateStartMax,
    dateEndMax,
    regStatusOptions: REG_STATUS_OPTIONS,
    vendorTypeOptions: VENDOR_TYPE_OPTIONS,
    serviceOptions: SERVICE_OPTIONS,
    handlePostcodeChange,
    handleRegStatusChange,
    handleDateStartChange,
    handleDateEndChange,
    handleVendorTypeChange,
    handleServiceChange,
    handleApply,
    handleClear,
  };
}
