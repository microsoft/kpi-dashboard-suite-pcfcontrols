# 📊 KPI Dashboard Suite for Power Platform

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Power Apps](https://img.shields.io/badge/Power%20Apps-PCF-742774.svg)](https://powerapps.microsoft.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6.svg)](https://www.typescriptlang.org/)
[![Version](https://img.shields.io/badge/Version-6.0.0-green.svg)](./CHANGELOG.md)

A professional suite of **7 Power Apps Component Framework (PCF) controls** designed for creating stunning KPI dashboards in model-driven apps. Built with TypeScript and modern web technologies, featuring responsive design, professional styling, and D3.js-powered visualizations.

Download solution file here - https://github.com/microsoft/kpi-dashboard-suite-pcfcontrols/releases/tag/1.0.1

---

## 🎯 Controls Overview

### 📈 **KPI Stat Control**
Single metric display with trend indicators and professional styling. Perfect for highlighting individual KPIs like revenue, conversion rates, or key targets.

**Key Features:**
- Currency, number, and percentage formatting with locale awareness
- Trend indicators (▲▼●) with percentage change display
- Customizable gradient backgrounds and color themes
- Responsive design for all screen sizes

### 🎖️ **Triple KPI Card**
Multi-metric dashboard widget showing 3 related KPIs in a compact, unified card layout. Ideal for communication tracking and activity summaries.

**Key Features:**
- Display 3 metrics in single card (e.g., calls, emails, meetings)
- Customizable labels and card title
- Professional gradient styling with accent colors
- Emoji icon support for visual appeal

### 🎯 **Circular KPI Card**
Salesforce-style circular progress visualization with activity breakdown indicators. Modern, animated design perfect for goal tracking.

**Key Features:**
- SVG-based circular progress with smooth animations
- Activity breakdown with colored indicators
- Smart number abbreviation (4.8M, 75.5K)
- Professional typography and hover effects

### 📊 **Engagement Scorecard**
Calculate and display engagement scores from multiple input metrics using weighted algorithms. Dynamic scoring with real-time updates.

**Key Features:**
- Multiple calculation methods (weighted average, simple average, sum)
- Configurable input metrics and weights
- Color-coded performance levels
- Automatic score recalculation

### 💼 **Opportunity Summary**
Pipeline overview showing won, lost, and open opportunities with win rate calculation. Comprehensive opportunity tracking in a single card.

**Key Features:**
- Win rate percentage calculation
- Three-metric display (won/lost/open)
- Time-based filtering options
- Pipeline health indicators

### 🎯 **Pipeline Attainment**
Goal achievement tracking with percentage attainment and detailed breakdowns. Track progress toward targets with flexible configuration.

**Key Features:**
- Support for Currency, Decimal, Number, and Float Point fields
- Static goal values or dynamic field binding
- Customizable period labels (e.g., "Annual Goal", "Q4 Target")
- Smart attainment percentage display

### 🌳 **TreeMap KPI Control**
D3.js-powered hierarchical data visualization with interactive rectangles sized proportionally by value. Perfect for displaying category breakdowns and hierarchical KPIs.

**Key Features:**
- Interactive D3.js treemap visualization
- Proportional rectangle sizing based on values
- Hover tooltips with detailed information
- Category-based color coding
- Optimized for dashboard integration

---

## ✨ Suite Features

### 🎨 **Professional Design**
- Modern gradient backgrounds with smooth animations
- Responsive layouts adapting to all screen sizes
- Multiple color themes (Red, Green, Blue, Orange, Purple)
- Consistent styling across all controls
- Ultra-compact 150px minimum height for maximum dashboard density

### 📊 **Rich Data Support**
- Currency, Number, and Percentage formatting with locale awareness
- Trend indicators with visual arrows (▲▼●) and percentage changes
- Smart number abbreviation (4.8M, 75.5K) for large values
- Flexible field type support (Currency, Decimal, Number, Float Point)

### ⚡ **Advanced Functionality**
- Calculated metrics (weighted average, simple average, sum)
- Real-time updates and dynamic recalculation
- Static values or dynamic field binding options
- Graceful error handling for missing data
- D3.js-powered visualizations for interactive charts

---

## 🚀 Quick Start

### Option 1: Import Pre-Built Solution (Recommended)

1. **Download** the latest solution package from the [Releases](../../releases) page
2. **Import** into your Power Platform environment:
   - Go to [Power Apps](https://make.powerapps.com)
   - Navigate to **Solutions**
   - Click **Import solution**
   - Upload the ZIP file and complete the import
3. **Add controls** to your model-driven app forms
4. **Configure** data bindings and styling options

See [INSTALLATION.md](./INSTALLATION.md) for detailed instructions.

### Option 2: Build from Source

1. **Clone** the repository:
   ```bash
   git clone https://github.com/microsoft/kpi-dashboard-suite-pcfcontrols.git
   cd kpi-dashboard-suite-pcfcontrols
   ```

2. **Install** dependencies:
   ```bash
   npm install
   ```

3. **Build** all controls:
   ```bash
   npm run build
   ```

4. **Package** the solution (optional):
   ```powershell
   # Use one of the packaging scripts
   .\create-complete-package.ps1
   ```

See [CONTRIBUTING.md](./CONTRIBUTING.md) for development guidelines.

---

## 📋 Control Properties Reference

### 🔵 KPI Stat Control
| Property | Type | Required | Description |
### 🔵 KPI Stat Control

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| **KPI Value** | Number/Currency/Decimal | ✅ | The main numeric value to display |
| **KPI Label** | Single Line Text | ❌ | Text label shown above the value |
| **Format Type** | Choice | ❌ | Number, Currency, or Percentage |
| **Show Trend** | Yes/No | ❌ | Display trend indicators |
| **Trend Value** | Number/Currency/Decimal | ❌ | Previous value for comparison |
| **Custom Color** | Single Line Text | ❌ | Theme: red, green, blue, orange, purple |
| **Card Height** | Number | ❌ | Height in pixels (default: 150) |

### 🔵 Triple KPI Card

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| **Card Title** | Single Line Text | ❌ | Title for the card |
| **Phone Calls Value** | Number/Currency/Decimal | ✅ | First metric value |
| **Phone Calls Label** | Single Line Text | ❌ | First metric label |
| **Emails Value** | Number/Currency/Decimal | ✅ | Second metric value |
| **Emails Label** | Single Line Text | ❌ | Second metric label |
| **Meetings Value** | Number/Currency/Decimal | ✅ | Third metric value |
| **Meetings Label** | Single Line Text | ❌ | Third metric label |
| **Accent Color** | Single Line Text | ❌ | Color theme |
| **Card Height** | Number | ❌ | Height in pixels (default: 150) |

### 🔵 Circular KPI Card

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| **Card Title** | Single Line Text | ❌ | Main title at top |
| **Current Value** | Number/Currency | ✅ | Value shown in center |
| **Target Value** | Number/Currency | ❌ | Target for progress |
| **Progress Percentage** | Number | ❌ | Override percentage (0-100) |
| **Display Format** | Choice | ❌ | Currency, Number, or Percentage |
| **Primary Color** | Single Line Text | ❌ | Progress circle color |
| **Show Activity Breakdown** | Yes/No | ❌ | Display activity section |
| **Activity Type 1-3** | Single Line Text | ❌ | Activity labels |
| **Activity Count 1-3** | Number | ❌ | Activity counts |
| **Activity Color 1-3** | Single Line Text | ❌ | Activity indicator colors |

### 🔵 Engagement Scorecard

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| **Metric 1-3** | Number/Decimal | ✅ | Engagement metrics |
| **Metric 1-3 Label** | Single Line Text | ❌ | Metric labels |
| **Calculation Method** | Choice | ❌ | Weighted, Average, or Sum |
| **Metric 1-3 Weight** | Number | ❌ | Weights for calculation |
| **Custom Color** | Single Line Text | ❌ | Color theme |

### 🔵 Opportunity Summary
| Property | Type | Required | Description |
|----------|------|----------|-------------|
| **Won Opportunities** | Number/Currency/Decimal | ✅ | Number of won opportunities |
| **Lost Opportunities** | Number/Currency/Decimal | ✅ | Number of lost opportunities |
| **Open Opportunities** | Number/Currency/Decimal | ✅ | Number of open opportunities |
| **Won Label** | Single Line Text | ❌ | Label for won opportunities (default: "WON OPPS") |
### 🔵 Opportunity Summary

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| **Won Opportunities** | Number/Currency/Decimal | ✅ | Count of won deals |
| **Lost Opportunities** | Number/Currency/Decimal | ✅ | Count of lost deals |
| **Open Opportunities** | Number/Currency/Decimal | ✅ | Count of open deals |
| **Won/Lost/Open Label** | Single Line Text | ❌ | Custom labels for each metric |
| **Card Title** | Single Line Text | ❌ | Card title (default: "Opportunity Summary") |
| **Time Period Label** | Single Line Text | ❌ | Period description |
| **Color Theme** | Single Line Text | ❌ | Theme color |
| **Card Height** | Number | ❌ | Height in pixels (default: 150) |

### 🔵 Pipeline Attainment

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| **Goal Amount** | Number/Currency/Decimal | ❌ | Target goal (bound field) |
| **Static Goal Amount** | Decimal | ❌ | Static goal value |
| **Revenue Amount** | Number/Currency/Decimal | ✅ | Actual revenue achieved |
| **Period Label** | Single Line Text | ❌ | Period from bound field |
| **Static Period Label** | Single Line Text | ❌ | Static period text |
| **Theme Color** | Choice | ❌ | Color scheme |
| **Custom Color** | Single Line Text | ❌ | Custom hex color |
| **Card Height** | Number | ❌ | Height in pixels (default: 150) |

### 🔵 TreeMap KPI Control

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| **Value Field** | Number/Decimal | ✅ | Primary metric for sizing |
| **Label Field** | Single Line Text | ✅ | Display text for rectangles |
| **Category Field** | Single Line Text | ❌ | Grouping/color coding |
| **Tooltip Field** | Single Line Text | ❌ | Additional hover info |
| **Color Scheme** | Choice | ❌ | Color palette selection |
| **Card Height** | Number | ❌ | Height in pixels (default: 280) |

---

## 🏗️ Project Structure

```
kpi-dashboard-suite-pcfcontrols/
├── CircularKpiCard/          # Circular progress KPI control
├── EngagementScorecard/       # Engagement scoring control
├── KpiStatControl/            # Single value KPI control
├── OpportunitySummary/        # Opportunity pipeline control
├── PipelineAttainment/        # Goal attainment control
├── TripleKpiCard/             # Triple metric card control
├── TreeMapKpiControl/         # D3.js TreeMap control
├── WorkingSolution/           # Complete solution package structure
├── shared/                    # Shared resources and utilities
├── create-kpi-gallery-package.ps1  # Solution packaging script
├── CHANGELOG.md               # Version history
├── CONTRIBUTING.md            # Development guidelines
├── INSTALLATION.md            # Detailed installation guide
└── README.md                  # This file
```

---

## 🛠️ Development

### Prerequisites
- **Node.js** v18 or later
- **.NET 6.0 SDK** or later
- **Power Apps CLI** (pac CLI)
- **TypeScript** 5.x
- **npm** or **yarn**

### Build Individual Control
```bash
cd KpiStatControl
npm install
npm run build
```

### Build All Controls
```bash
npm install
npm run build
```

### Package Solution
```powershell
# Create complete package with all controls
.\create-complete-package.ps1

# Create D3 controls package only
.\create-d3-solution-package.ps1
```

### Local Testing
```bash
npm start
```

This will launch the test harness at `http://localhost:8181`.

---

## 📦 Available Scripts

### PowerShell Packaging Scripts

- `create-complete-package.ps1` - Package all 7 controls with manifests
- `create-d3-solution-package.ps1` - Package D3.js controls (TreeMap)
- `create-kpi-gallery-package.ps1` - Create PCF Gallery submission package
- `create-solution-package.ps1` - Basic solution packaging
- `create-proper-solution.ps1` - Structured solution creation

These scripts automate the packaging process for deployment to Power Platform environments.

---

## 📝 Usage Examples

### Adding to Model-Driven App Form

1. Open your model-driven app in the **App Designer**
2. Select a form and navigate to the field you want to replace
3. Click **+ Component** in the right panel
4. Select one of the KPI Dashboard controls
5. Configure the property bindings:
   - Bind data fields to entity attributes
   - Set display options (colors, labels, heights)
6. **Save** and **Publish** the form

### Configuring Data Bindings

**Example: KPI Stat Control**
```
KPI Value: revenue (Currency field)
KPI Label: "Monthly Revenue"
Format Type: Currency
Show Trend: Yes
Trend Value: previousmonthrevenue (Currency field)
Custom Color: "blue"
```

**Example: Triple KPI Card**
```
Card Title: "Communication Summary"
Phone Calls Value: phonecalls (Whole Number field)
Emails Value: emails (Whole Number field)
Meetings Value: meetings (Whole Number field)
Accent Color: "green"
```

---

## 🔄 Version History

See [CHANGELOG.md](./CHANGELOG.md) for detailed version history.

**Current Version: 6.0.0**
- Added Circular KPI Card with Salesforce-style design
- Enhanced all controls with ultra-compact 150px layouts
- Improved TreeMap visualization performance
- Complete suite of 7 professional KPI controls

---

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) for:
- Code style guidelines
- Development workflow
- Testing requirements
- Pull request process

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

---

## 🙏 Acknowledgments

- Built with [Power Apps Component Framework](https://docs.microsoft.com/powerapps/developer/component-framework/)
- D3.js visualization library for TreeMap control
- TypeScript for type-safe development
- Modern web standards (CSS3, ES6+)

---

## 📞 Support

- **Issues**: Report bugs or request features via [GitHub Issues](../../issues)
- **Discussions**: Ask questions in [GitHub Discussions](../../discussions)
- **Documentation**: See [INSTALLATION.md](./INSTALLATION.md) for setup help

---

## 🌟 Star This Repository

If you find this project useful, please consider giving it a star ⭐ on GitHub!
