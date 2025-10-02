# Test Cases for Cruise Ship Management System

## Authentication Tests

### TC-001: User Sign Up
**Description**: Verify that a new user can create an account
**Steps**:
1. Navigate to /auth/signup
2. Enter valid name, email, password
3. Select role (voyager)
4. Click "Sign Up"
**Expected Result**: User account created, redirected to dashboard

### TC-002: User Sign In
**Description**: Verify that existing user can sign in
**Steps**:
1. Navigate to /auth/signin
2. Enter valid email and password
3. Click "Sign In"
**Expected Result**: User authenticated, redirected to role-specific dashboard

### TC-003: Invalid Credentials
**Description**: Verify error handling for invalid credentials
**Steps**:
1. Navigate to /auth/signin
2. Enter invalid email/password
3. Click "Sign In"
**Expected Result**: Error message displayed, user not authenticated

### TC-004: Sign Out
**Description**: Verify user can sign out
**Steps**:
1. Sign in as any user
2. Click "Sign Out" button
**Expected Result**: User signed out, redirected to home page

## Voyager Tests

### TC-005: View Catering Menu
**Description**: Voyager can view available catering items
**Steps**:
1. Sign in as voyager
2. Navigate to catering section
**Expected Result**: List of catering items displayed with prices

### TC-006: Add Item to Cart
**Description**: Voyager can add catering item to cart
**Steps**:
1. Sign in as voyager
2. View catering menu
3. Click "Add to Cart" on an item
**Expected Result**: Item added to cart, cart count updated

### TC-007: Place Catering Order
**Description**: Voyager can place a catering order
**Steps**:
1. Sign in as voyager
2. Add items to cart
3. Click "Place Order"
**Expected Result**: Order created, confirmation shown, cart cleared

### TC-008: Book Movie Ticket
**Description**: Voyager can book movie tickets
**Steps**:
1. Sign in as voyager
2. Navigate to movie bookings
3. Select movie and seats
4. Confirm booking
**Expected Result**: Booking created, seats reserved

### TC-009: Book Beauty Salon
**Description**: Voyager can book beauty salon appointment
**Steps**:
1. Sign in as voyager
2. Navigate to beauty salon
3. Select service and time
4. Confirm booking
**Expected Result**: Appointment booked successfully

### TC-010: Book Fitness Center
**Description**: Voyager can book fitness center session
**Steps**:
1. Sign in as voyager
2. Navigate to fitness center
3. Select equipment and time
4. Confirm booking
**Expected Result**: Session booked successfully

### TC-011: Book Party Hall
**Description**: Voyager can book party hall
**Steps**:
1. Sign in as voyager
2. Navigate to party hall bookings
3. Select hall type, date, guest count
4. Confirm booking
**Expected Result**: Party hall reserved successfully

## Admin Tests

### TC-012: Add Catering Item
**Description**: Admin can add new catering item
**Steps**:
1. Sign in as admin
2. Navigate to item management
3. Click "Add Item"
4. Fill in item details
5. Submit form
**Expected Result**: New item added to catering menu

### TC-013: Edit Catering Item
**Description**: Admin can edit existing catering item
**Steps**:
1. Sign in as admin
2. Navigate to item management
3. Click "Edit" on an item
4. Modify details
5. Save changes
**Expected Result**: Item updated successfully

### TC-014: Delete Catering Item
**Description**: Admin can delete catering item
**Steps**:
1. Sign in as admin
2. Navigate to item management
3. Click "Delete" on an item
4. Confirm deletion
**Expected Result**: Item removed from menu

### TC-015: View User Registrations
**Description**: Admin can view all user registrations
**Steps**:
1. Sign in as admin
2. Navigate to user management
**Expected Result**: List of all registered users displayed

## Manager Tests

### TC-016: View All Movie Bookings
**Description**: Manager can view all movie bookings
**Steps**:
1. Sign in as manager
2. Navigate to movie bookings view
**Expected Result**: List of all movie bookings displayed

### TC-017: View All Salon Bookings
**Description**: Manager can view all salon bookings
**Steps**:
1. Sign in as manager
2. Navigate to salon bookings view
**Expected Result**: List of all salon bookings displayed

### TC-018: View All Fitness Bookings
**Description**: Manager can view all fitness bookings
**Steps**:
1. Sign in as manager
2. Navigate to fitness bookings view
**Expected Result**: List of all fitness bookings displayed

### TC-019: View All Party Hall Bookings
**Description**: Manager can view all party hall bookings
**Steps**:
1. Sign in as manager
2. Navigate to party hall bookings view
**Expected Result**: List of all party hall bookings displayed

## Head-Cook Tests

### TC-020: View Catering Orders
**Description**: Head-cook can view all catering orders
**Steps**:
1. Sign in as head-cook
2. Navigate to dashboard
**Expected Result**: List of all catering orders displayed

### TC-021: Update Order Status
**Description**: Head-cook can update catering order status
**Steps**:
1. Sign in as head-cook
2. View catering orders
3. Click "Update Status" on an order
4. Change status to "Preparing"
**Expected Result**: Order status updated successfully

### TC-022: Filter Orders by Status
**Description**: Head-cook can filter orders by status
**Steps**:
1. Sign in as head-cook
2. View catering orders
3. Select status filter (e.g., "Pending")
**Expected Result**: Only orders with selected status displayed

## Supervisor Tests

### TC-023: View Stationery Orders
**Description**: Supervisor can view all stationery orders
**Steps**:
1. Sign in as supervisor
2. Navigate to dashboard
**Expected Result**: List of all stationery orders displayed

### TC-024: Mark Order as Inspected
**Description**: Supervisor can mark stationery order as inspected
**Steps**:
1. Sign in as supervisor
2. View stationery orders
3. Click "Mark as Inspected" on an order
**Expected Result**: Order status updated to "Inspected"

### TC-025: Issue Delivery Order
**Description**: Supervisor can issue delivery order
**Steps**:
1. Sign in as supervisor
2. View inspected orders
3. Click "Issue Delivery" on an order
**Expected Result**: Order status updated to "Ready"

## Authorization Tests

### TC-026: Unauthorized Access
**Description**: Verify users cannot access unauthorized pages
**Steps**:
1. Sign in as voyager
2. Try to access /dashboard/admin
**Expected Result**: Redirected to voyager dashboard

### TC-027: Unauthenticated Access
**Description**: Verify unauthenticated users cannot access protected pages
**Steps**:
1. Without signing in, navigate to /dashboard
**Expected Result**: Redirected to sign in page

## Logging Tests

### TC-028: Sign In Logging
**Description**: Verify sign in action is logged
**Steps**:
1. Sign in as any user
2. Check console logs
**Expected Result**: Log entry with user ID, action "SIGN_IN", timestamp

### TC-029: Order Placement Logging
**Description**: Verify order placement is logged
**Steps**:
1. Sign in as voyager
2. Place a catering order
3. Check console logs
**Expected Result**: Log entry with user ID, action "ORDER_PLACED", order details

### TC-030: Item Management Logging
**Description**: Verify item management actions are logged
**Steps**:
1. Sign in as admin
2. Add/edit/delete an item
3. Check console logs
**Expected Result**: Log entries for each action with relevant metadata

## Performance Tests

### TC-031: Page Load Time
**Description**: Verify pages load within acceptable time
**Steps**:
1. Navigate to various pages
2. Measure load time
**Expected Result**: Pages load in < 2 seconds

### TC-032: Concurrent Users
**Description**: Verify system handles multiple concurrent users
**Steps**:
1. Simulate 10+ users accessing system simultaneously
2. Monitor performance
**Expected Result**: System remains responsive

## Integration Tests

### TC-033: Firebase Authentication Integration
**Description**: Verify Firebase auth works correctly
**Steps**:
1. Create account
2. Sign in
3. Sign out
**Expected Result**: All auth operations complete successfully

### TC-034: Firestore Data Persistence
**Description**: Verify data persists in Firestore
**Steps**:
1. Create an order
2. Sign out
3. Sign in again
4. Check order history
**Expected Result**: Order data persists and displays correctly
