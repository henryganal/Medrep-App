# Project: Sales & Operations Management System (SOMS)
**Platform:** Google Apps Script (GAS) + VS Code (Clasp)

## Core Modules (Menu)
1.  **DCR (Daily Call Report):** Field activity tracking.
2.  **Doctors Master List:** Database of physicians.
3.  **Sales Order (SO):** Order entry.
4.  **Forecasting:** Sales projections.
5.  **Bundle Deals:** Promo management.
6.  **SO Monitoring:** Order tracking.
7.  **PR Monitoring:** Purchase Request tracking.
8.  **Collection Transmittal:** Payment recording.
9.  **Tie-up:** Institutional agreements.
10. **Collected Sales:** Remittance reports.
11. **Incentive Claim:** Commissions.
12. **Attendance:** Time-in/out.

## Dashboard Requirements (Home Page)
- **Itinerary & Forecast:** Real-time display of the assigned area and targets.
- **Doctor Priority:** List based on "For Delivery" or "For Collection".
- **Stock Receiving:** Linked to SO Monitoring (Tue/Thu schedule).

## Technical Architecture & Modularity
- **Frontend:** HTML5, Tailwind CSS, React (via UMD).
- **Backend:** `Code.js` (GAS) using `google.script.run`.
- **Database:** Google Sheets.
- **Modularity:** 
    - `include(filename)` helper function in `Code.js` is **mandatory**.
    - Separate logic: `Stylesheet.html` (CSS), `JavaScript.html` (React logic), `Index.html` (Main layout).

## Database Schema (Google Sheets)
- `DB_Doctors`: `ID, Name, Specialization, Area, Clinic, Priority_Status`
- `DB_DCR`: `Timestamp, Rep_Name, Doctor_ID, Activity, Remarks`
- `DB_SO`: `Order_ID, Date, Doctor_ID, Items, Total_Amount, Status`
- `DB_Attendance`: `Email, Date, Time_In, Time_Out, Location`
- `DB_Config`: `Key, Value` (For global settings like current Area/Forecast)

## Project Rules
- **Backend First:** All data processing happens in `Code.js`.
- **Clean UI:** No heavy logic in `Index.html`. Use `include()` for components.
- **Security:** Use `Session.getActiveUser().getEmail()` for authentication/tracking.
- **Validation:** Always validate inputs before writing to Sheets.

## File Map
- `src/Code.js`: Server-side functions and `doGet()`.
- `src/Index.html`: Shell layout and root div.
- `src/Stylesheet.html`: Tailwind custom classes and CSS.
- `src/JavaScript.html`: React App and Module components.
- `src/Utils.js`: Helper functions (date formatting, logging).

## Next Steps (Priorities)
1. **Refactor Dashboard**: Implement modular `include()` pattern.
2. **Database Connection**: Create `DB.js` to handle CRUD operations on Sheets.
3. **Module 1 (DCR)**: Start with the most critical field operation module.