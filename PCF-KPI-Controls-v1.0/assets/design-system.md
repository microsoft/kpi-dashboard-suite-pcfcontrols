# Asset Library - PCF KPI Controls

Visual assets, branding materials, and design resources for the PCF KPI Controls project.

## 🎨 Brand Colors

### Primary Color Palette
```css
/* Microsoft Fluent Design Colors */
:root {
  --primary-blue: #0078D4;      /* Microsoft Blue */
  --primary-green: #107C10;     /* Success Green */
  --primary-orange: #FF8C00;    /* Warning Orange */
  --primary-red: #D13438;       /* Error Red */
  --primary-purple: #8764B8;    /* Accent Purple */
}
```

### Secondary Color Palette
```css
:root {
  --light-gray: #F3F2F1;       /* Background Gray */
  --medium-gray: #EDEBE9;      /* Border Gray */
  --dark-gray: #323130;        /* Text Dark */
  --text-gray: #605E5C;        /* Text Secondary */
  --white: #FFFFFF;            /* Pure White */
}
```

### Status Colors
```css
:root {
  --success: #107C10;          /* Achievement/Positive */
  --warning: #FF8C00;          /* Caution/Neutral */
  --error: #D13438;            /* Failure/Negative */
  --info: #0078D4;             /* Information/Active */
  --neutral: #605E5C;          /* Default/Inactive */
}
```

## 📊 Control Icons

### Circular KPI Card Icon
```svg
<!-- SVG icon for Circular KPI Card -->
<svg width="48" height="48" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <circle cx="24" cy="24" r="20" fill="none" stroke="#F3F2F1" stroke-width="3"/>
  <circle cx="24" cy="24" r="20" fill="none" stroke="#0078D4" stroke-width="3" 
          stroke-dasharray="75.4" stroke-dashoffset="18.85" 
          transform="rotate(-90 24 24)" stroke-linecap="round"/>
  <text x="24" y="28" font-family="Segoe UI" font-size="12" font-weight="600" 
        text-anchor="middle" fill="#323130">75%</text>
</svg>
```

### Triple KPI Card Icon  
```svg
<!-- SVG icon for Triple KPI Card -->
<svg width="48" height="32" viewBox="0 0 48 32" xmlns="http://www.w3.org/2000/svg">
  <rect x="2" y="2" width="12" height="28" rx="2" fill="#0078D4"/>
  <rect x="18" y="6" width="12" height="24" rx="2" fill="#107C10"/>
  <rect x="34" y="10" width="12" height="20" rx="2" fill="#FF8C00"/>
  <text x="8" y="18" font-family="Segoe UI" font-size="8" font-weight="600" 
        text-anchor="middle" fill="#FFFFFF">A</text>
  <text x="24" y="20" font-family="Segoe UI" font-size="8" font-weight="600" 
        text-anchor="middle" fill="#FFFFFF">B</text>
  <text x="40" y="22" font-family="Segoe UI" font-size="8" font-weight="600" 
        text-anchor="middle" fill="#FFFFFF">C</text>
</svg>
```

### KPI Stat Control Icon
```svg
<!-- SVG icon for KPI Stat Control -->
<svg width="48" height="24" viewBox="0 0 48 24" xmlns="http://www.w3.org/2000/svg">
  <text x="2" y="16" font-family="Segoe UI" font-size="14" font-weight="700" 
        fill="#323130">1.2K</text>
  <polygon points="32,8 36,4 40,8" fill="#107C10"/>
  <text x="42" y="16" font-family="Segoe UI" font-size="10" fill="#605E5C">+15%</text>
</svg>
```

## 🖼️ Control Previews

### Dashboard Layout Preview
```
┌─────────────────────────────────────────────┐
│  📊 Sales Performance Dashboard             │
├─────────────────────────────────────────────┤
│                                             │
│    ●●●●●●○○○○  │  📞 125  📧 89   🤝 23   │
│    Revenue 75%  │  Calls   Emails  Meetings │
│    $1.2M/$1.6M  │  Weekly Activity Summary  │
│                                             │
│  📈 Conversion Rate: 15.3% ↗ +2.1%         │
│                                             │
└─────────────────────────────────────────────┘
```

### Mobile Layout Preview
```
┌─────────────────┐
│ Mobile Dashboard│
├─────────────────┤
│   ●●●●●●○○○○   │
│   Revenue 75%   │
│   $1.2M/$1.6M   │
├─────────────────┤
│  📞 Calls: 125  │
│  📧 Emails: 89  │
│  🤝 Meetings: 23│
├─────────────────┤
│  📈 Conv: 15.3% │
│      ↗ +2.1%   │
└─────────────────┘
```

## 🎯 Usage Examples

### Color Coding by Performance
```css
/* Performance-based color coding */
.excellent-performance {
  --primary-color: #107C10; /* Green */
}

.good-performance {
  --primary-color: #FF8C00; /* Orange */
}

.needs-improvement {
  --primary-color: #D13438; /* Red */
}
```

### Size Variants
```css
/* Size variations for different use cases */
.kpi-large {
  width: 300px;
  height: 300px;
  font-size: 28px;
}

.kpi-medium {
  width: 200px;
  height: 200px;
  font-size: 20px;
}

.kpi-small {
  width: 150px;
  height: 150px;
  font-size: 16px;
}

.kpi-compact {
  width: 120px;
  height: 120px;
  font-size: 14px;
}
```

## 📐 Design Specifications

### Typography Scale
```css
/* Segoe UI font family hierarchy */
.title-large {
  font-family: 'Segoe UI', sans-serif;
  font-size: 24px;
  font-weight: 600;
  line-height: 1.2;
}

.title-medium {
  font-family: 'Segoe UI', sans-serif;
  font-size: 18px;
  font-weight: 600;
  line-height: 1.3;
}

.title-small {
  font-family: 'Segoe UI', sans-serif;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
}

.body-large {
  font-family: 'Segoe UI', sans-serif;
  font-size: 16px;
  font-weight: 400;
  line-height: 1.5;
}

.body-medium {
  font-family: 'Segoe UI', sans-serif;
  font-size: 14px;
  font-weight: 400;
  line-height: 1.5;
}

.caption {
  font-family: 'Segoe UI', sans-serif;
  font-size: 12px;
  font-weight: 400;
  line-height: 1.4;
}
```

### Spacing System
```css
/* Consistent spacing scale */
:root {
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 12px;
  --space-lg: 16px;
  --space-xl: 24px;
  --space-xxl: 32px;
}
```

### Border Radius Scale
```css
/* Border radius system */
:root {
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-circle: 50%;
}
```

### Shadow System
```css
/* Elevation shadows */
:root {
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.1);
  --shadow-md: 0 2px 8px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 4px 16px rgba(0, 0, 0, 0.12);
  --shadow-xl: 0 8px 32px rgba(0, 0, 0, 0.15);
}
```

## 🎨 Theme Variations

### Light Theme (Default)
```css
.theme-light {
  --background: #FFFFFF;
  --surface: #F3F2F1;
  --text-primary: #323130;
  --text-secondary: #605E5C;
  --border: #EDEBE9;
}
```

### Dark Theme
```css
.theme-dark {
  --background: #1F1F1F;
  --surface: #2D2D30;
  --text-primary: #FFFFFF;
  --text-secondary: #CCCCCC;
  --border: #3C3C3C;
}
```

### High Contrast Theme
```css
.theme-high-contrast {
  --background: #000000;
  --surface: #000000;
  --text-primary: #FFFFFF;
  --text-secondary: #FFFF00;
  --border: #FFFFFF;
  --primary-color: #FFFF00;
}
```

## 📱 Responsive Breakpoints

### Screen Size Guidelines
```css
/* Responsive breakpoints */
:root {
  --mobile: 480px;
  --tablet: 768px;
  --desktop: 1024px;
  --wide: 1440px;
}

/* Media queries */
@media (max-width: 480px) {
  /* Mobile styles */
}

@media (min-width: 481px) and (max-width: 768px) {
  /* Tablet styles */
}

@media (min-width: 769px) {
  /* Desktop styles */
}
```

## 🔧 Animation Specifications

### Easing Functions
```css
/* Custom easing curves */
:root {
  --ease-in: cubic-bezier(0.4, 0, 1, 1);
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
}
```

### Animation Durations
```css
/* Standard animation durations */
:root {
  --duration-fast: 150ms;
  --duration-normal: 300ms;
  --duration-slow: 500ms;
  --duration-progress: 1000ms;
}
```

## 📊 Accessibility Guidelines

### Color Contrast Ratios
```css
/* WCAG 2.1 AA compliant color combinations */
.accessible-text {
  color: #323130; /* 4.5:1 ratio on white */
  background: #FFFFFF;
}

.accessible-link {
  color: #0078D4; /* 4.5:1 ratio on white */
}

.accessible-success {
  color: #107C10; /* 4.5:1 ratio on white */
}
```

### Focus States
```css
/* Keyboard navigation focus indicators */
.focusable:focus {
  outline: 2px solid #0078D4;
  outline-offset: 2px;
  border-radius: 4px;
}
```

---

**🎨 Design Tokens Library**  
**All assets follow Microsoft Fluent Design principles**  
**Optimized for accessibility and responsive design**  
**Consistent with Power Platform visual language**