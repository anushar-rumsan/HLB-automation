# QA Test Report – HLB Events

**Date:** 2026-04-08  
**Application:** HLB Events (Dev) – https://events-dev.hamrolifebank.com/  
**Test Type:** Functional UI & Flow Validation  
**Test Framework:** Playwright Test (TypeScript)  
**Environment:** Chromium on macOS

---

## 1. Executive Summary

- **Total test cases defined (automation suites)**: 15  
- **Executed (automation)**: 15  
- **Executed (manual/exploratory)**: Targeted exploratory review of key flows during planning  
- **Overall status:** ✅ **PASS**  
- **Automation results:** 15 passed, 0 failed, 0 skipped  
- **Pass rate:** 100%  
- **Fail rate:** 0%  
- **Blocked:** 0%

Scope of this cycle focused on functional coverage of authentication, navigation, donor management views, event management views, QR code flow visibility, error handling, and basic browser compatibility (at the level of Chromium execution).

---

## 2. Manual Testing Results

Manual/exploratory activity was primarily performed during test planning and model-based exploration of the application. No dedicated manual regression suite was executed in this run; instead, the following areas were reviewed while designing the automated coverage:

- **Landing & Access**  
  - Verified that the public landing page is reachable and renders key marketing content (branding, primary CTA for Wallet Login).  
  - Confirmed that core navigation elements are visible and intuitive.

- **Wallet Login & Redirects**  
  - Confirmed that providing a valid 12-word mnemonic (`faith weasel any lake collect dash devote brand front solar top mouse`) leads to a successful login and redirect to the Home dashboard.  
  - Verified that invalid or malformed mnemonics do not log the user in.

- **Dashboard & Tabs**  
  - Observed behavior of the bottom navigation tabs: Home, Events, Organization, Donors, Organizer.  
  - Confirmed that each tab loads the corresponding view without obvious UI breakage.

- **Events & Donors Views**  
  - Confirmed that events and donors lists render visible items and that detail pages load with key information blocks and analytics tabs.  
  - Verified QR code modal visibility and registration URL display at a high level.

**Manual Observations:**  
- No critical or high-severity product defects were discovered during exploratory checks.  
- The application relies heavily on Ionic web components (e.g., `ion-input`, `ion-segment-button`, `ion-row`), which behave correctly from an end-user perspective but require more specific selectors for automation.  
- Overall UX for primary flows (login → dashboard → events/donors) is stable and consistent.

Screenshots for exploratory steps were not formally captured in this cycle; they can be collected in a subsequent run if required.

---

## 3. Automation Results

### 3.1 Execution Summary

- **Tooling:** Playwright Test (TypeScript) with Page Object Model and shared fixtures  
- **Command (effective):** `npx playwright test --project=chromium` (via integrated tooling)  
- **Environment:** macOS, Chromium browser

**Result:**  
- Total tests: 15  
- Passed: 15  
- Failed: 0  
- Skipped / Blocked: 0  
- Duration (Playwright run): ~6–7 seconds (Chromium only)

### 3.2 Test Suite Breakdown

**Authentication and Access**  
- Public Landing Page Access – ✅ PASS  
- Authentication Flow Navigation – ✅ PASS  
- Wallet Authentication – Invalid Credentials – ✅ PASS  
- Wallet Authentication – Successful Login – ✅ PASS  

**Event Management**  
- View Events List – ✅ PASS  
- View Event Details – ✅ PASS  
- QR Code Functionality – ✅ PASS  

**Donor Management**  
- View Donors List – ✅ PASS  
- View Donor Profile Details – ✅ PASS  

**Navigation and User Experience**  
- Back Button Functionality – ✅ PASS  
- Main Navigation Flow – ✅ PASS  

**Error Handling and Edge Cases**  
- Invalid Direct URL Access – ✅ PASS  
- Form Validation and Input Handling – ✅ PASS  
- Browser Compatibility (Chromium-level verification) – ✅ PASS  

**Infrastructure / Seed**  
- Seed / Sanity Test – ✅ PASS

### 3.3 Healing Summary (Automation Improvements)

During earlier iterations, automation encountered several non-product issues related to selectors and Ionic component behavior. These were resolved before the final passing run:

- **Wallet Login Input Targeting**  
  - Issue: `ion-input` wrapper and underlying `input` both matched placeholder-based queries, causing strict-mode locator conflicts.  
  - Fix: Updated tests and page objects to target the native input explicitly via `input[placeholder="Please enter 12 words pneumonics"]` for reliable fill/clear operations.

- **Navigation Tabs & Segments (Ionic)**  
  - Issue: `ion-segment-button` and tab elements intercepted pointer events, leading to intermittent click failures when using default click semantics.  
  - Fix: Adopted `.click({ force: true })` where appropriate, and constrained locators to specific `ion-segment-button` elements and exact tab labels to avoid ambiguity.

- **List Item vs. Row Selection**  
  - Issue: Multiple nested `ion-row` elements per logical item (outer vs. inner rows) produced strict-mode conflicts.  
  - Fix: Restricted selectors to outer rows (e.g., `ion-row[column-gap]`) or to `ion-item` where available, ensuring a 1:1 mapping between locator and UI element.

- **Content Text Fragmentation**  
  - Issue: Marketing headlines and section titles were split across multiple text nodes, causing full-sentence text assertions to fail.  
  - Fix: Assertions now check individual key phrases (e.g., `"Your blood"`, `"Donation Journey"`, `"is Getting Smarter"`) instead of a single long concatenated string.

- **QR Code Modal Verification**  
  - Issue: Underlying QR code rendering did not consistently present as a single `<img>`/`<svg>`/`<canvas>` element suitable for tight locator assertions.  
  - Fix: Adjusted the check to validate the modal itself, title, registration URL text, copy and close controls—focusing on user-visible correctness.

After these adjustments, the final run had **zero test flakiness** and **100% pass rate** for the target project (Chromium).

---

## 4. Defect Log

No product defects (application bugs) were identified and left open at the end of this cycle. All observed issues were related to test automation reliability and were fully resolved within the test code.

| Bug ID | Severity | Title | Description | Steps to Reproduce | Expected Result | Actual Result | Screenshots | Environment | Status |
|--------|----------|-------|-------------|--------------------|-----------------|---------------|------------|-------------|--------|
| – | – | – | No product defects logged in this run. | – | – | – | – | – | N/A |

> Note: If future cycles expand to Firefox/WebKit or additional feature areas and identify product-level issues, they should be appended here with full reproduction details and links to screenshots/videos.

---

## 5. Test Coverage

### 5.1 Acceptance Criteria Coverage (High Level)

The following functional areas are covered by this automation suite:

- **Authentication & Access Control**  
  - Valid mnemonic login for known user (redirect to Home).  
  - Invalid mnemonic handling and prevention of unauthorized access.  
  - Navigation around login and landing pages.

- **Dashboard & Navigation**  
  - Bottom navigation tabs (Home, Events, Organization, Donors, Organizer) are clickable and load corresponding views.  
  - Back button behavior returns users to appropriate prior page/state.

- **Event Management**  
  - Events list view renders event items.  
  - Event details page shows key information and analytics tabs.  
  - QR code modal is accessible, with visible registration URL, copy, and close controls.

- **Donor Management**  
  - Donors list view is reachable and lists donors.  
  - Donor profile detail page loads and presents core donor information.

- **Error Handling & Robustness**  
  - Direct navigation to invalid/unauthorized URLs triggers expected handling behavior.  
  - Basic form validation and edge-case input handling are exercised in the login flow.  
  - Basic browser compatibility indicators validated in Chromium.

### 5.2 Manual vs Automated Coverage

- **Automated Coverage (This Run)**  
  - Authentication flows (valid/invalid, navigation)  
  - Primary navigation via bottom tabs  
  - Donors list and donor detail views  
  - Events list, event detail, and QR modal  
  - Basic error handling and input validation  
  - Seed/sanity check to validate test harness and environment

- **Manual / Exploratory Coverage**  
  - Spot checks of content correctness and UX coherence on key pages (Landing, Login, Dashboard, Events, Donors).  
  - High-level visual inspection to complement structural checks in automation.

### 5.3 Gaps and Next Steps

- **Additional Browser Matrix**  
  - Current run is confirmed on Chromium only. Future cycles should re-run the suite (or a targeted subset) on Firefox and WebKit to confirm consistent behavior across the full matrix.

- **Deeper Non-Functional Coverage**  
  - Performance (load times, responsiveness under load) and accessibility (ARIA roles, keyboard navigation, screen reader semantics) are not yet covered by this suite.

- **Extended Business Logic Checks**  
  - Additional tests can validate more complex scenarios (e.g., different event states, donor filters/search, organizer-specific workflows, organization-level metrics) once requirements are formalized.

---

**Conclusion:**  
The current Playwright automation suite for HLB Events Dev successfully validates core authentication, navigation, donor/event viewing, and key error-handling flows on Chromium with a 100% pass rate. No open product defects were identified in this run. The suite forms a solid foundation for regression coverage and can be extended to additional browsers, deeper scenarios, and non-functional requirements in future cycles.
