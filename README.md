# Net Dollar Retention (NDR) Calculator

A lightweight, self-contained, embeddable calculator for measuring Net Dollar Retention (NDR) - a critical SaaS metric that measures revenue retention and growth from existing customers.

![Tech Stack](https://img.shields.io/badge/Tech-Vanilla_JS-yellow)
![Dependencies](https://img.shields.io/badge/Dependencies-Zero-green)
![License](https://img.shields.io/badge/License-MIT-blue)

## 📊 What is Net Dollar Retention?

Net Dollar Retention (NDR) measures the percentage of recurring revenue retained from existing customers over a specific period, including expansions, contractions, and churn.

**Formula:**
```
NDR = ((Starting MRR + Expansion Revenue - Contraction Revenue - Churn Revenue) / Starting MRR) × 100
```

**Where:**
- **Starting MRR**: Monthly recurring revenue at the start of the period
- **Expansion Revenue**: Additional revenue from upgrades and upsells
- **Contraction Revenue**: Revenue lost from downgrades
- **Churn Revenue**: Revenue lost from cancellations

## 🎯 Features

### Core Functionality
- ✅ **Real-time Calculation** - Results update as you type
- ✅ **Multi-Currency Support** - 11 currencies (EUR, USD, GBP, JPY, CAD, AUD, CHF, CNY, INR, BRL, ZAR)
- ✅ **Comprehensive Validation** - Prevents invalid inputs and division by zero
- ✅ **Color-Coded Results** - Visual interpretation (Excellent, Good, Warning, Critical)
- ✅ **Informative Messages** - Clear guidance on what your NDR means

### Design & Accessibility
- ✅ **Light Minimalistic Theme** - Clean, professional appearance
- ✅ **Fully Responsive** - Works on mobile, tablet, and desktop
- ✅ **WCAG 2.1 AA Compliant** - Screen reader friendly, keyboard navigable
- ✅ **Touch-Friendly** - 48px minimum touch targets
- ✅ **Reduced Motion Support** - Respects user preferences
- ✅ **High Contrast Mode** - Enhanced readability

### Technical
- ✅ **Zero Dependencies** - Pure vanilla JavaScript
- ✅ **WordPress Ready** - Single-file embed version included
- ✅ **Lightweight** - < 15KB total (HTML + CSS + JS)
- ✅ **Modern Browser Support** - Works in all modern browsers
- ✅ **Scoped CSS** - No style conflicts with existing websites

## 📦 Files Included

```
net-dollar-retention/
├── index.html              # Standalone demo page
├── styles.css              # Light minimalistic theme styles
├── script.js               # Calculation logic and validation
├── wordpress-embed.html    # Single-file WordPress version
└── README.md               # This documentation
```

## 🚀 Quick Start

### Option 1: Standalone Demo Page

1. Open `index.html` in your web browser
2. Enter your MRR metrics
3. See your NDR calculated in real-time

### Option 2: Embed in Your Website

**HTML Method:**
```html
<!-- Add to your webpage -->
<link rel="stylesheet" href="styles.css">
<div id="ndr-calculator-wrapper"></div>
<script src="script.js"></script>
```

Then copy the calculator HTML structure from `index.html` (lines with `<section class="ndr-calc-container">...</section>`).

### Option 3: WordPress Custom HTML Block

1. In WordPress, add a **Custom HTML block**
2. Copy the **entire contents** of `wordpress-embed.html`
3. Paste into the Custom HTML block
4. Publish or update your page

The calculator is now fully functional on your WordPress site!

## 🎨 Interpretation Scale

The calculator automatically color-codes results:

| NDR Range | Level | Color | Interpretation |
|-----------|-------|-------|----------------|
| ≥ 120% | **Excellent** | 🟢 Green | Hypergrowth - Existing customers driving significant expansion |
| 100-119% | **Good** | 🟢 Green | Positive growth - Retaining and growing revenue |
| 80-99% | **Warning** | 🟡 Orange | Declining revenue - Focus on reducing churn |
| < 80% | **Critical** | 🔴 Red | Significant loss - Immediate action needed |

## 📖 Example Calculations

### Example 1: Healthy Growth
```
Starting MRR:        €10,000
Expansion Revenue:   €2,000
Contraction Revenue: €500
Churn Revenue:       €500

NDR = ((10,000 + 2,000 - 500 - 500) / 10,000) × 100
NDR = 110% ✅ Good
```

### Example 2: Hypergrowth
```
Starting MRR:        $50,000
Expansion Revenue:   $15,000
Contraction Revenue: $1,000
Churn Revenue:       $2,000

NDR = ((50,000 + 15,000 - 1,000 - 2,000) / 50,000) × 100
NDR = 124% 🚀 Excellent
```

### Example 3: Revenue Decline
```
Starting MRR:        £20,000
Expansion Revenue:   £1,500
Contraction Revenue: £3,000
Churn Revenue:       £4,000

NDR = ((20,000 + 1,500 - 3,000 - 4,000) / 20,000) × 100
NDR = 72.5% ⚠️ Critical
```

### Example 4: Perfect Retention
```
Starting MRR:        ¥100,000
Expansion Revenue:   ¥0
Contraction Revenue: ¥0
Churn Revenue:       ¥0

NDR = ((100,000 + 0 - 0 - 0) / 100,000) × 100
NDR = 100% ✅ Good
```

## 🎨 Customization Guide

### Change Colors

Edit the CSS variables in `styles.css`:

```css
:root {
    --accent-blue: #4a90e2;      /* Primary accent color */
    --success-green: #28a745;    /* Excellent/Good results */
    --warning-orange: #fd7e14;   /* Warning results */
    --error-red: #dc3545;        /* Critical results */
    --bg-white: #ffffff;         /* Card background */
    --bg-light: #f8f9fa;         /* Input backgrounds */
}
```

### Change Default Currency

In `index.html`, change the `selected` attribute:

```html
<option value="USD" selected>$ USD - US Dollar</option>
```

Or in `script.js`, change the initial state:

```javascript
const state = {
    currency: 'USD',  // Change default currency
    // ...
};
```

### Adjust Size

Modify the max-width variable in `styles.css`:

```css
:root {
    --max-width: 640px;  /* Change to your preferred width */
}
```

### Add More Currencies

In `script.js`, add to the CURRENCIES object:

```javascript
const CURRENCIES = {
    // ... existing currencies
    SEK: { symbol: 'kr', name: 'Swedish Krona', position: 'suffix' },
    // Add more as needed
};
```

Then add the option in both `index.html` and `wordpress-embed.html`:

```html
<option value="SEK">kr SEK - Swedish Krona</option>
```

## ♿ Accessibility Features

- **Semantic HTML5** - Proper structure with `<section>`, `<label>`, `<details>`
- **ARIA Labels** - All interactive elements properly labeled
- **ARIA Live Regions** - Screen readers announce results and errors
- **Keyboard Navigation** - Full keyboard support (Tab, Enter, Arrow keys)
- **Focus Indicators** - Clear visual focus states
- **Color + Text** - Never relies on color alone for information
- **Touch Targets** - Minimum 48px for mobile users
- **Reduced Motion** - Respects `prefers-reduced-motion` preference
- **High Contrast** - Enhanced borders and text in high contrast mode

## 🌐 Browser Support

- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Opera 76+
- ✅ Mobile browsers (iOS Safari, Chrome Android)

**IE11 Not Supported** - Uses modern CSS Grid and ES6 JavaScript

## 📱 Responsive Breakpoints

- **Mobile**: < 768px - Single column, touch-optimized
- **Tablet**: 768px - 1023px - Two-column grid for inputs
- **Desktop**: 1024px+ - Full features with larger text

## 🔧 Technical Details

### No External Dependencies

This calculator uses:
- Pure vanilla JavaScript (ES6+)
- Native CSS (Grid, Flexbox, Custom Properties)
- No jQuery, no Bootstrap, no CDN resources

### Scoped Class Names

All CSS classes use the `ndr-calc-` prefix to prevent conflicts:
- `.ndr-calc-container`
- `.ndr-calc-input`
- `.ndr-calc-result`
- etc.

### IIFE Pattern

JavaScript is wrapped in an Immediately Invoked Function Expression to prevent global scope pollution:

```javascript
(function() {
    'use strict';
    // All code here is isolated
})();
```

## 🧪 Testing Checklist

### Manual Testing Scenarios

1. **Basic Calculation**
   - Input: 10000, 2000, 500, 500
   - Expected: 110% (Good)

2. **Zero Starting MRR**
   - Input: 0, 1000, 0, 0
   - Expected: Error "Starting MRR must be greater than 0"

3. **Negative Values**
   - Input: 10000, -500, 0, 0
   - Expected: Error "values cannot be negative"

4. **Empty Fields**
   - Input: Leave any field empty
   - Expected: Error "Please fill in all fields"

5. **Non-Numeric Input**
   - Input: "abc" in any field
   - Expected: Error "valid numbers"

6. **Decimal Values**
   - Input: 10000.50, 2000.25, 500.10, 500.15
   - Expected: Calculated NDR (should work)

7. **Large Numbers**
   - Input: 1000000, 200000, 50000, 50000
   - Expected: Formatted with commas

8. **Currency Change**
   - Change currency selector
   - Expected: Updates display (if shown in results)

## 🐛 Troubleshooting

### Calculator Doesn't Appear

**Issue**: Widget not showing on WordPress
- **Solution**: Ensure you copied the entire `wordpress-embed.html` contents
- Check browser console for JavaScript errors
- Verify Custom HTML block is published

### Calculation Not Updating

**Issue**: Results don't change when typing
- **Solution**: Check that JavaScript is enabled
- Verify no console errors
- Test in a different browser

### Styles Look Wrong

**Issue**: Calculator styling is broken
- **Solution**: Check if theme CSS is overriding
- Increase specificity if needed: `.ndr-calc-container.ndr-calc-container`
- Use the WordPress embed version (styles are inline)

### Mobile Display Issues

**Issue**: Calculator too wide on mobile
- **Solution**: Ensure `<meta name="viewport">` tag is present
- Check parent container doesn't have fixed width
- Try the WordPress embed version

## 📄 License

MIT License - Feel free to use, modify, and distribute.

## 🤝 Contributing

This is a standalone widget. To customize:

1. Modify the source files (`index.html`, `styles.css`, `script.js`)
2. Test your changes in `index.html`
3. Regenerate `wordpress-embed.html` by inlining your changes

## 📞 Support

For issues or questions:
- Review the **Troubleshooting** section above
- Check the **Example Calculations** for validation
- Inspect browser console for errors

## 🎓 Learn More About NDR

Net Dollar Retention is a crucial metric for SaaS businesses:

- **> 100%**: Your existing customers are growing in value
- **= 100%**: Perfect retention with no growth or decline
- **< 100%**: Losing revenue from existing customers

Top SaaS companies often maintain NDR above 120%, indicating strong product-market fit and customer success.

---

**Built with ❤️ using vanilla HTML, CSS, and JavaScript**

Zero dependencies • WordPress ready • Production quality
