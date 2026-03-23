# 🚀 Quick Start Guide - Multi-Persona Testing

## Welcome to Your Multi-Persona SIS!

You now have a **fully functional multi-persona authentication system** with role-based access control and automatic branch locking. Here's how to test it:

---

## ⚡ 5-Minute Quick Test

### 1️⃣ **Test Owner (30 seconds)**
1. Open the app
2. Click **"👑 Owner - Full Access"** button on login page
3. Click **"Sign in"**
4. ✅ You should see: **Executive Dashboard** with "All Branches" selected
5. ✅ Notice: **POS, Work Queue, Appointments are hidden** in sidebar
6. Click the **Branch Selector dropdown**
7. Select **"Main Branch - Makati"**
8. ✅ You should see: **Operational Dashboard** for Makati
9. ✅ Notice: **POS, Work Queue, Appointments now appear** in sidebar
10. Click **Sign out**

---

### 2️⃣ **Test Manager (30 seconds)**
1. On login page, click **"👔 Manager - Makati Branch"** button
2. Click **"Sign in"**
3. ✅ You should see: **Operational Dashboard** with **🔒 Locked to Makati**
4. ✅ Notice: **Branch selector shows locked state** (no dropdown)
5. ✅ Notice: **POS, Work Queue, Appointments are always visible**
6. ✅ Try clicking branch selector → **Cannot change!**
7. ✅ Notice: **"Manager view only"** text under branch name
8. Click **Sign out**

---

### 3️⃣ **Test Staff (20 seconds)**
1. On login page, click **"👤 Staff - Employee View"** button
2. Click **"Sign in"**
3. ✅ You should see: **Staff Dashboard** with schedule view
4. ✅ Notice: **Limited navigation** (My Schedule, Time Clock, etc.)
5. Click **Time Clock** → See clock in/out interface
6. Click **Sign out**

---

### 4️⃣ **Test Client (20 seconds)**
1. On login page, click **"💝 Client - Customer Portal"** button
2. Click **"Sign in"**
3. ✅ You should see: **Client Portal** (mobile-first design)
4. ✅ Notice: **Bottom tab navigation** on mobile
5. Click **Book** → See appointment booking
6. Click **Profile** → See customer profile
7. Click **Sign out** (top right menu)

---

## 🎯 What Makes This Special?

### ✨ Key Features Implemented

1. **Single Login URL** - All personas use the same login page
2. **Click-to-Autofill** - No need to type credentials
3. **Smart Routing** - Automatic navigation based on role
4. **Auto-Locking** - Managers can't see or switch to other branches
5. **Context-Aware Navigation** - Menu items show/hide based on branch selection
6. **Clean Session Management** - Proper logout clears everything

---

## 📊 What to Look For

### Owner Testing Checklist
- [ ] Login redirects to `/dashboard`
- [ ] Default shows "All Branches"
- [ ] Blue "Executive Mode" badge visible
- [ ] Executive Dashboard displays multi-branch stats
- [ ] POS/Work Queue/Appointments **hidden** in sidebar
- [ ] Can switch to any branch via dropdown
- [ ] When branch selected: Green "Operational Mode" badge
- [ ] When branch selected: POS/Work Queue/Appointments **appear**
- [ ] Can switch back to "All Branches"
- [ ] Logout clears all data

### Manager Testing Checklist
- [ ] Login redirects to `/dashboard`
- [ ] Auto-locked to "Main Branch - Makati"
- [ ] 🔒 Orange "Locked" badge visible
- [ ] Green "Operational Mode" badge visible
- [ ] Branch selector shows locked state (not clickable for change)
- [ ] "Manager view only" text visible
- [ ] POS/Work Queue/Appointments **always visible**
- [ ] Operational Dashboard displays (never Executive)
- [ ] Cannot see other branches
- [ ] Cannot access "All Branches" view
- [ ] Logout clears all data

### Staff Testing Checklist
- [ ] Login redirects to `/staff-dashboard`
- [ ] Staff Dashboard displays with today's schedule
- [ ] Limited navigation visible
- [ ] Can access Time Clock
- [ ] Can view appointments (limited)
- [ ] Can access POS (limited)
- [ ] No admin features visible
- [ ] Logout works

### Client Testing Checklist
- [ ] Login redirects to `/client`
- [ ] Client Portal displays (mobile-first)
- [ ] Bottom tab navigation visible on mobile
- [ ] Can view upcoming appointments
- [ ] Can book appointments
- [ ] Can view profile
- [ ] Loyalty program visible
- [ ] No staff/admin features
- [ ] Logout works (via menu or profile)

---

## 🔍 Behind the Scenes

### What Happens on Login?

#### Owner Login
```javascript
// Set in localStorage:
userRole: 'owner'
userName: 'John Doe'
userEmail: 'owner@salon.com'
assignedBranch: NOT SET
selectedBranch: 'all' (default)

// Navigate to:
/dashboard → Executive Dashboard
```

#### Manager Login
```javascript
// Set in localStorage:
userRole: 'manager'
userName: 'Maria Santos'
userEmail: 'manager@salon.com'
assignedBranch: 'branch-1' ← AUTO-LOCKED!
selectedBranch: 'branch-1' (forced)

// Navigate to:
/dashboard → Operational Dashboard (Makati only)
```

### What Happens on Logout?

```javascript
// All cleared:
userRole: REMOVED
userName: REMOVED
userEmail: REMOVED
assignedBranch: REMOVED
selectedBranch: REMOVED

// Navigate to:
/ (login page)
```

---

## 🧪 Advanced Test Scenarios

### Test Scenario: Role Isolation
**Goal:** Verify roles don't bleed between sessions

1. Login as **Owner**
2. Switch to **BGC Branch**
3. **Logout**
4. Login as **Manager**
5. ✅ Should be locked to **Makati** (not BGC)
6. **Logout**
7. Login as **Owner** again
8. ✅ Should default to **"All Branches"** (not BGC)

**Expected:** Each login starts fresh with role-appropriate defaults

---

### Test Scenario: Branch Context Persistence
**Goal:** Verify Owner's branch selection persists during session

1. Login as **Owner**
2. Switch to **BGC Branch**
3. Navigate to **Staff** page
4. Navigate to **Inventory** page
5. ✅ Branch selector should still show **BGC**
6. ✅ Data should be scoped to **BGC** on all pages
7. Click **Dashboard** in sidebar
8. ✅ Should show **Operational Dashboard** (not Executive)

**Expected:** Selected branch persists across navigation until changed or logout

---

### Test Scenario: Manager Cannot Escalate
**Goal:** Verify Manager cannot access executive features

1. Login as **Manager**
2. Try manually navigating to `/dashboard`
3. ✅ Should show **Operational Dashboard** (not Executive)
4. Try changing branch in localStorage via DevTools
5. Refresh page
6. ✅ Should reset to **Makati** (their assigned branch)

**Expected:** Manager role restrictions enforced even with manual URL changes

---

## 📱 Mobile Testing

### Client Portal (Mobile-First)
**Best tested on mobile device or narrow browser window:**

1. Login as **Client**
2. Resize browser to mobile width (< 768px)
3. ✅ Bottom tab navigation appears
4. ✅ Desktop nav bar hides
5. ✅ Touch-friendly buttons
6. ✅ Swipe-friendly interface
7. Tap **Book** tab
8. ✅ Booking interface mobile-optimized
9. Tap **Profile** tab
10. ✅ Profile cards stack vertically

---

## 🎨 Visual Indicators Guide

### Owner - All Branches Mode
```
┌────────────────────────────────────┐
│ 📍 All Branches ▼                   │
│ 🔵 Executive Mode                  │
└────────────────────────────────────┘
```

### Owner - Branch Selected Mode
```
┌────────────────────────────────────┐
│ 📍 Main Branch - Makati ▼          │
│ 🟢 Operational Mode                │
│ Manager: Maria Santos              │
└────────────────────────────────────┘
```

### Manager - Locked Mode
```
┌────────────────────────────────────┐
│ 🔒 Locked to: Main Branch - Makati │
│ 🟢 Operational Mode                │
│ 🟠 Locked (Manager view only)      │
└────────────────────────────────────┘
```

---

## 🐛 Troubleshooting

### Issue: "All Branches" still shows after Manager login
**Solution:** Clear browser localStorage and try again
```javascript
// Open DevTools Console:
localStorage.clear();
location.reload();
```

### Issue: Branch selector not showing locked state for Manager
**Solution:** Verify assignedBranch is set in localStorage
```javascript
// DevTools Console:
console.log(localStorage.getItem('assignedBranch')); // Should be 'branch-1'
console.log(localStorage.getItem('userRole')); // Should be 'manager'
```

### Issue: Navigation items not hiding/showing on branch switch
**Solution:** Check branch context value
```javascript
// The navigation filter depends on isAllBranches
// Items with scope: 'branch' should hide when isAllBranches = true
```

---

## 📚 Related Documentation

- **Full Credentials List:** See `TEST_CREDENTIALS.md`
- **System Architecture:** See `MULTI_PERSONA_SYSTEM.md`
- **Feature Matrix:** See comparison tables in documentation files

---

## ✅ Success Criteria

Your system is working correctly if:

1. ✅ Owner can switch between "All Branches" and specific branches
2. ✅ Manager is permanently locked to their assigned branch
3. ✅ Staff sees limited dashboard and features
4. ✅ Client sees mobile-first portal with booking
5. ✅ Navigation items show/hide based on branch selection (Owner only)
6. ✅ Logout completely clears session for all roles
7. ✅ Each login starts fresh with appropriate defaults
8. ✅ Branch Selector shows correct state (dropdown vs locked)
9. ✅ Dashboard shows correct view (Executive vs Operational) based on role and branch
10. ✅ Visual indicators (badges) accurately reflect current mode

---

## 🎉 You're All Set!

**The multi-persona system is fully functional!** 

Start by clicking the quick-fill buttons on the login page and explore each role's unique experience. The system handles all the complex routing, locking, and context management automatically.

**Questions or Issues?** 
- Check the troubleshooting section above
- Verify localStorage values in DevTools
- Review the system architecture in `MULTI_PERSONA_SYSTEM.md`

**Happy Testing!** 🚀
