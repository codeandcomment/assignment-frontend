/**
 * Waitlist TanStack Table: state, column defs, filter mapping from sidebar filters,
 * pagination/search/sort handlers. UI lives in WaitlistTable.jsx.
 */
import { useState, useMemo, useEffect, useCallback } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  createColumnHelper,
} from "@tanstack/react-table";
import { serviceProviders } from "../data/mockData";

const columnHelper = createColumnHelper();

const SERVICE_MAP = {
  housekeeping: "Housekeeping",
  windowCleaning: "Window Cleaning",
  carValet: "Car Valet",
};

const TABS = [
  { key: "service-providers", label: "Service Providers" },
  { key: "customers", label: "Customers" },
];

/** Converts App-level filter object into TanStack columnFilters state. */
function buildColumnFilters(filters) {
  const next = [];

  if (filters.postcode) next.push({ id: "postcode", value: filters.postcode });

  const activeStatuses = Object.entries(filters.regStatus)
    .filter(([, v]) => v)
    .map(([k]) => k.charAt(0).toUpperCase() + k.slice(1));
  if (activeStatuses.length) next.push({ id: "status", value: activeStatuses });

  const activeVendors = Object.entries(filters.vendorType)
    .filter(([, v]) => v)
    .map(([k]) => k.charAt(0).toUpperCase() + k.slice(1));
  if (activeVendors.length)
    next.push({ id: "vendorType", value: activeVendors });

  const activeServices = Object.entries(filters.serviceOffering)
    .filter(([, v]) => v)
    .map(([k]) => SERVICE_MAP[k]);
  if (activeServices.length)
    next.push({ id: "serviceOffering", value: activeServices });

  if (filters.dateStart || filters.dateEnd) {
    next.push({
      id: "signupDate",
      value: { start: filters.dateStart, end: filters.dateEnd },
    });
  }

  return next;
}

/** Column definitions; select/status/email/actions cells rendered in WaitlistTable (not via these cell fns). */
function buildColumns() {
  return [
    {
      id: "select",
      header: "select",
      cell: "select",
      size: 40,
      enableSorting: false,
      enableGlobalFilter: false,
    },
    columnHelper.accessor("email", {
      header: "Email",
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor("phone", { header: "Phone Number" }),
    columnHelper.accessor("postcode", {
      header: "Postcode",
      filterFn: (row, columnId, filterValue) => {
        const postcode = row.getValue(columnId).toLowerCase();
        return postcode.startsWith(filterValue.toLowerCase());
      },
    }),
    columnHelper.accessor("vendorType", {
      header: "Vendor Type",
      filterFn: (row, columnId, filterValue) =>
        filterValue.includes(row.getValue(columnId)),
    }),
    columnHelper.accessor("serviceOffering", {
      header: "Service Offering",
      filterFn: (row, columnId, filterValue) =>
        filterValue.includes(row.getValue(columnId)),
    }),
    columnHelper.accessor("signupDate", {
      header: "Signup Date",
      filterFn: (row, columnId, filterValue) => {
        const raw = row.getValue(columnId);
        const [dd, mm, yyyy] = raw.split("/");
        const rowDate = new Date(`${yyyy}-${mm}-${dd}`);
        if (filterValue.start && rowDate < new Date(filterValue.start))
          return false;
        if (filterValue.end && rowDate > new Date(filterValue.end))
          return false;
        return true;
      },
    }),
    columnHelper.accessor("status", {
      header: "Status",
      cell: (info) => info.getValue(),
      enableGlobalFilter: false,
      filterFn: (row, columnId, filterValue) =>
        filterValue.includes(row.getValue(columnId)),
    }),
    columnHelper.display({
      id: "actions",
      header: "Actions",
      cell: ({ row }) => ({ type: "action", original: row.original }),
      enableSorting: false,
    }),
  ];
}

export default function useWaitlistTable({ filters }) {
  const [activeTab, setActiveTab] = useState("service-providers");
  const [globalFilter, setGlobalFilter] = useState("");
  const [sorting, setSorting] = useState([]);
  const [rowSelection, setRowSelection] = useState({});
  const [columnFilters, setColumnFilters] = useState([]);

  useEffect(() => {
    setColumnFilters(buildColumnFilters(filters));
  }, [filters]);

  const columns = useMemo(() => buildColumns(), []);

  /* TanStack Table returns a mutable API with many functions; React Compiler skips it by design. */
  // eslint-disable-next-line react-hooks/incompatible-library -- third-party table hook, safe to use here
  const tableInstance = useReactTable({
    data: serviceProviders,
    columns,
    state: { globalFilter, sorting, rowSelection, columnFilters },
    onGlobalFilterChange: setGlobalFilter,
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    enableRowSelection: true,
    initialState: { pagination: { pageSize: 10 } },
  });

  const pageIndex = tableInstance.getState().pagination.pageIndex;
  const pageCount = tableInstance.getPageCount();

  const handleSearchChange = useCallback(
    (e) => setGlobalFilter(e.target.value),
    [],
  );
  const handlePrevious = useCallback(
    () => tableInstance.previousPage(),
    [tableInstance],
  );
  const handleNext = useCallback(
    () => tableInstance.nextPage(),
    [tableInstance],
  );
  const handlePageChange = useCallback(
    (i) => tableInstance.setPageIndex(i),
    [tableInstance],
  );

  return {
    tabs: TABS,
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
  };
}
