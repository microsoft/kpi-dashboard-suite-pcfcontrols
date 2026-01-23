# KPI Dashboard Suite for PowerApps

A comprehensive collection of modern PowerApps Component Framework (PCF) controls for building professional KPI dashboards. This suite contains **5 professional PCF controls** for PowerApps, designed to create stunning KPI dashboards with consistent styling and enhanced functionality.

## 🎯 Controls Included

### 1. **Single Value KPI Card** 
Single metric display with trend indicators, perfect for revenue and key metrics.

### 2. **Comm Summary KPI**
Communication dashboard showing phone calls, emails, and meetings in a unified card.

### 3. **Engagement Scorecard** 
Calculate and display engagement scores from multiple input metrics with configurable calculation methods.

### 4. **Opportunity Summary KPI** - Track won/lost/open opportunities with win rate calculation
5. **Pipeline Attainment** - Goal achievement tracking with attainment percentage and detailed metrics
Opportunity pipeline overview showing won, lost, and open opportunities with configurable time periods.

## ✨ Suite Features

🎯 **Multiple Control Types**
- **Individual KPIs**: Single metric displays with trend analysis
- **Multi-Metric Cards**: Three KPIs in unified layouts
- **Calculated Scorecards**: Dynamic scoring from multiple inputs

📊 **Rich Data Visualization**
- **Format Support**: Numbers, Currency, Percentage with locale awareness
- **Trend Indicators**: Visual arrows (▲▼●) with percentage change
- **Color Coding**: Smart color themes based on performance

🎨 **Professional Design**
- **Modern Styling**: Gradient backgrounds with hover effects
- **Responsive Layout**: Adapts to different screen sizes
- **Theme System**: Pre-built color schemes (Red, Green, Blue, Orange, Purple)
- **Card-Based UI**: Clean, professional appearance

⚡ **Advanced Functionality**
- **Calculated Metrics**: Weighted averages, simple averages, and sum calculations
- **Real-Time Updates**: Dynamic recalculation of scores and trends
- **Performance Optimized**: Lightweight TypeScript implementation
- **Error Handling**: Graceful handling of missing or invalid data

## 🎉 What's New in v5.2.4

- **Ultra-Compact Design**: Reduced minimum height from 240px to 150px across ALL controls for maximum dashboard density
- **Space-Efficient Layouts**: More content fits on screen with compact 150px card heights while maintaining readability
- **Flexible Period Labels**: Pipeline Attainment supports both bound field OR static text for period labels (e.g., "Annual Goal", "Q4 Target")
- **Enhanced Field Type Support**: Pipeline Attainment works with Currency, Decimal, Number, and FP field types
- **Dual Input Options**: Choose between binding to a field OR entering static text for both Goal Amount and Period Label
- **Perfect Dashboard Alignment**: Cards line up consistently with optimized space utilization

## 🔧 Control Properties

### Single Value KPI Card
| Property | Type | Required | Description |
|----------|------|----------|-------------|
| **KPI Value** | Number/Currency/Decimal | ✅ | The main numeric value to display |
| **KPI Label** | Single Line Text | ❌ | Text label shown above the value |
| **Format Type** | Choice (Number/Currency/Percentage) | ❌ | How to format the numeric value |
| **Show Trend** | Yes/No | ❌ | Whether to display trend indicators |
| **Trend Value** | Number/Currency/Decimal | ❌ | Previous value for trend comparison |
| **Custom Color** | Single Line Text | ❌ | Color theme: red, green, blue, orange, purple |
| **Card Height** | Number | ❌ | Height in pixels (default: 150) |

### Comm Summary KPI
| Property | Type | Required | Description |
|----------|------|----------|-------------|
| **Phone Calls Value** | Number/Currency/Decimal | ✅ | Number of phone calls |
| **Phone Calls Label** | Single Line Text | ❌ | Label for phone calls metric |
| **Emails Value** | Number/Currency/Decimal | ✅ | Number of emails |
| **Emails Label** | Single Line Text | ❌ | Label for emails metric |
| **Meetings Value** | Number/Currency/Decimal | ✅ | Number of meetings |
| **Meetings Label** | Single Line Text | ❌ | Label for meetings metric |
| **Card Title** | Single Line Text | ❌ | Title for the communication card |
| **Accent Color** | Single Line Text | ❌ | Color theme for the card |
| **Card Height** | Number | ❌ | Height in pixels (default: 150) |

### Opportunity Summary KPI ✨ *NEW*
| Property | Type | Required | Description |
|----------|------|----------|-------------|
| **Won Opportunities** | Number/Currency/Decimal | ✅ | Number of won opportunities |
| **Lost Opportunities** | Number/Currency/Decimal | ✅ | Number of lost opportunities |
| **Open Opportunities** | Number/Currency/Decimal | ✅ | Number of open opportunities |
| **Won Label** | Single Line Text | ❌ | Label for won opportunities (default: "WON OPPS") |
| **Lost Label** | Single Line Text | ❌ | Label for lost opportunities (default: "LOST OPPS") |
| **Open Label** | Single Line Text | ❌ | Label for open opportunities (default: "OPEN OPPS") |
| **Card Title** | Single Line Text | ❌ | Title for the card (default: "Opportunity Summary") |
| **Time Period Label** | Single Line Text | ❌ | Time period description (default: "Last 12 Months") |
| **Color Theme** | Single Line Text | ❌ | Color theme (red, blue, green, orange, purple) |
| **Card Height** | Number | ❌ | Height in pixels (default: 150) |

### Pipeline Attainment ✨ *ENHANCED in v5.2.4*
| Property | Type | Required | Description |
|----------|------|----------|-------------|
| **Goal Amount** | Number/Currency/Decimal | ❌ | The target goal amount for the period (bind to field, or leave empty to use static value) |
| **Static Goal Amount** | Decimal | ❌ | Enter a static goal amount value (used when Goal Amount field is not bound) |
| **Revenue Amount** | Number/Currency/Decimal | ✅ | The actual revenue amount achieved in the period |
| **Period Label** | Single Line Text | ❌ | Label from a bound field describing the time period (e.g., Q4 2024, Monthly, etc.) |
| **Static Period Label** | Single Line Text | ❌ | Enter static text for the period label (e.g., "Annual Goal", "Q4 Target"). Used when Period Label field is not bound. |
| **Theme Color** | Choice | ❌ | Choose a predefined color theme (Blue/Green/Red/Orange/Purple/Custom) |
| **Custom Color** | Single Line Text | ❌ | Custom hex color code when using Custom theme (e.g., #FF5733) |
| **Card Height (px)** | Whole Number | ❌ | Set custom height for the card in pixels (default: 150px) |

### Engagement Scorecard
| Property | Type | Required | Description |
|----------|------|----------|-------------|
| **Metric 1** | Number/Decimal | ✅ | First engagement metric |
| **Metric 1 Label** | Single Line Text | ❌ | Label for first metric |
| **Metric 2** | Number/Decimal | ✅ | Second engagement metric |
| **Metric 2 Label** | Single Line Text | ❌ | Label for second metric |
| **Metric 3** | Number/Decimal | ✅ | Third engagement metric |
| **Metric 3 Label** | Single Line Text | ❌ | Label for third metric |
| **Calculation Method** | Choice (Weighted/Average/Sum) | ❌ | How to calculate the score |
| **Metric 1 Weight** | Number | ❌ | Weight for weighted calculation |
| **Metric 2 Weight** | Number | ❌ | Weight for weighted calculation |
| **Metric 3 Weight** | Number | ❌ | Weight for weighted calculation |
| **Custom Color** | Single Line Text | ❌ | Color theme for the scorecard |

## Installation

### Prerequisites
- Node.js (v18 or later)
- PowerApps CLI (pac CLI)
- Visual Studio Code (recommended)

### Build from Source

1. **Clone or download this project**
2. **Install dependencies**:
   ```cmd
   npm install
   ```

3. **Build the control**:
   ```cmd
   npm run rebuild
   ```

4. **Start development server** (optional):
   ```cmd
   npm run start
   ```

### Deployment

**Ready-to-Install Package Available!** 📦

The complete KPI Dashboard Suite has been pre-packaged for easy installation:

- **Complete Suite**: `Solution\bin\Debug\KPI_Dashboard_Suite_v5_2_4_Unmanaged.zip` (unmanaged)
  - Includes all five controls: Single Value KPI Card, Comm Summary KPI, Engagement Scorecard, Opportunity Summary KPI, and Pipeline Attainment
  - Version 5.2.4 with ultra-compact 150px heights, flexible period labels, enhanced field types, and dual input options

**Quick Installation**:
1. Go to [make.powerapps.com](https://make.powerapps.com)
2. Click **Solutions** → **Import solution**
3. Upload `KPI_Dashboard_Suite_v4_0_Unmanaged.zip`
4. Complete import and publish customizations
5. All three controls will be available in your Components panel

For detailed instructions, see [INSTALLATION.md](INSTALLATION.md)

## 🚀 Usage Guide

### Single Value KPI Card
**Single metric with trend analysis**
1. Add **Single Value KPI Card** to your form
2. Bind **KPI Value** to your primary metric
3. Set **KPI Label** to describe the metric
4. Enable **Show Trend** and bind **Trend Value** for comparison
5. Choose **Custom Color** theme

### Triple KPI Card
**Three metrics in one unified display**
1. Add **Triple KPI Card** to your form
2. Bind **KPI 1-3 Values** to your three related metrics
3. Set descriptive **KPI 1-3 Labels**
4. Choose appropriate **Format Type** for all values
5. Select **Custom Color** theme for visual consistency

### Engagement Scorecard
**Calculated engagement score from multiple inputs**
1. Add **Engagement Scorecard** to your form
2. Bind **Metric 1-3** to your engagement data sources
3. Set **Metric 1-3 Labels** to describe each input
4. Choose **Calculation Method**:
   - **Weighted**: Use custom weights for each metric
   - **Average**: Simple average of all three metrics
   - **Sum**: Total of all three metrics
5. Set **Metric Weights** if using weighted calculation
6. Select **Custom Color** theme

### Color Themes
All controls support these color themes:
- `red` - Red gradient theme
- `green` - Green gradient theme  
- `blue` - Blue gradient theme
- `orange` - Orange gradient theme
- `purple` - Purple gradient theme
- Leave blank for default styling

## 📋 Example Configurations

### Sales Dashboard - Single Value KPI Card
- **KPI Value**: `Monthly Revenue`
- **KPI Label**: `"MONTHLY REVENUE"`
- **Format Type**: `Currency`
- **Show Trend**: `Yes`
- **Trend Value**: `Previous Month Revenue`
- **Custom Color**: `green`

### Performance Overview - Triple KPI Card
- **KPI 1 Value**: `Customer Satisfaction` | **Label**: `"SATISFACTION"`
- **KPI 2 Value**: `Response Time` | **Label**: `"AVG RESPONSE"`
- **KPI 3 Value**: `Resolution Rate` | **Label**: `"RESOLUTION"`
- **Format Type**: `Percentage`
- **Custom Color**: `blue`

### Employee Engagement - Engagement Scorecard
- **Metric 1**: `Survey Score` | **Label**: `"SURVEY"` | **Weight**: `40`
- **Metric 2**: `Participation Rate` | **Label**: `"PARTICIPATION"` | **Weight**: `30`
- **Metric 3**: `Retention Score` | **Label**: `"RETENTION"` | **Weight**: `30`
- **Calculation Method**: `Weighted`
- **Custom Color**: `purple`

### Project Health - Engagement Scorecard
- **Metric 1**: `On Time Delivery` | **Label**: `"ON TIME"`
- **Metric 2**: `Budget Compliance` | **Label**: `"BUDGET"`
- **Metric 3**: `Quality Score` | **Label**: `"QUALITY"`
- **Calculation Method**: `Average`
- **Custom Color**: `orange`

### Sales Pipeline - Pipeline Attainment ✨ *ENHANCED*
**Option 1 - Bound Field:**
- **Goal Amount**: `Quarterly Sales Target` (bind to field)
- **Static Goal Amount**: `(leave empty)`
- **Revenue Amount**: `Current Quarter Revenue`

**Option 2 - Static Value:**
- **Goal Amount**: `(leave empty)`
- **Static Goal Amount**: `500000`
- **Revenue Amount**: `Current Quarter Revenue`

**Common Settings:**
- **Period Label**: `"Q4 2024"`
- **Theme Color**: `Green`
- **Card Height**: `150`

## Development

### Project Structure
```
PCF Controls/
├── KpiStatControl/                     # Single KPI with trends
│   ├── css/KpiStatControl.css
│   ├── strings/KpiStatControl.1033.resx
│   ├── ControlManifest.Input.xml
│   └── index.ts
├── TripleKpiCard/                      # Three KPIs in one card
│   ├── css/TripleKpiCard.css
│   ├── strings/TripleKpiCard.1033.resx
│   ├── ControlManifest.Input.xml
│   └── index.ts
├── EngagementScorecard/                # Calculated engagement scores
│   ├── css/EngagementScorecard.css
│   ├── strings/EngagementScorecard.1033.resx
│   ├── ControlManifest.Input.xml
│   └── index.ts
├── Solution/                           # PowerApps solution packaging
│   └── bin/Debug/
│       └── KPI_Dashboard_Suite_v4_0_Unmanaged.zip
├── package.json                        # Project dependencies
└── tsconfig.json                      # TypeScript configuration
```

### Available Scripts

- `npm run build` - Build the control
- `npm run rebuild` - Clean and rebuild
- `npm run start` - Start development server
- `npm run start:watch` - Start with file watching
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues

### Customization

#### Adding New Color Themes
1. Add CSS classes in `css/KpiStatControl.css`:
   ```css
   .kpi-stat-container.custom-yourcolor {
       background: linear-gradient(135deg, #color1 0%, #color2 100%);
   }
   ```

2. Update the `applyCustomColor` method in `index.ts` to include your new theme.

#### Modifying Formats
Extend the `formatValue` method in `index.ts` to add new formatting options.

## Browser Support

- **Modern Browsers**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Mobile**: iOS Safari 14+, Android Chrome 90+
- **PowerApps**: All supported PowerApps environments

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is available under the MIT License. See LICENSE file for details.

## Support

For questions, issues, or feature requests:
- Create an issue in the project repository
- Review existing documentation
- Check PowerApps Community forums

---

**Built with ❤️ for the PowerApps Community**