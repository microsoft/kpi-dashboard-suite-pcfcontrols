# KPI Stat Control

A professional single-metric display control for PowerApps model-driven applications.

## 🎯 Features

- **Multiple Formats**: Currency, Number, Percentage
- **Custom Gradients**: Set your own start/end colors
- **Background Styles**: Gradient, White, Clear
- **Color Themes**: Blue, Green, Orange, Purple, Red
- **Trend Indicators**: Show trend values with formatting
- **Responsive Design**: Works on all screen sizes

## 🔧 Configuration Properties

| Property | Type | Description | Example |
|----------|------|-------------|---------|
| **KPI Value** | Number/Currency | Main value to display | 25000 |
| **KPI Label** | Text | Label shown above value | "Total Revenue" |
| **Format Type** | Enum | Display format | Currency, Number, Percentage |
| **Show Trend** | Boolean | Enable trend indicator | true |
| **Trend Value** | Number | Trend value to display | 15.5 |
| **Custom Color** | Text | Color theme | "blue", "green", "#FF5722" |
| **Background Style** | Enum | Background appearance | Gradient, White, Clear |
| **Gradient Start Color** | Text | Custom gradient start | "#FF5722" |
| **Gradient End Color** | Text | Custom gradient end | "#2196F3" |

## 🎨 Styling Examples

### Currency Display
- **KPI Value**: `25000`
- **Format Type**: `Currency`
- **Result**: `$25,000.00`

### Custom Gradient
- **Background Style**: `Gradient`
- **Gradient Start Color**: `#FF5722` (Orange)
- **Gradient End Color**: `#2196F3` (Blue)
- **Result**: Beautiful orange to blue gradient

### Clean White Theme
- **Background Style**: `White`
- **Custom Color**: `blue`
- **Result**: White background with blue text

## 📱 Responsive Behavior

- **Desktop**: Full-size display with hover effects
- **Tablet**: Scales proportionally
- **Mobile**: Compact layout with touch-friendly sizing

## 🛠️ Implementation Details

### Files
- `index.ts` - Main TypeScript logic
- `css/KpiStatControl.css` - Styling and animations
- `strings/KpiStatControl.1033.resx` - Localization strings
- `ControlManifest.Input.xml` - PCF manifest

### Key Classes
- `.kpi-container` - Main wrapper
- `.kpi-value` - Value display
- `.kpi-label` - Label text
- `.custom-{color}` - Color themes
- `.bg-{style}` - Background variants

## 🎯 Use Cases

- **Revenue Displays**: Show total sales, revenue metrics
- **Performance KPIs**: Conversion rates, success metrics  
- **Dashboard Headers**: Key metric highlights
- **Report Summaries**: Important totals and percentages

## 🔍 Troubleshooting

**Value not displaying?**
- Check field binding in KPI Value property
- Verify field contains numeric data
- Check browser console for errors

**Styling not working?**
- Publish all customizations
- Hard refresh browser (Ctrl+F5)
- Remove and re-add control to form

**Currency not formatting correctly?**
- Ensure Format Type is set to "Currency"
- Check that KPI Value field contains numeric data
- Verify browser locale settings

## 📊 Version History

### v2.1.0 (Current)
- ✅ Custom gradient colors
- ✅ Enhanced background options
- ✅ Improved responsive design

### v2.0.0
- ✅ Background style options
- ✅ Multiple color themes
- ✅ Better namespace organization

### v1.0.0
- ✅ Initial release
- ✅ Basic KPI display functionality