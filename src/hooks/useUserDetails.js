/**
 * User details modal: maps selected table row to display model, local notes, onboard/reject toasts.
 */
import { useState, useCallback, useMemo } from "react";
import { useToast } from "../context/ToastContext";
import mapServiceProviderToDetails from "../utils/mapServiceProviderToDetails";

export default function useUserDetails({ onClose, user }) {
  const [notes, setNotes] = useState("");
  const toast = useToast();

  const details = useMemo(() => mapServiceProviderToDetails(user), [user]);

  /* Notes reset when `user.id` changes via UserDetailsModal `key` in App.jsx */

  const handleNotesChange = useCallback((e) => setNotes(e.target.value), []);

  const handleOnboard = useCallback(() => {
    onClose();
    toast("User onboarded successfully", "success");
  }, [onClose, toast]);

  const handleReject = useCallback(() => {
    onClose();
    toast("User rejected", "error");
  }, [onClose, toast]);

  return {
    details,
    notes,
    handleNotesChange,
    handleOnboard,
    handleReject,
  };
}
