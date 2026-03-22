/**
 * Static demo data for the admin waitlist UI.
 * serviceProviders: rows for TanStack Table (pagination demo uses 42 entries).
 * userDetails: legacy sample object (modal now maps live row data).
 */

/** @type {Array<{ id: number, email: string, phone: string, postcode: string, vendorType: string, serviceOffering: string, signupDate: string, status: string }>} */
export const serviceProviders = [
  { id: 1, email: "jonesadam@gmail.com", phone: "+44 20 7946 0958", postcode: "SW1A 1AA", vendorType: "Independent", serviceOffering: "Housekeeping", signupDate: "01/05/2024", status: "-" },
  { id: 2, email: "Gler@app.com", phone: "+44 20 7946 0958", postcode: "M1 1AE", vendorType: "Company", serviceOffering: "Window Cleaning", signupDate: "21/03/2025", status: "Onboarded" },
  { id: 3, email: "Albertwalson@gmail.com", phone: "+44 20 7946 0958", postcode: "OX1 2JD", vendorType: "Independent", serviceOffering: "Housekeeping", signupDate: "11/10/2023", status: "Rejected" },
  { id: 4, email: "Gler@app.com", phone: "+44 20 7946 0958", postcode: "M1 1AE", vendorType: "Company", serviceOffering: "Window Cleaning", signupDate: "21/03/2025", status: "Onboarded" },
  { id: 5, email: "jonesadam@gmail.com", phone: "+44 20 7946 0958", postcode: "SW1A 1AA", vendorType: "Independent", serviceOffering: "Housekeeping", signupDate: "01/05/2024", status: "Onboarded" },
  { id: 6, email: "Gler@app.com", phone: "+44 20 7946 0958", postcode: "M1 1AE", vendorType: "Company", serviceOffering: "Window Cleaning", signupDate: "21/03/2025", status: "Onboarded" },
  { id: 7, email: "jonesadam@gmail.com", phone: "+44 20 7946 0958", postcode: "SW1A 1AA", vendorType: "Independent", serviceOffering: "Housekeeping", signupDate: "01/05/2024", status: "Onboarded" },
  { id: 8, email: "Gler@app.com", phone: "+44 20 7946 0958", postcode: "M1 1AE", vendorType: "Company", serviceOffering: "Window Cleaning", signupDate: "21/03/2025", status: "Onboarded" },
  { id: 9, email: "jonesadam@gmail.com", phone: "+44 20 7946 0958", postcode: "SW1A 1AA", vendorType: "Independent", serviceOffering: "Housekeeping", signupDate: "01/05/2024", status: "Onboarded" },
  { id: 10, email: "Gler@app.com", phone: "+44 20 7946 0958", postcode: "M1 1AE", vendorType: "Company", serviceOffering: "Window Cleaning", signupDate: "21/03/2025", status: "Onboarded" },
  { id: 11, email: "sarah.mitchell@yahoo.com", phone: "+44 20 8123 4567", postcode: "E1 6AN", vendorType: "Independent", serviceOffering: "Car Valet", signupDate: "15/06/2024", status: "Onboarded" },
  { id: 12, email: "brightclean@services.co.uk", phone: "+44 20 3456 7890", postcode: "WC2N 5DU", vendorType: "Company", serviceOffering: "Housekeeping", signupDate: "03/08/2024", status: "-" },
  { id: 13, email: "tom.harris@outlook.com", phone: "+44 20 7654 3210", postcode: "N1 9GU", vendorType: "Independent", serviceOffering: "Window Cleaning", signupDate: "22/01/2025", status: "Onboarded" },
  { id: 14, email: "proclean@solutions.com", phone: "+44 20 5678 1234", postcode: "SE1 7PB", vendorType: "Company", serviceOffering: "Car Valet", signupDate: "10/11/2023", status: "Rejected" },
  { id: 15, email: "emma.watson@gmail.com", phone: "+44 20 9012 3456", postcode: "W1D 3QF", vendorType: "Independent", serviceOffering: "Housekeeping", signupDate: "05/02/2025", status: "Onboarded" },
  { id: 16, email: "sparkleservices@mail.com", phone: "+44 20 2345 6789", postcode: "EC1A 1BB", vendorType: "Company", serviceOffering: "Window Cleaning", signupDate: "18/09/2024", status: "Onboarded" },
  { id: 17, email: "david.clarke@hotmail.com", phone: "+44 20 8765 4321", postcode: "SW3 1AA", vendorType: "Independent", serviceOffering: "Car Valet", signupDate: "27/04/2024", status: "-" },
  { id: 18, email: "cleanmaster@pro.co.uk", phone: "+44 20 1357 2468", postcode: "NW1 4RY", vendorType: "Company", serviceOffering: "Housekeeping", signupDate: "14/12/2024", status: "Onboarded" },
  { id: 19, email: "rachel.green@gmail.com", phone: "+44 20 6543 2109", postcode: "W2 1JB", vendorType: "Independent", serviceOffering: "Window Cleaning", signupDate: "09/07/2024", status: "Rejected" },
  { id: 20, email: "totalcare@cleaning.com", phone: "+44 20 9876 5432", postcode: "E14 5HP", vendorType: "Company", serviceOffering: "Car Valet", signupDate: "30/03/2025", status: "Onboarded" },
  { id: 21, email: "james.wilson@yahoo.co.uk", phone: "+44 20 4321 8765", postcode: "SE10 8EW", vendorType: "Independent", serviceOffering: "Housekeeping", signupDate: "12/08/2024", status: "Onboarded" },
  { id: 22, email: "eliteclean@group.com", phone: "+44 20 7890 1234", postcode: "SW11 1NJ", vendorType: "Company", serviceOffering: "Window Cleaning", signupDate: "25/05/2024", status: "-" },
  { id: 23, email: "lucy.brown@gmail.com", phone: "+44 20 2109 8765", postcode: "N7 8JG", vendorType: "Independent", serviceOffering: "Car Valet", signupDate: "08/01/2025", status: "Onboarded" },
  { id: 24, email: "freshstart@services.com", phone: "+44 20 5432 1098", postcode: "EC2A 4NE", vendorType: "Company", serviceOffering: "Housekeeping", signupDate: "19/10/2023", status: "Rejected" },
  { id: 25, email: "oliver.smith@outlook.com", phone: "+44 20 8901 2345", postcode: "WC1X 8BP", vendorType: "Independent", serviceOffering: "Window Cleaning", signupDate: "02/06/2024", status: "Onboarded" },
  { id: 26, email: "shineright@ltd.co.uk", phone: "+44 20 3210 9876", postcode: "SW1V 1EN", vendorType: "Company", serviceOffering: "Car Valet", signupDate: "16/02/2025", status: "Onboarded" },
  { id: 27, email: "sophie.taylor@gmail.com", phone: "+44 20 6789 0123", postcode: "W1F 0TQ", vendorType: "Independent", serviceOffering: "Housekeeping", signupDate: "21/11/2024", status: "-" },
  { id: 28, email: "premiumclean@co.uk", phone: "+44 20 1098 7654", postcode: "E2 8DY", vendorType: "Company", serviceOffering: "Window Cleaning", signupDate: "07/09/2024", status: "Onboarded" },
  { id: 29, email: "daniel.moore@yahoo.com", phone: "+44 20 4567 8901", postcode: "N1C 4QG", vendorType: "Independent", serviceOffering: "Car Valet", signupDate: "13/04/2025", status: "Rejected" },
  { id: 30, email: "spotless@agency.com", phone: "+44 20 7654 0987", postcode: "SE16 4DG", vendorType: "Company", serviceOffering: "Housekeeping", signupDate: "28/01/2025", status: "Onboarded" },
  { id: 31, email: "mia.johnson@hotmail.com", phone: "+44 20 3456 1234", postcode: "SW7 2BZ", vendorType: "Independent", serviceOffering: "Window Cleaning", signupDate: "04/03/2025", status: "Onboarded" },
  { id: 32, email: "crystalclear@wash.co.uk", phone: "+44 20 8901 5678", postcode: "NW3 2QG", vendorType: "Company", serviceOffering: "Car Valet", signupDate: "20/07/2024", status: "-" },
  { id: 33, email: "harry.patel@gmail.com", phone: "+44 20 6123 4890", postcode: "SW9 7QD", vendorType: "Independent", serviceOffering: "Housekeeping", signupDate: "17/05/2024", status: "Onboarded" },
  { id: 34, email: "neatfreaks@services.co.uk", phone: "+44 20 7432 8901", postcode: "EC4A 3BQ", vendorType: "Company", serviceOffering: "Window Cleaning", signupDate: "09/12/2024", status: "Rejected" },
  { id: 35, email: "chloe.evans@outlook.com", phone: "+44 20 2890 1567", postcode: "W4 5RH", vendorType: "Independent", serviceOffering: "Car Valet", signupDate: "23/08/2024", status: "Onboarded" },
  { id: 36, email: "polishedpro@clean.com", phone: "+44 20 5012 3678", postcode: "N16 8JL", vendorType: "Company", serviceOffering: "Housekeeping", signupDate: "01/02/2025", status: "-" },
  { id: 37, email: "liam.roberts@yahoo.co.uk", phone: "+44 20 9234 5601", postcode: "SE5 9NW", vendorType: "Independent", serviceOffering: "Window Cleaning", signupDate: "14/10/2024", status: "Onboarded" },
  { id: 38, email: "greenleaf@cleaning.co.uk", phone: "+44 20 3678 9012", postcode: "WC2H 7LT", vendorType: "Company", serviceOffering: "Car Valet", signupDate: "06/06/2024", status: "Onboarded" },
  { id: 39, email: "isabella.king@gmail.com", phone: "+44 20 8012 3456", postcode: "NW6 4DJ", vendorType: "Independent", serviceOffering: "Housekeeping", signupDate: "29/03/2025", status: "Rejected" },
  { id: 40, email: "dustaway@ltd.com", phone: "+44 20 1456 7823", postcode: "E8 2NS", vendorType: "Company", serviceOffering: "Window Cleaning", signupDate: "11/01/2025", status: "Onboarded" },
  { id: 41, email: "jack.thompson@hotmail.com", phone: "+44 20 4890 1235", postcode: "SW15 2LJ", vendorType: "Independent", serviceOffering: "Car Valet", signupDate: "18/11/2024", status: "-" },
  { id: 42, email: "pristine@homecare.co.uk", phone: "+44 20 7123 4560", postcode: "W11 3NR", vendorType: "Company", serviceOffering: "Housekeeping", signupDate: "22/09/2024", status: "Onboarded" },
];

/** Sample user profile (optional reference; UserDetailsModal uses table rows). */
export const userDetails = {
  companyName: "CleanPro Solutions",
  type: "Customer",
  badge: "invited",
  email: "lisa.anderson@email.com",
  contactEmail: "contact@cleanpro.com",
  phone: "+61-2-9876-5432",
  country: "United Kingdom",
  signedUp: "1/30/2024",
  customerType: "individual",
  services: ["housekeeping", "car valet"],
  internalNotes: "",
};
