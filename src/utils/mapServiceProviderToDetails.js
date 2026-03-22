/**
 * Maps a waitlist table row (service provider) to the shape expected by UserDetailsModal.
 * @param {object | null} row — TanStack row.original
 * @returns {object | null}
 */
export default function mapServiceProviderToDetails(row) {
  if (!row) return null;

  /* Display name from email local-part (title-cased). */
  const localPart = row.email.split("@")[0] || "";
  const companyName = localPart
    .replace(/[._-]+/g, " ")
    .split(" ")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");

  /* "-" in data means not yet onboarded/rejected. */
  const statusLabel = row.status === "-" ? "Pending" : row.status;
  let statusBadgeVariant = "info";
  if (row.status === "Rejected") statusBadgeVariant = "danger";
  else if (row.status === "Onboarded") statusBadgeVariant = "success";

  return {
    id: row.id,
    companyName: companyName || `Provider #${row.id}`,
    type: row.vendorType,
    badge: statusLabel,
    statusBadgeVariant,
    email: row.email,
    contactEmail: row.email,
    phone: row.phone,
    country: "United Kingdom",
    signedUp: row.signupDate,
    customerType: row.vendorType,
    services: [row.serviceOffering],
    postcode: row.postcode,
  };
}
