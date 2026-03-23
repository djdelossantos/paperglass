# White-Label Strategy for SIS Platform

## Overview
The Salon Integrated System (SIS) uses a **dual-branding approach** that allows individual salons to showcase their unique brand while maintaining the platform's identity and credibility.

---

## Core Strategy: "Your Brand, Our Platform"

### 🎯 Primary Goal
Staff and clients see **the salon's brand first**, with subtle SIS attribution that builds trust without overwhelming the salon's identity.

---

## Customizable Brand Elements

### 1. **Visual Identity**
- ✅ **Salon Logo** - Replaces SIS logo in header, login page, emails
- ✅ **Primary Color** - Buttons, links, active states, primary CTAs
- ✅ **Secondary Color** - Gradients, backgrounds, hover states
- ✅ **Accent Color** - Badges, highlights, notifications, status indicators
- ✅ **Typography** - Choose from preset font families (Inter, Serif, Poppins, Playfair)

### 2. **Salon Information**
- ✅ **Salon Name** - Appears in header, page titles, communications
- ✅ **Locations** - Multi-location support with switcher
- ✅ **Contact Info** - Displayed in footer, emails, receipts

---

## Platform Branding Placement

### Where SIS Branding Appears (Subtle)
1. **Footer Badge** - "Powered by SIS" with small logo (bottom of pages)
2. **Login Page** - Small "Powered by SIS" below salon branding
3. **Admin Settings** - SIS logo in Settings > Appearance with platform info
4. **Email Footers** - Tiny attribution in transactional emails
5. **Help/Support** - SIS branding in help center and documentation

### Where SIS Branding DOESN'T Appear
- ❌ Main navigation/header
- ❌ Dashboard content areas
- ❌ Client-facing booking pages
- ❌ Receipts and invoices (salon logo only)
- ❌ Staff-facing tools

---

## Implementation Recommendations

### Phase 1: Theme System (Current)
✅ **Settings > Appearance** page where admins can:
- Upload logo
- Select preset themes OR customize colors
- Choose typography
- Preview changes in real-time
- Save and apply instantly

### Phase 2: Advanced Customization
🔧 **Future enhancements:**
- Custom domain support (salon.com instead of salon.sis.app)
- Email template customization
- Custom login page backgrounds
- Brand guidelines upload (to share with staff)
- Mobile app icon customization

### Phase 3: Client Portal Branding
🔧 **Future enhancements:**
- Client booking widget embed for salon websites
- Customizable booking confirmation pages
- Branded mobile app experience
- Social media preview images with salon branding

---

## Technical Implementation

### CSS Variables Approach
Store brand colors as CSS custom properties for easy theming:

\`\`\`css
:root {
  --color-primary: #2563eb;
  --color-secondary: #7c3aed;
  --color-accent: #0891b2;
  --font-primary: 'Inter', sans-serif;
}
\`\`\`

### Database Schema
\`\`\`javascript
SalonSettings {
  id: string;
  salonId: string;
  branding: {
    logo: string;           // URL to uploaded logo
    salonName: string;
    theme: {
      primary: string;      // Hex color
      secondary: string;    // Hex color
      accent: string;       // Hex color
      font: string;         // Font family ID
    }
  }
}
\`\`\`

---

## User Experience Flow

### Admin Experience
1. Navigate to **Settings > Appearance**
2. Upload logo and enter salon name
3. Choose preset theme OR customize colors
4. Select typography
5. See **live preview** in sidebar
6. Click "Save Changes"
7. ✨ Entire platform updates with new branding

### Staff Experience
- See salon logo and colors throughout platform
- Only notice "Powered by SIS" in footer (very subtle)
- Platform feels like it was built specifically for their salon

### Client Experience
- Booking page shows salon logo and branding
- Emails use salon colors and logo
- "Powered by SIS" appears only in footer (builds trust)
- Receipts show salon branding exclusively

---

## Marketing Benefits

### For Salons
✅ Professional, branded experience
✅ Reinforces salon identity to clients
✅ No tech expertise needed
✅ Makes expensive custom software unnecessary

### For SIS Platform
✅ "Powered by SIS" badge builds brand recognition
✅ Salons recommend SIS to other salons
✅ Trust signal for new prospects
✅ Differentiator from competitors

---

## Best Practices

### DO:
✅ Allow complete color customization
✅ Provide attractive preset themes
✅ Show live preview of changes
✅ Make logo upload simple and clear
✅ Support common image formats (PNG, SVG, JPG)
✅ Keep SIS branding subtle but present

### DON'T:
❌ Force SIS branding in client-facing areas
❌ Make customization too complex
❌ Charge extra for basic branding features
❌ Remove platform attribution entirely (builds trust)
❌ Allow branding that breaks usability

---

## Competitive Advantages

1. **Instant Customization** - Changes apply immediately (no dev needed)
2. **Professional Presets** - Beautiful themes out of the box
3. **Live Preview** - See changes before saving
4. **No Technical Skills Required** - Point and click interface
5. **Balanced Branding** - Salon identity + platform credibility

---

## Future Considerations

### White-Label Plus (Premium Tier)
- Custom domain mapping
- Remove all SIS branding
- Custom email templates
- API access for deeper customizations
- Dedicated support

### Enterprise Features
- Multi-brand management (salon chains)
- Region-specific branding
- A/B testing different themes
- Brand compliance enforcement

---

## Conclusion

The dual-branding approach gives salons a professional, branded experience while maintaining SIS platform identity. This creates a win-win:

- **Salons** get a custom-looking platform without custom development costs
- **SIS** builds brand recognition through attribution and word-of-mouth

**Key Principle:** The salon is the hero, SIS is the trusted partner in the background.

---

**Access the Appearance Settings:**
Settings > Appearance (already in your navigation!)
