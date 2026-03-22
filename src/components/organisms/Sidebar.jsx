/**
 * Left filter panel: postcode, checkboxes, date range, apply/clear; mobile drawer + desktop static.
 */
import { memo } from "react";
import Icon from "../atoms/Icon";
import Input from "../atoms/Input";
import Button from "../atoms/Button";
import CheckboxGroup from "../molecules/CheckboxGroup";
import useSidebarFilters from "../../hooks/useSidebarFilters";

const Sidebar = memo(function Sidebar({ emptyFilters, onApplyFilters, open, onClose }) {
  const {
    draft,
    dateStartMax,
    dateEndMax,
    regStatusOptions,
    vendorTypeOptions,
    serviceOptions,
    handlePostcodeChange,
    handleRegStatusChange,
    handleDateStartChange,
    handleDateEndChange,
    handleVendorTypeChange,
    handleServiceChange,
    handleApply,
    handleClear,
  } = useSidebarFilters({ emptyFilters, onApplyFilters, onClose });

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/30 z-30 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-40 w-64 bg-[#F4F7F9] border-r border-gray-200 flex flex-col overflow-y-auto
          transform transition-transform duration-200 ease-in-out
          ${open ? "translate-x-0" : "-translate-x-full"}
          lg:static lg:translate-x-0 lg:w-60 lg:shrink-0 lg:z-auto
        `}
      >
        <div className="px-5 py-5 border-b border-gray-200 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-blue-600 italic">gler</span>
              <span className="text-blue-400 text-xs">+</span>
            </div>
            <p className="text-xs text-gray-500 mt-0.5">Admin Panel</p>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-gray-600 rounded-lg lg:hidden"
          >
            <Icon name="close" className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-5 flex-1">
          <div>
            <button className="w-full flex items-center gap-2 px-3 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium">
              <Icon name="users" />
              User Management
            </button>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">Postcode</label>
            <Input
              type="text"
              placeholder="e.g. SW1A, M1, EC2"
              value={draft.postcode}
              onChange={handlePostcodeChange}
            />
          </div>

          <CheckboxGroup
            label="Registration Status"
            options={regStatusOptions}
            values={draft.regStatus}
            onChange={handleRegStatusChange}
          />

          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">Date Registered</label>
            <div className="flex flex-col gap-2">
              <div>
                <label className="block text-xs text-blue-500 mb-1">StartDate</label>
                <Input
                  type="date"
                  size="sm"
                  value={draft.dateStart}
                  onChange={handleDateStartChange}
                  placeholder="Start"
                  max={dateStartMax}
                />
              </div>
              <div>
                <label className="block text-xs text-blue-500 mb-1">End Date</label>
                <Input
                  type="date"
                  size="sm"
                  value={draft.dateEnd}
                  onChange={handleDateEndChange}
                  placeholder="End"
                  max={dateEndMax}
                />
              </div>
            </div>
          </div>

          <CheckboxGroup
            label="Vendor Type"
            options={vendorTypeOptions}
            values={draft.vendorType}
            onChange={handleVendorTypeChange}
          />

          <CheckboxGroup
            label="Service Offering"
            options={serviceOptions}
            values={draft.serviceOffering}
            onChange={handleServiceChange}
          />

          <div className="space-y-2 pt-1">
            <Button onClick={handleApply} shape="pill" className="w-full py-2.5">
              Apply Filters
            </Button>
            <Button variant="outline" onClick={handleClear} shape="pill" className="w-full py-2.5">
              Clear Filters
            </Button>
          </div>
        </div>
      </aside>
    </>
  );
});

export default Sidebar;
