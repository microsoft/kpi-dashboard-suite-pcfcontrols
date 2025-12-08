# Circular KPI Card Control

A professional circular progress KPI card designed to replicate the look and feel of Salesforce dashboard widgets for D365 Sales.

## 🎯 Features

- **Circular Progress Visualization**: Animated SVG progress circles with smooth transitions
- **Salesforce-Style Design**: Clean, professional appearance matching Salesforce dashboard aesthetics  
- **Activity Breakdown**: Optional colored activity indicators below the main KPI
- **Multiple Data Formats**: Support for numbers, currency, and percentage displays
- **Flexible Progress Calculation**: Auto-calculate from current/target or use direct percentage
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Customizable Colors**: Configure primary colors, backgrounds, and activity indicators
- **Professional Typography**: Uses system fonts for clean, readable display

## 🔧 Configuration Properties

### Main Data Properties
| Property | Type | Description | Example |
|----------|------|-------------|---------|
| **Card Title** | Text | Main title displayed at top | "Close Deals" |
| **Current Value** | Number/Currency | Value shown in center | 4800000 |
| **Target Value** | Number/Currency | Target for progress calculation | 6000000 |
| **Progress Percentage** | Number | Override percentage (0-100) | 75.5 |
| **Display Format** | Enum | Value format | Currency, Number, Percentage |

### Activity Breakdown Properties
| Property | Type | Description | Example |
|----------|------|-------------|---------|
| **Activity Type 1** | Text | First activity label | "Open" |
| **Activity Count 1** | Number | First activity count | 10 |
| **Activity Color 1** | Text | First activity color | "#4CAF50" |
| **Activity Type 2** | Text | Second activity label | "Won" |
| **Activity Count 2** | Number | Second activity count | 5 |
| **Activity Color 2** | Text | Second activity color | "#2196F3" |

### Styling Properties
| Property | Type | Description | Default |
|----------|------|-------------|---------|
| **Card Height** | Number | Minimum card height (px) | 280 |
| **Primary Color** | Text | Progress circle color | "#1976D2" |
| **Background Color** | Text | Card background color | "#FFFFFF" |
| **Show Activity Breakdown** | Yes/No | Display activity section | Yes |

## 🎨 Salesforce-Style Examples

### Close Deals Card
```
Card Title: "Close Deals" 
Current Value: 4800000 (Currency format)
Target Value: 6000000
Activity 1: "Open" - 10 (Green)
Activity 2: "Won" - 0 (Blue)
Result: $4.8M displayed with 80% progress circle
```

### Build Pipeline Card  
```
Card Title: "Build Pipeline"
Current Value: 79 (Number format) 
Activity 1: "Upcoming Activity" - 0 (Green)
Activity 2: "Past Activity" - 0 (Red)
Result: 79 leads displayed with appropriate progress
```

### Plan My Accounts Card
```
Card Title: "Plan My Accounts"
Current Value: 26 (Number format)
Activity 1: "Upcoming Activity" - 0 (Green)  
Activity 2: "No Activity" - 19 (Red)
Result: 26 accounts with activity breakdown
```

## 📱 Responsive Behavior

- **Desktop (1200px+)**: Full-size circular progress (120px diameter)
- **Tablet (768px-1199px)**: Proportional scaling with maintained readability
- **Mobile (≤767px)**: Compact layout (100px diameter) with stacked activity items

## 🛠️ Implementation Details

### Files Structure
```
CircularKpiCard/
├── index.ts                     # Main TypeScript logic
├── css/CircularKpiCard.css      # Salesforce-inspired styling
├── strings/CircularKpiCard.1033.resx  # Localization
└── ControlManifest.Input.xml    # PCF manifest
```

### Key CSS Classes
- `.circular-kpi-card` - Main card container with Salesforce styling
- `.progress-circle` - SVG circular progress indicator
- `.center-value` - Central value display area
- `.activity-breakdown` - Activity indicators section
- `.theme-*` - Color theme variations

### Progress Animation
The control uses SVG `stroke-dasharray` animation for smooth progress transitions, providing the professional feel of modern dashboard widgets.

## 🎯 Perfect Use Cases

### Sales Dashboard Scenarios
- **Revenue Tracking**: Display current revenue vs targets with visual progress
- **Pipeline Management**: Show lead/opportunity counts with activity breakdowns  
- **Goal Achievement**: Track any numeric KPI with percentage completion
- **Activity Monitoring**: Communication stats, task completion, meeting counts

### Salesforce Migration
- **Direct Replacement**: Seamlessly replace Salesforce circular KPI widgets
- **Consistent Experience**: Maintain familiar user interface patterns
- **Enhanced Functionality**: Add D365-specific data and calculations

## 🔍 Troubleshooting

**Progress circle not updating?**
- Verify Current Value and Target Value are numeric
- Check Progress Percentage is between 0-100
- Ensure field bindings are correct

**Activity breakdown not showing?**
- Confirm "Show Activity Breakdown" is enabled
- Verify Activity Type and Count properties are set
- Check Activity Color values are valid hex colors

**Styling issues?**
- Publish all customizations after changes
- Clear browser cache (Ctrl+F5)
- Verify Primary Color and Background Color are valid hex values

## 📊 Version History

### v1.0.0 (Current)
- ✅ Initial release with Salesforce-style design
- ✅ Circular progress visualization with SVG animation
- ✅ Activity breakdown with colored indicators
- ✅ Multiple data formats (number, currency, percentage)
- ✅ Responsive design for all devices
- ✅ Professional typography and hover effects

## 🚀 Future Enhancements

- **Click Actions**: Navigate to related records or views
- **Real-time Updates**: Live data refresh capabilities  
- **Additional Activity Items**: Support for 3+ activity breakdowns
- **Custom Icons**: Configurable icons for different KPI types
- **Data Drill-through**: Click to view detailed reports

---

*This control brings the professional, clean aesthetic of Salesforce dashboards to your D365 Sales environment, providing a familiar and powerful KPI visualization experience.*