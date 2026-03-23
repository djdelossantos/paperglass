# 🔐 Test Credentials for Paper/Glass

## Quick Access Login Credentials

All test accounts are pre-configured in the login page with **click-to-autofill** buttons for easy testing.

---

### 👑 Owner Account
**Full System Access - All Branches**

- **Email:** `owner@salon.com`
- **Password:** `owner123`
- **User Name:** John Doe
- **Role:** Owner

**What You'll See:**
- ✅ Default view: "All Branches" (Executive Dashboard)
- ✅ Branch Selector: VISIBLE and switchable
- ✅ Can view executive analytics across all branches
- ✅ Can switch to any specific branch for operational tasks
- ✅ Access to all features: Dashboard, POS, Appointments, Work Queue, Clients, Staff, Services, Inventory, Settings
- ✅ Full navigation menu with executive and operational features

**Key Features:**
- Executive Dashboard with multi-branch analytics
- Branch performance comparisons
- System-wide reports
- Full administrative access

---

### 👔 Manager Account
**Branch-Locked Operational Access**

- **Email:** `manager@salon.com`
- **Password:** `manager123`
- **User Name:** Maria Santos
- **Role:** Manager
- **Assigned Branch:** Main Branch - Makati

**What You'll See:**
- ✅ Auto-locked to: Main Branch - Makati
- ✅ Branch Selector: LOCKED (shows 🔒 indicator)
- ✅ Default view: Operational Dashboard (for Makati only)
- ❌ Cannot see "All Branches" view
- ❌ Cannot switch to other branches
- ✅ Access to operational features: Dashboard, POS, Appointments, Work Queue, Clients, Staff, Services, Inventory
- ✅ Branch-specific data and management

**Key Features:**
- Operational Dashboard for assigned branch only
- Branch-specific POS and appointment management
- Staff scheduling for the branch
- Inventory management for the branch
- Client management (branch-scoped)

---

### 👤 Staff Account
**Limited Employee Access**

- **Email:** `staff@salon.com`
- **Password:** `staff123`
- **User Name:** Ana Reyes
- **Role:** Staff
- **Assigned Branch:** Main Branch - Makati

**What You'll See:**
- ✅ Staff-focused dashboard
- ✅ My Schedule view
- ✅ Time Clock (clock in/out)
- ✅ Limited POS access
- ✅ Appointment viewing
- ✅ Client lookup
- ❌ No administrative features
- ❌ No system-wide settings

**Key Features:**
- Personal schedule management
- Time tracking (clock in/out)
- Quick POS access for checkout
- Client appointment information
- Work Queue tasks

---

### 💝 Client Account
**Customer Portal Access**

- **Email:** `client@salon.com`
- **Password:** `client123`
- **User Name:** Sarah Mitchell
- **Role:** Client

**What You'll See:**
- ✅ Mobile-first client portal design
- ✅ Bottom tab navigation (mobile)
- ✅ Book new appointments
- ✅ View appointment history
- ✅ Manage personal profile
- ✅ Loyalty program information
- ❌ No staff/admin features

**Key Features:**
- Home dashboard with upcoming appointments
- Service booking interface
- Appointment history
- Profile management
- Loyalty rewards tracking
- Mobile-optimized interface

---

## Role Comparison Matrix

| Feature | Owner | Manager | Staff | Client |
|---------|-------|---------|-------|--------|
| **Login URL** | Same for all | Same for all | Same for all | Same for all |
| **Default View** | All Branches (Executive) | Makati Branch (Operational) | Staff Dashboard | Client Portal |
| **Branch Selector** | ✅ Visible, can switch | 🔒 Locked to Makati | ❌ N/A | ❌ N/A |
| **Executive Dashboard** | ✅ Yes | ❌ No | ❌ No | ❌ No |
| **Operational Dashboard** | ✅ When branch selected | ✅ Always (Makati) | ❌ No | ❌ No |
| **POS System** | ✅ When branch selected | ✅ Yes (Makati) | ✅ Limited | ❌ No |
| **Appointments** | ✅ When branch selected | ✅ Yes (Makati) | ✅ View only | ✅ Book & view own |
| **Work Queue** | ✅ When branch selected | ✅ Yes (Makati) | ✅ Yes | ❌ No |
| **Staff Management** | ✅ Yes (all branches) | ✅ Yes (Makati) | ❌ No | ❌ No |
| **Inventory** | ✅ Yes (all branches) | ✅ Yes (Makati) | ❌ No | ❌ No |
| **Settings** | ✅ Full access | ✅ Limited | ✅ Profile only | ❌ No |
| **Reports** | ✅ System-wide | ✅ Branch only | ❌ No | ❌ No |
| **See Other Branches** | ✅ Yes | ❌ No | ❌ No | ❌ No |

---

## Testing Workflows

### Test Scenario 1: Owner Multi-Branch Management
1. Login as **Owner** (`owner@salon.com` / `owner123`)
2. View Executive Dashboard (All Branches)
3. See multi-branch analytics and comparisons
4. Switch to "Main Branch - Makati" using Branch Selector
5. View Operational Dashboard for Makati
6. Access POS, Appointments, Work Queue (now visible)
7. Switch back to "All Branches"
8. Notice operational features hide again
9. Logout

### Test Scenario 2: Manager Branch-Locked Operations
1. Login as **Manager** (`manager@salon.com` / `manager123`)
2. Notice automatic lock to "Main Branch - Makati"
3. See 🔒 Locked indicator on Branch Selector
4. View Operational Dashboard (cannot access Executive view)
5. Access POS, Appointments, Work Queue (always visible)
6. Try to change branch (cannot - locked)
7. Manage staff, services, inventory for Makati only
8. Logout

### Test Scenario 3: Staff Daily Operations
1. Login as **Staff** (`staff@salon.com` / `staff123`)
2. View personal schedule dashboard
3. Clock in using Time Clock
4. View assigned appointments
5. Access Work Queue for tasks
6. Use POS for client checkout
7. Clock out
8. Logout

### Test Scenario 4: Client Booking Journey
1. Login as **Client** (`client@salon.com` / `client123`)
2. View mobile-first client portal
3. See upcoming appointments
4. Book a new appointment
5. Browse services
6. View appointment history
7. Update profile information
8. Check loyalty rewards
9. Logout

---

## Technical Implementation Details

### Auto-Locking Mechanism (Manager)
```typescript
// On login, if role is "manager" with assigned branch:
localStorage.setItem('assignedBranch', 'branch-1');

// Branch Context auto-locks on mount:
if (userRole === 'manager' && assignedBranch) {
  setSelectedBranch(assignedBranch); // Auto-lock
}
```

### Branch Selector Logic
```typescript
// Hide/lock selector for managers
if (isManager && assignedBranch) {
  // Show locked UI instead of dropdown
}
```

### Navigation Filtering
```typescript
// Conditional navigation based on branch selection
const filteredNavigation = navigation.filter((item) => {
  if (item.scope === 'both') return true; // Always show
  if (item.scope === 'branch' && !isAllBranches) return true; // Show when branch selected
  return false; // Hide when "All Branches"
});
```

---

## Quick Testing Checklist

### ✅ Owner Testing
- [ ] Can see "All Branches" by default
- [ ] Executive Dashboard displays
- [ ] Can switch to specific branch
- [ ] Operational features appear when branch selected
- [ ] Can switch back to "All Branches"

### ✅ Manager Testing
- [ ] Auto-locked to Makati branch
- [ ] Branch Selector shows 🔒 Locked indicator
- [ ] Operational Dashboard displays (not Executive)
- [ ] Cannot see or access other branches
- [ ] Operational features always visible

### ✅ Staff Testing
- [ ] Staff dashboard displays
- [ ] Can clock in/out
- [ ] Can view schedule
- [ ] Limited feature access
- [ ] No admin features visible

### ✅ Client Testing
- [ ] Client portal displays (mobile-first)
- [ ] Can book appointments
- [ ] Can view history
- [ ] Can manage profile
- [ ] No staff features visible

---

## Password Reset (All Accounts)
All test accounts use the same password pattern:
- Owner: `owner123`
- Manager: `manager123`
- Staff: `staff123`
- Client: `client123`

Simply add `123` to the role name!

---

## Support Notes
- All accounts logout properly and clear session data
- Switching accounts requires logging out first
- Branch context persists until logout
- Mobile-responsive on all views
- Client portal optimized for mobile devices

---

**Last Updated:** February 16, 2026
**Version:** 1.0
**System:** Paper/Glass - Salon Integrated System