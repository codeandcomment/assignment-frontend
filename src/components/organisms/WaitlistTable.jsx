/**
 * Waitlist page: tabs, search, sortable/selectable TanStack table, pagination.
 * Cell/header rendering for select, email, status, and actions columns is local; data logic in useWaitlistTable.
 */
import { memo } from "react";
import { flexRender } from "@tanstack/react-table";
import Badge from "../atoms/Badge";
import Button from "../atoms/Button";
import Icon from "../atoms/Icon";
import Checkbox from "../atoms/Checkbox";
import SearchInput from "../molecules/SearchInput";
import TabGroup from "../molecules/TabGroup";
import Pagination from "../molecules/Pagination";
import useWaitlistTable from "../../hooks/useWaitlistTable";

/** Maps table status strings to Badge variant for the status column. */
const statusVariantMap = {
  Onboarded: "success",
  Rejected: "danger",
};

const SortIcon = memo(function SortIcon({ isSorted }) {
  if (isSorted === "asc") return <Icon name="sortAsc" className="w-3.5 h-3.5 text-blue-600" />;
  if (isSorted === "desc") return <Icon name="sortDesc" className="w-3.5 h-3.5 text-blue-600" />;
  return <Icon name="sortNeutral" className="w-3.5 h-3.5 text-gray-300" />;
});

/** Renders header: custom select-all checkbox or default flexRender. */
function renderHeaderCell(header) {
  const def = header.column.columnDef;
  if (def.id === "select") {
    const table = header.getContext().table;
    return (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={table.getIsSomePageRowsSelected()}
        onChange={table.getToggleAllPageRowsSelectedHandler()}
      />
    );
  }
  return flexRender(def.header, header.getContext());
}

/** Renders body cell: row checkbox, truncated email, status badge, edit action, or default. */
function renderCell(cell, onEditUser) {
  const def = cell.column.columnDef;

  if (def.id === "select") {
    const row = cell.row;
    return (
      <Checkbox
        checked={row.getIsSelected()}
        disabled={!row.getCanSelect()}
        indeterminate={row.getIsSomeSelected()}
        onChange={row.getToggleSelectedHandler()}
      />
    );
  }

  if (cell.column.id === "email") {
    return <span className="truncate max-w-[160px] block">{cell.getValue()}</span>;
  }

  if (cell.column.id === "status") {
    const val = cell.getValue();
    const variant = statusVariantMap[val];
    return variant ? <Badge variant={variant}>{val}</Badge> : <span className="text-sm text-gray-400">{val}</span>;
  }

  if (def.id === "actions") {
    return (
      <Button variant="iconSmall" onClick={() => onEditUser?.(cell.row.original)}>
        <Icon name="edit" />
      </Button>
    );
  }

  return flexRender(def.cell, cell.getContext());
}

const WaitlistTable = memo(function WaitlistTable({ filters, onEditUser }) {
  const {
    tabs,
    activeTab,
    setActiveTab,
    globalFilter,
    handleSearchChange,
    tableInstance,
    columns,
    pageIndex,
    pageCount,
    handlePrevious,
    handleNext,
    handlePageChange,
  } = useWaitlistTable({ filters });

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="px-4 sm:px-6 pt-4 sm:pt-6 pb-3 sm:pb-4">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Waitlist</h1>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <TabGroup tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
          <SearchInput
            value={globalFilter ?? ""}
            onChange={handleSearchChange}
            placeholder="Search User"
            className="w-full sm:w-56"
          />
        </div>
      </div>

      <div className="flex-1 overflow-auto px-4 sm:px-6">
        <div className="border border-gray-200 rounded-xl overflow-x-auto">
          <table className="w-full text-sm text-left min-w-[800px]">
            <thead>
              {tableInstance.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id} className="bg-gray-50 border-b border-gray-200">
                  {headerGroup.headers.map((header) => {
                    const canSort = header.column.getCanSort();
                    return (
                      <th
                        key={header.id}
                        className={`px-4 py-3 font-semibold text-gray-700 ${header.id === "select" ? "w-10" : ""} ${canSort ? "cursor-pointer select-none" : ""}`}
                        style={header.column.getSize() !== 150 ? { width: header.column.getSize() } : undefined}
                        onClick={canSort ? header.column.getToggleSortingHandler() : undefined}
                      >
                        <div className={`flex items-center gap-1 ${canSort ? "hover:text-blue-600" : ""}`}>
                          {header.isPlaceholder ? null : renderHeaderCell(header)}
                          {canSort && <SortIcon isSorted={header.column.getIsSorted()} />}
                        </div>
                      </th>
                    );
                  })}
                </tr>
              ))}
            </thead>
            <tbody className="divide-y divide-gray-100">
              {tableInstance.getRowModel().rows.map((row, i) => (
                <tr key={row.id} className={`hover:bg-gray-100 transition-colors ${i % 2 === 1 ? "bg-gray-50" : ""}`}>
                  {row.getVisibleCells().map((cell) => (
                    <td
                      key={cell.id}
                      className={`px-4 py-3 ${cell.column.id === "select" ? "" : "text-gray-600"}`}
                    >
                      {renderCell(cell, onEditUser)}
                    </td>
                  ))}
                </tr>
              ))}
              {tableInstance.getRowModel().rows.length === 0 && (
                <tr>
                  <td colSpan={columns.length} className="px-4 py-8 text-center text-gray-400">
                    No results found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="mt-[5px]">
          <Pagination
            pageIndex={pageIndex}
            pageCount={pageCount}
            canPrevious={tableInstance.getCanPreviousPage()}
            canNext={tableInstance.getCanNextPage()}
            onPrevious={handlePrevious}
            onNext={handleNext}
            onPageChange={handlePageChange}
          />
        </div>
      </div>
    </div>
  );
});

export default WaitlistTable;
