# Multi-Persona Login System - Quick Reference

## 🎯 System Overview

**Paper/Glass** now supports **4 distinct user personas** with automatic role-based routing, branch locking for managers, and context-aware navigation.

---

## 🔐 Login Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                      LOGIN PAGE                              │
│                  (Same for all users)                        │
│                                                              │
│  🧪 Click-to-autofill test accounts:                        │
│  ┌────────────────────────────────────┐                     │
│  │ 👑 Owner - Full Access              │                     │
│  │ 👔 Manager - Makati Branch          │                     │
│  │ 👤 Staff - Employee View            │                     │
│  │ 💝 Client - Customer Portal         │                     │
│  └────────────────────────────────────┘                     │
└─────────────────────────────────────────────────────────────┘
                         │
                         ▼
              ┌──────────────────┐
              │  Check User Role  │
              └──────────────────┘
                         │
        ┌────────────────┼────────────────┬─────────────┐
        ▼                ▼                ▼             ▼
   ┌─────────┐     ┌──────────┐     ┌────────┐   ┌─────────┐
   │  OWNER  │     │ MANAGER  │     │ STAFF  │   │ CLIENT  │
   └─────────┘     └──────────┘     └────────┘   └─────────┘
        │                │                │             │
        ▼                ▼                ▼             ▼
```

---

## 👑 OWNER (Executive + Operational)

### Login
- **Email:** owner@salon.com
- **Password:** owner123

### Auto-Setup
```javascript
localStorage.setItem('userRole', 'owner');
localStorage.setItem('userName', 'John Doe');
localStorage.setItem('userEmail', 'owner@salon.com');
// NO assignedBranch (can access all)
```

### Navigation Path
```
Login ➜ /dashboard ➜ Executive Dashboard (All Branches view)
```

### Branch Context
```
┌──────────────────────────────────────────┐
│  Branch Selector: 📍 All Branches  ▼     │  ← Can click to change
├──────────────────────────────────────────┤
│  🔵 Executive Mode                        │
├──────────────────────────────────────────┤
│  Sidebar Navigation:                      │
│  ✅ Dashboard (Executive)                 │
│  ❌ Work Queue (hidden)                   │
│  ❌ POS (hidden)                          │
│  ❌ Appointments (hidden)                 │
│  ✅ Clients (all branches)                │
│  ✅ Staff (all branches)                  │
│  ✅ Services (all branches)               │
│  ✅ Inventory (all branches)              │
└──────────────────────────────────────────┘
```

### When Branch Selected
```
┌──────────────────────────────────────────┐
│  Branch Selector: 📍 Makati Branch  ▼    │  ← Can change
├──────────────────────────────────────────┤
│  🟢 Operational Mode                      │
├──────────────────────────────────────────┤
│  Sidebar Navigation:                      │
│  ✅ Dashboard (Operational)               │
│  ✅ Work Queue (now visible)              │
│  ✅ POS (now visible)                     │
│  ✅ Appointments (now visible)            │
│  ✅ Clients (Makati-scoped)               │
│  ✅ Staff (Makati-scoped)                 │
│  ✅ Services (Makati-scoped)              │
│  ✅ Inventory (Makati-scoped)             │
└──────────────────────────────────────────┘
```

---

## 👔 MANAGER (Operational Only - Branch Locked)

### Login
- **Email:** manager@salon.com
- **Password:** manager123

### Auto-Setup
```javascript
localStorage.setItem('userRole', 'manager');
localStorage.setItem('userName', 'Maria Santos');
localStorage.setItem('userEmail', 'manager@salon.com');
localStorage.setItem('assignedBranch', 'branch-1'); // AUTO-LOCKED
```

### Navigation Path
```
Login ➜ /dashboard ➜ Operational Dashboard (Makati ONLY)
```

### Branch Context (LOCKED)
```
┌──────────────────────────────────────────┐
│  🔒 Locked to: Main Branch - Makati      │  ← Cannot change!
├──────────────────────────────────────────┤
│  🟢 Operational Mode                      │
├──────────────────────────────────────────┤
│  Sidebar Navigation:                      │
│  ✅ Dashboard (Operational - Makati)      │
│  ✅ Work Queue (Makati)                   │
│  ✅ POS (Makati)                          │
│  ✅ Appointments (Makati)                 │
│  ✅ Clients (Makati-scoped)               │
│  ✅ Staff (Makati-scoped)                 │
│  ✅ Services (Makati-scoped)              │
│  ✅ Inventory (Makati-scoped)             │
│                                           │
│  ❌ CANNOT see other branches             │
│  ❌ CANNOT see Executive Dashboard        │
└──────────────────────────────────────────┘
```

### Key Difference from Owner
```
Owner:
  Branch Context = NULL (All Branches)
  Can switch to any branch
  
Manager:
  Branch Context = "branch-1" (LOCKED)
  Cannot change branch
  Auto-set on login
```

---

## 👤 STAFF (Limited Operations)

### Login
- **Email:** staff@salon.com
- **Password:** staff123

### Auto-Setup
```javascript
localStorage.setItem('userRole', 'staff');
localStorage.setItem('userName', 'Ana Reyes');
localStorage.setItem('userEmail', 'staff@salon.com');
localStorage.setItem('assignedBranch', 'branch-1');
```

### Navigation Path
```
Login ➜ /staff-dashboard ➜ Staff Dashboard
```

### Interface
```
┌──────────────────────────────────────────┐
│  Staff Dashboard - Ana Reyes              │
├──────────────────────────────────────────┤
│  Sidebar Navigation:                      │
│  ✅ My Schedule                           │
│  ✅ Time Clock (Clock In/Out)             │
│  ✅ POS (Limited)                         │
│  ✅ Appointments (View)                   │
│  ✅ Work Queue (Tasks)                    │
│  ✅ Clients (Lookup)                      │
│                                           │
│  ❌ No Staff Management                   │
│  ❌ No Inventory Management               │
│  ❌ No Settings/Admin                     │
└──────────────────────────────────────────┘
```

---

## 💝 CLIENT (Customer Portal)

### Login
- **Email:** client@salon.com
- **Password:** client123

### Auto-Setup
```javascript
localStorage.setItem('userRole', 'client');
localStorage.setItem('userName', 'Sarah Mitchell');
localStorage.setItem('userEmail', 'client@salon.com');
// NO assignedBranch
```

### Navigation Path
```
Login ➜ /client ➜ Client Portal (Mobile-first)
```

### Interface (Mobile-First)
```
┌──────────────────────────────────────────┐
│  📱 Mobile-Optimized Client Portal        │
├──────────────────────────────────────────┤
│  Top Navigation (Desktop):                │
│  • Home  • Book  • Appointments           │
│  • Profile                                │
│                                           │
│  Bottom Tab Navigation (Mobile):          │
│  🏠 Home | 📅 Book | 📋 Appts | 👤 Profile│
│                                           │
│  Features:                                │
│  ✅ View upcoming appointments            │
│  ✅ Book new appointments                 │
│  ✅ View appointment history              │
│  ✅ Manage profile                        │
│  ✅ View loyalty rewards                  │
│                                           │
│  ❌ No staff features                     │
│  ❌ No admin access                       │
└──────────────────────────────────────────┘
```

---

## 🔄 Context Switching Logic

### Branch Context Provider
```typescript
useEffect(() => {
  const userRole = localStorage.getItem('userRole');
  const assignedBranch = localStorage.getItem('assignedBranch');
  
  // AUTO-LOCK for managers
  if (userRole === 'manager' && assignedBranch) {
    setSelectedBranch(assignedBranch);
    return; // Don't check saved preference
  }
  
  // For owners, load their last selected branch
  const saved = localStorage.getItem('selectedBranch');
  if (saved) {
    setSelectedBranch(saved === 'all' ? null : saved);
  }
}, []);
```

### Dashboard Routing Logic
```typescript
export function Dashboard() {
  const { isAllBranches } = useBranch();
  const userRole = localStorage.getItem('userRole');

  // Managers NEVER see Executive Dashboard
  const shouldShowExecutive = isAllBranches && userRole === 'owner';

  return shouldShowExecutive 
    ? <ExecutiveDashboard /> 
    : <OperationalDashboard />;
}
```

### Navigation Filtering
```typescript
const filteredNavigation = navigation.filter((item) => {
  if (item.scope === 'both') return true; // Always show
  if (item.scope === 'branch' && !isAllBranches) return true; // Show when branch selected
  return false; // Hide when All Branches
});
```

---

## 🚪 Logout Behavior

### All Roles - Clean Logout
```typescript
const handleSignOut = () => {
  // Clear ALL user data
  localStorage.removeItem('userRole');
  localStorage.removeItem('userName');
  localStorage.removeItem('userEmail');
  localStorage.removeItem('assignedBranch');
  localStorage.removeItem('selectedBranch');
  navigate('/');
};
```

### Why This Matters
- Prevents role/branch bleed between sessions
- Forces fresh login for new persona
- Clears branch context completely
- Ensures proper auto-locking on next manager login

---

## 📊 Feature Access Matrix

| Feature | Owner (All Branches) | Owner (Branch Selected) | Manager (Locked) | Staff | Client |
|---------|---------------------|------------------------|------------------|-------|--------|
| **Executive Dashboard** | ✅ | ❌ | ❌ | ❌ | ❌ |
| **Operational Dashboard** | ❌ | ✅ | ✅ | ❌ | ❌ |
| **Staff Dashboard** | ❌ | ❌ | ❌ | ✅ | ❌ |
| **Client Portal** | ❌ | ❌ | ❌ | ❌ | ✅ |
| **Branch Selector** | ✅ Unlocked | ✅ Unlocked | 🔒 Locked | ❌ N/A | ❌ N/A |
| **POS** | ❌ Hidden | ✅ | ✅ | ✅ Limited | ❌ |
| **Work Queue** | ❌ Hidden | ✅ | ✅ | ✅ | ❌ |
| **Appointments** | ❌ Hidden | ✅ Full | ✅ Full | ✅ View | ✅ Book Only |
| **Staff Management** | ✅ All | ✅ Branch | ✅ Branch | ❌ | ❌ |
| **Inventory** | ✅ All | ✅ Branch | ✅ Branch | ❌ | ❌ |
| **Settings** | ✅ Full | ✅ Full | ✅ Limited | ✅ Profile | ❌ |

---

## 🧪 Quick Test Scenarios

### Test 1: Owner Full Journey
```
1. Login as owner@salon.com
2. See "All Branches" by default ✓
3. Executive Dashboard displays ✓
4. POS/Work Queue hidden ✓
5. Click branch selector
6. Choose "Main Branch - Makati"
7. Operational Dashboard displays ✓
8. POS/Work Queue now visible ✓
9. Click branch selector again
10. Choose "All Branches"
11. Back to Executive Dashboard ✓
```

### Test 2: Manager Locked Experience
```
1. Login as manager@salon.com
2. Automatically locked to Makati ✓
3. See 🔒 Locked indicator ✓
4. Operational Dashboard displays ✓
5. POS/Work Queue always visible ✓
6. Try clicking branch selector ✓
7. Cannot change branch ✓
8. All data scoped to Makati only ✓
```

### Test 3: Cross-Persona Testing
```
1. Login as Owner
2. Switch to Makati branch
3. Logout
4. Login as Manager
5. Should auto-lock to Makati ✓
6. Logout
7. Login as Owner again
8. Should default to "All Branches" ✓
9. Previous branch selection cleared ✓
```

---

## 🎨 Visual Indicators

### Owner (Executive Mode)
```
🔵 Executive Mode badge (blue)
📍 Branch Selector with dropdown arrow
💡 Tip: "Select a branch to access operational features"
```

### Owner (Operational Mode)
```
🟢 Operational Mode badge (green)
📍 Branch Selector with dropdown arrow
👤 Manager name shown for selected branch
```

### Manager (Locked)
```
🟢 Operational Mode badge (green)
🔒 Locked to: Main Branch - Makati
🔴 Orange "Locked" badge
❌ No dropdown arrow (not clickable for branch change)
```

---

## 📝 Summary

✅ **Single Login Page** - All 4 personas use same URL
✅ **Auto-Routing** - System automatically navigates based on role
✅ **Auto-Locking** - Managers automatically locked to their branch
✅ **Context-Aware** - Navigation adapts to branch selection
✅ **Clean Logout** - Completely clears session between persona switches
✅ **Visual Indicators** - Clear badges show current mode and permissions
✅ **Click-to-Fill** - Easy testing with quick-fill buttons on login page

---

**Ready to Test!** 🚀
Use the credentials in `TEST_CREDENTIALS.md` to explore each persona's experience.