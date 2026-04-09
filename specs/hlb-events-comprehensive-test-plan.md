# HLB Events Application Test Plan

## Application Overview

The Hamro Life Bank (HLB) Events application is a comprehensive blood donation event management system that enables organizations to create, manage, and track blood donation events. The application features wallet-based authentication, event management, donor tracking, organization management, and public registration through QR codes. The system serves multiple user types including event organizers, administrators, and public donors/pledgors.

## Test Scenarios

### 1. Authentication and Access

**Seed:** `tests/seed.spec.ts`

#### 1.1. Public Landing Page Access

**File:** `tests/authentication/public-landing-page.spec.ts`

**Steps:**
  1. Navigate to https://events-dev.hamrolifebank.com/
    - expect: Page loads successfully with title 'HLB Event'
    - expect: Landing page displays 'Vein-to-Vein' branding
    - expect: Marketing message 'Your blood Donation Journey is Getting Smarter' is visible
    - expect: Wallet Login button is prominently displayed
  2. Verify page responsiveness by resizing browser window
    - expect: Layout adapts properly to different screen sizes
    - expect: All elements remain accessible and functional

#### 1.2. Wallet Authentication - Successful Login

**File:** `tests/authentication/wallet-login-success.spec.ts`

**Steps:**
  1. Click on 'Wallet Login' button from landing page
    - expect: User is redirected to /restore-wallet page
    - expect: Page displays 'Wallet Login' header
    - expect: Mnemonic phrase text box is visible with placeholder 'Please enter 12 words pneumonics'
    - expect: Submit button is initially disabled
    - expect: Cancel button is available
  2. Enter valid 12-word mnemonic phrase in the text box
    - expect: Text is accepted in the input field
    - expect: Submit button becomes enabled
    - expect: Reset button appears next to the text box
  3. Click Submit button
    - expect: User is redirected to /tabs/home (main dashboard)
    - expect: User profile information is displayed (name, organization, phone)
    - expect: Main navigation tabs are visible: Home, Events, Organization, Donors, Organizer

#### 1.3. Wallet Authentication - Invalid Credentials

**File:** `tests/authentication/wallet-login-invalid.spec.ts`

**Steps:**
  1. Navigate to /restore-wallet page
    - expect: Wallet restoration form is displayed
  2. Enter invalid or incomplete mnemonic phrase (less than 12 words)
    - expect: Submit button remains disabled OR appropriate validation message is shown
  3. Enter completely invalid mnemonic phrase (random text)
    - expect: System handles invalid credentials gracefully
    - expect: Appropriate error message is displayed
    - expect: User is not authenticated

#### 1.4. Authentication Flow Navigation

**File:** `tests/authentication/navigation-flow.spec.ts`

**Steps:**
  1. From wallet restoration page, click 'back' button
    - expect: User is navigated back to landing page
  2. From wallet restoration page, click 'Cancel' button
    - expect: Form is cleared OR user is navigated away from the form
  3. Use browser back/forward buttons during authentication flow
    - expect: Navigation works correctly without breaking the application state

### 2. Event Management

**Seed:** `tests/seed.spec.ts`

#### 2.1. View Events List

**File:** `tests/events/view-events-list.spec.ts`

**Steps:**
  1. After successful login, click on 'Events' tab
    - expect: User is navigated to /tabs/events page
    - expect: Page displays 'Event List' header
    - expect: Two tabs are visible: 'Upcoming Events' and 'Past Events'
    - expect: 'Upcoming Events' tab is selected by default
    - expect: List of upcoming events is displayed with event names, dates, capacity, and duration
  2. Click on 'Past Events' tab
    - expect: Tab switches to Past Events
    - expect: Past events list is displayed (may be empty if no past events exist)
  3. Verify floating action button for creating new events
    - expect: Floating action button is visible and clickable

#### 2.2. View Event Details

**File:** `tests/events/view-event-details.spec.ts`

**Steps:**
  1. From events list, click on any event item
    - expect: User is navigated to event details page (/tabs/events/[event-id])
    - expect: Page displays 'Event Detail' header
    - expect: Event information is shown: name, location, organizer, date/time, contact, organization
    - expect: Statistics are displayed: Target Donors, Total Pledgors, Total Donors
    - expect: 'QR code' and 'Edit' buttons are available
  2. Verify analytics tabs are present
    - expect: Three analytics tabs are visible: Blood Group, Age Group, Gender
    - expect: Charts/visualizations are displayed for selected analytics tab
  3. Verify management tabs are present
    - expect: Three management tabs are visible: Donors, Volunteers, Pledgors
    - expect: Search functionality is available
    - expect: Appropriate list/data is shown for selected tab

#### 2.3. QR Code Functionality

**File:** `tests/events/qr-code-functionality.spec.ts`

**Steps:**
  1. From event details page, click 'QR code' button
    - expect: QR code modal opens
    - expect: Modal displays title 'Scan the QR to register for event'
    - expect: QR code image is generated and displayed
    - expect: Public registration URL is shown and clickable
    - expect: 'Close' and 'Copy' buttons are available
  2. Click on the registration URL
    - expect: Link is clickable and functional
    - expect: URL format follows pattern: /events/[event-id]/public/pledgor
  3. Click 'Copy' button
    - expect: URL is copied to clipboard
    - expect: User feedback is provided (success message or visual indication)
  4. Click 'Close' button
    - expect: QR code modal closes
    - expect: User returns to event details page

#### 2.4. Event Management Tabs Navigation

**File:** `tests/events/event-tabs-navigation.spec.ts`

**Steps:**
  1. On event details page, click 'Volunteers' tab
    - expect: Tab switches to Volunteers view
    - expect: Volunteer list or empty state is displayed
    - expect: Search functionality is available
  2. Click 'Pledgors' tab
    - expect: Tab switches to Pledgors view
    - expect: Pledgors list or empty state is displayed
    - expect: Search functionality remains available
  3. Test search functionality in each tab
    - expect: Search box accepts text input
    - expect: Search filters results appropriately
    - expect: Empty search shows all results

#### 2.5. Event Analytics Visualization

**File:** `tests/events/event-analytics.spec.ts`

**Steps:**
  1. On event details page, click 'Blood Group' analytics tab
    - expect: Tab switches to Blood Group analytics
    - expect: Appropriate chart or visualization is displayed
    - expect: Data is presented clearly
  2. Click 'Age Group' analytics tab
    - expect: Tab switches to Age Group analytics
    - expect: Age group distribution is shown
  3. Click 'Gender' analytics tab
    - expect: Tab switches to Gender analytics
    - expect: Gender distribution visualization is displayed

### 3. Donor Management

**Seed:** `tests/seed.spec.ts`

#### 3.1. View Donors List

**File:** `tests/donors/view-donors-list.spec.ts`

**Steps:**
  1. Click on 'Donors' tab in main navigation
    - expect: User is navigated to /tabs/donors page
    - expect: Page displays 'Donor List' header
    - expect: Search functionality is available
    - expect: List of donors is displayed with names and phone numbers
    - expect: Each donor entry is clickable
  2. Test search functionality
    - expect: Search box accepts text input
    - expect: Search filters donors by name or phone number
    - expect: Results update as user types
    - expect: Empty search shows all donors
  3. Verify donor list pagination or scrolling
    - expect: Large donor lists are handled appropriately
    - expect: Performance remains good with many donors

#### 3.2. View Donor Profile Details

**File:** `tests/donors/view-donor-profile.spec.ts`

**Steps:**
  1. From donors list, click on any donor
    - expect: User is navigated to donor profile page (/tabs/donors/[donor-id])
    - expect: Page displays 'Donor Detail' header
    - expect: Profile image placeholder is shown
    - expect: Donor name is displayed prominently
  2. Verify all donor information fields
    - expect: Address field is present (may be empty)
    - expect: Contact number is displayed
    - expect: Email field is present (may be empty)
    - expect: Gender information is shown
    - expect: Blood group is clearly displayed
    - expect: Past events section is available
    - expect: Last donation date is shown (may be empty)
    - expect: National donor status is indicated
    - expect: Total donation count is displayed
  3. Click on 'Past Event' section if available
    - expect: Past events expand or navigate to detailed view
    - expect: Donor's event participation history is shown

#### 3.3. Donor Search and Filtering

**File:** `tests/donors/search-and-filter.spec.ts`

**Steps:**
  1. Enter partial donor name in search box
    - expect: Search results show matching donors
    - expect: Partial matches are included in results
  2. Enter phone number in search box
    - expect: Search results show donors with matching phone numbers
    - expect: Partial phone number matches work correctly
  3. Enter non-existent search term
    - expect: Empty results are handled gracefully
    - expect: Appropriate 'no results found' message is displayed
  4. Clear search box
    - expect: Full donor list is restored
    - expect: All donors are visible again

### 4. Organization Management

**Seed:** `tests/seed.spec.ts`

#### 4.1. View Organizations List

**File:** `tests/organizations/view-organizations-list.spec.ts`

**Steps:**
  1. Click on 'Organization' tab in main navigation
    - expect: User is navigated to /tabs/organizations page
    - expect: Page displays 'Organization' header
    - expect: List of partner organizations is displayed
    - expect: Each organization shows name, phone number, and location
    - expect: Each organization entry is clickable
  2. Scroll through organizations list
    - expect: List loads smoothly
    - expect: All organization information is displayed correctly
    - expect: Performance is acceptable with large lists

#### 4.2. Organization Details Navigation

**File:** `tests/organizations/organization-details.spec.ts`

**Steps:**
  1. Click on any organization from the list
    - expect: User is navigated to organization details page
    - expect: Organization information is displayed comprehensively
    - expect: Contact information is accessible
  2. Verify organization contact information
    - expect: Phone numbers are correctly formatted and clickable
    - expect: Location information is clearly displayed

### 5. Organizer Management

**Seed:** `tests/seed.spec.ts`

#### 5.1. View Organizers List

**File:** `tests/organizers/view-organizers-list.spec.ts`

**Steps:**
  1. Click on 'Organizer' tab in main navigation
    - expect: User is navigated to /tabs/organizers page
    - expect: Page displays 'Organizer' header
    - expect: List of event organizers is displayed
    - expect: Each organizer shows name, contact details, and location
    - expect: Each organizer entry is clickable

#### 5.2. Organizer Profile Access

**File:** `tests/organizers/organizer-profiles.spec.ts`

**Steps:**
  1. Click on any organizer from the list
    - expect: User is navigated to organizer details page
    - expect: Organizer information is displayed comprehensively
    - expect: Contact and location information is accessible

### 6. Navigation and User Experience

**Seed:** `tests/seed.spec.ts`

#### 6.1. Main Navigation Flow

**File:** `tests/navigation/main-navigation.spec.ts`

**Steps:**
  1. Test navigation between all main tabs: Home, Events, Organization, Donors, Organizer
    - expect: Each tab navigates to correct page
    - expect: Active tab is visually highlighted
    - expect: Page content loads correctly for each section
    - expect: Navigation is smooth and responsive
  2. Use browser back and forward buttons while navigating
    - expect: Browser navigation works correctly
    - expect: Application state is maintained properly
    - expect: No broken states occur

#### 6.2. Back Button Functionality

**File:** `tests/navigation/back-button-behavior.spec.ts`

**Steps:**
  1. Navigate through various pages and use 'back' buttons throughout the app
    - expect: Back buttons are present on all detail pages
    - expect: Back buttons navigate to appropriate previous pages
    - expect: Navigation hierarchy is logical and consistent
  2. Test back button from: Event details, Donor profiles, Organization details
    - expect: User returns to appropriate list pages
    - expect: Previous page state is preserved
    - expect: No navigation errors occur

#### 6.3. User Profile Display

**File:** `tests/navigation/user-profile.spec.ts`

**Steps:**
  1. Verify user profile information is consistently displayed
    - expect: User name 'Santosh Shrestha' is displayed on home page
    - expect: Organization 'Hamro Lifebank' is shown
    - expect: Contact number '9845088542' is visible
    - expect: Profile information remains consistent across pages

### 7. Error Handling and Edge Cases

**Seed:** `tests/seed.spec.ts`

#### 7.1. Network Connectivity Issues

**File:** `tests/error-handling/network-issues.spec.ts`

**Steps:**
  1. Simulate offline/poor network conditions
    - expect: App handles network failures gracefully
    - expect: Appropriate error messages are displayed
    - expect: User can retry operations when network is restored
  2. Test app behavior when server is unreachable
    - expect: Timeout errors are handled properly
    - expect: User is informed about connectivity issues
    - expect: App doesn't crash or become unresponsive

#### 7.2. Invalid Direct URL Access

**File:** `tests/error-handling/invalid-urls.spec.ts`

**Steps:**
  1. Navigate directly to protected pages without authentication
    - expect: User is redirected to login/landing page
    - expect: Authentication is properly enforced
    - expect: No sensitive information is exposed
  2. Access non-existent event/donor/organization IDs
    - expect: 404 or appropriate error pages are shown
    - expect: Error handling is user-friendly
    - expect: User can navigate back to working pages

#### 7.3. Form Validation and Input Handling

**File:** `tests/error-handling/form-validation.spec.ts`

**Steps:**
  1. Test mnemonic phrase input with various invalid formats
    - expect: Invalid input is properly validated
    - expect: Clear error messages are displayed
    - expect: Submit button remains disabled for invalid input
  2. Test search forms with empty input, special characters, and SQL injection attempts
    - expect: Input is properly sanitized
    - expect: App remains stable with invalid search terms
    - expect: Security vulnerabilities are prevented

#### 7.4. Browser Compatibility

**File:** `tests/error-handling/browser-compatibility.spec.ts`

**Steps:**
  1. Test application on different browsers (Chrome, Firefox, Safari, Edge)
    - expect: Core functionality works across all browsers
    - expect: UI renders correctly on different browsers
    - expect: No browser-specific JavaScript errors occur
  2. Test on different screen sizes and mobile devices
    - expect: Application is responsive on mobile devices
    - expect: Touch interactions work properly
    - expect: UI elements are appropriately sized for different screens

### 8. Data Integrity and Security

**Seed:** `tests/seed.spec.ts`

#### 8.1. Data Consistency

**File:** `tests/security/data-consistency.spec.ts`

**Steps:**
  1. Verify event statistics match actual donor/pledgor counts
    - expect: Target donors, total pledgors, and total donors numbers are accurate
    - expect: Analytics charts reflect actual data
    - expect: No discrepancies between different views of same data
  2. Check donor information consistency across different pages
    - expect: Donor details match between list view and profile view
    - expect: Blood group and contact information is consistent
    - expect: Donation history is accurately reflected

#### 8.2. Authentication Security

**File:** `tests/security/authentication-security.spec.ts`

**Steps:**
  1. Attempt to access authenticated pages without valid session
    - expect: Access is properly restricted
    - expect: User is redirected to authentication page
    - expect: Session management is secure
  2. Test session timeout behavior
    - expect: Sessions expire appropriately
    - expect: User is prompted to re-authenticate after timeout
    - expect: No sensitive data persists after logout

#### 8.3. URL Security

**File:** `tests/security/url-security.spec.ts`

**Steps:**
  1. Test public registration URLs generated by QR codes
    - expect: Public URLs work correctly for event registration
    - expect: URLs are properly formatted and accessible
    - expect: No sensitive information is exposed in URLs
  2. Verify UUID-based routing security
    - expect: Event, donor, and organization IDs are properly validated
    - expect: Invalid UUIDs are handled gracefully
    - expect: No information disclosure through ID enumeration
