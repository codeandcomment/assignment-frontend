/**
 * Root layout: top nav, filter sidebar, waitlist main area, user details modal.
 * Owns applied filters, mobile sidebar open state, and selected table row for the modal.
 */
import { useState, useCallback } from "react";
import TopNav from "./components/organisms/TopNav";
import Sidebar from "./components/organisms/Sidebar";
import WaitlistTable from "./components/organisms/WaitlistTable";
import UserDetailsModal from "./components/organisms/UserDetailsModal";

/** Initial shape for sidebar filters (mirrors WaitlistTable column filter logic). */
const emptyFilters = {
  postcode: "",
  regStatus: { onboarded: false, rejected: false },
  dateStart: "",
  dateEnd: "",
  vendorType: { independent: false, company: false },
  serviceOffering: { housekeeping: false, windowCleaning: false, carValet: false },
};

function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [appliedFilters, setAppliedFilters] = useState(emptyFilters);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleToggleSidebar = useCallback(() => setSidebarOpen((o) => !o), []);
  const handleCloseSidebar = useCallback(() => setSidebarOpen(false), []);
  const handleEditUser = useCallback((row) => {
    setSelectedUser(row);
    setModalOpen(true);
  }, []);
  const handleCloseModal = useCallback(() => {
    setModalOpen(false);
    setSelectedUser(null);
  }, []);

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <TopNav onToggleSidebar={handleToggleSidebar} />
      <div className="flex flex-1 overflow-hidden relative">
        <Sidebar
          emptyFilters={emptyFilters}
          onApplyFilters={setAppliedFilters}
          open={sidebarOpen}
          onClose={handleCloseSidebar}
        />
        <main className="flex-1 flex flex-col overflow-hidden bg-white min-w-0">
          <WaitlistTable
            filters={appliedFilters}
            onEditUser={handleEditUser}
          />
        </main>
      </div>
      {/* key resets modal local state when a different row is opened */}
      <UserDetailsModal
        key={selectedUser?.id ?? "closed"}
        open={modalOpen}
        user={selectedUser}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;
