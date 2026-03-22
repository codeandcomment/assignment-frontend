<!-- Documentation for the Gler+ Admin Panel Vite + React project -->
# Gler+ Admin Panel

A responsive **React** admin UI for managing a service-provider waitlist: filters, sortable data grid, pagination, and user detail modals. Styled with **Tailwind CSS v4** and structured with **atomic design** and **custom hooks**.

## Features

- **Waitlist table** — [TanStack Table](https://tanstack.com/table) with sorting, row selection, global search, and striped rows
- **Sidebar filters** — Postcode (UK prefix), registration status, date range, vendor type, service offering; **Apply** / **Clear** with toast feedback
- **Responsive layout** — Collapsible sidebar (drawer + backdrop on small screens), horizontal scroll for the table on narrow viewports
- **User details modal** — Opens from the row **Actions** icon; shows mapped data for the selected provider
- **Toasts** — Success / info / error messages; duplicate toasts for the same message + variant are suppressed while one is visible

## Tech stack

| Area        | Choice                          |
| ----------- | ------------------------------- |
| Runtime     | React 19, JSX                   |
| Build       | Vite 8                          |
| Styling     | Tailwind CSS 4 (`@tailwindcss/vite`) |
| Data grid   | `@tanstack/react-table` v8      |
| Font        | Inter (Google Fonts)            |

## Project structure

```
src/
├── App.jsx                 # Layout, filter + modal + sidebar state
├── main.jsx                # Root render + ToastProvider
├── index.css               # Tailwind + theme (Inter)
├── data/
│   └── mockData.js         # `serviceProviders` (42 rows), legacy `userDetails`
├── context/
│   └── ToastContext.jsx    # `ToastProvider`, `useToast()`
├── hooks/
│   ├── useWaitlistTable.js # Table state, columns, TanStack instance, handlers
│   ├── useSidebarFilters.js
│   ├── useTopNav.js
│   └── useUserDetails.js
├── utils/
│   └── mapServiceProviderToDetails.js  # Row → modal view model
└── components/
    ├── atoms/              # Badge, Button, Checkbox, Icon, Input, Textarea, Avatar
    ├── molecules/        # CheckboxGroup, IconText, Modal, Pagination, SearchInput, TabGroup, Toast
    └── organisms/        # Sidebar, TopNav, WaitlistTable, UserDetailsModal
```

Organisms are mostly presentational; logic lives in the matching `hooks/*` modules (same pattern as `WaitlistTable` + `useWaitlistTable`).

## Getting started

### Prerequisites

- **Node.js** 18+ recommended  
- **npm** (or pnpm/yarn)

### Install

```bash
npm install
```

If you hit a peer dependency conflict between Vite and `@tailwindcss/vite`, install with:

```bash
npm install --legacy-peer-deps
```

### Scripts

| Command       | Description              |
| ------------- | ------------------------ |
| `npm run dev` | Start dev server (Vite)  |
| `npm run build` | Production build       |
| `npm run preview` | Preview production build |
| `npm run lint`  | Run ESLint               |

After `npm run dev`, open the URL shown in the terminal (e.g. `http://localhost:5173`).

## Configuration highlights

- **`vite.config.js`** — `react()` and `tailwindcss()` plugins  
- **`index.html`** — Document title *Gler+ Admin Panel*, Inter font link  
- **Filters** — Applied state lives in `App`; sidebar holds draft values until **Apply Filters**

## Customization

- **Table data / columns** — `src/data/mockData.js`, `src/hooks/useWaitlistTable.js`  
- **Modal field mapping** — `src/utils/mapServiceProviderToDetails.js`  
- **Sidebar copy & options** — `src/hooks/useSidebarFilters.js`, `src/components/organisms/Sidebar.jsx`

## License

Private project (`"private": true` in `package.json`).
