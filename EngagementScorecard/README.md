# Engagement Scorecard

A sophisticated scorecard control that calculates and displays an overall engagement score based on three configurable metrics, perfect for executive dashboards and performance monitoring.

## 🎯 Features

- **Calculated Score Display**: Large, prominent score calculated from three input metrics
- **Multiple Scoring Methods**: Weighted average, simple average, or sum total
- **Configurable Weights**: Set custom importance for each metric (weighted method)
- **Visual Hierarchy**: Main score emphasized above supporting metrics
- **Professional Styling**: Clean, executive-ready appearance
- **Color Themes**: Multiple theme options with gradient support
- **Responsive Design**: Works perfectly on all screen sizes
- **Score Level Indicators**: Automatic "Excellent", "Good", "Fair" ratings

## 🔧 Configuration Properties

### Core Metrics
| Property | Type | Description | Example |
|----------|------|-------------|---------|
| **Metric 1 Value** | Number | First engagement metric value | 85 |
| **Metric 2 Value** | Number | Second engagement metric value | 72 |
| **Metric 3 Value** | Number | Third engagement metric value | 91 |
| **Metric 1 Label** | Text | Label for first metric | "Interactions" |
| **Metric 2 Label** | Text | Label for second metric | "Response Rate" |
| **Metric 3 Label** | Text | Label for third metric | "Satisfaction" |

### Scoring Configuration
| Property | Type | Description | Options |
|----------|------|-------------|---------|
| **Scoring Method** | Enum | How to calculate score | Weighted, Average, Sum |
| **Metric 1 Weight** | Decimal | Weight for first metric | 0.4 (40%) |
| **Metric 2 Weight** | Decimal | Weight for second metric | 0.3 (30%) |
| **Metric 3 Weight** | Decimal | Weight for third metric | 0.3 (30%) |

### Display Options
| Property | Type | Description | Example |
|----------|------|-------------|---------|
| **Scorecard Title** | Text | Title shown at top | "Engagement Score" |
| **Score Format** | Enum | Display format for score | Number, Percentage |
| **Color Theme** | Text | Visual theme | "blue", "green", "#FF5722" |
| **Background Style** | Enum | Background appearance | Gradient, White, Clear |

## 📊 Scoring Methods

### Weighted Average (Recommended)
Calculates score using custom weights for each metric:
```
Score = (Metric1 × Weight1) + (Metric2 × Weight2) + (Metric3 × Weight3)
```
- **Example**: Interactions(85×0.4) + Response(72×0.3) + Satisfaction(91×0.3) = **82.1**
- **Use Case**: When metrics have different importance levels

### Simple Average
Treats all metrics equally:
```
Score = (Metric1 + Metric2 + Metric3) ÷ 3
```
- **Example**: (85 + 72 + 91) ÷ 3 = **82.7**
- **Use Case**: When all metrics are equally important

### Sum Total
Adds all metrics together:
```
Score = Metric1 + Metric2 + Metric3
```
- **Example**: 85 + 72 + 91 = **248**
- **Use Case**: When you want cumulative totals

## 🎨 Visual Design

### Layout Hierarchy
```
┌─────────────────────────┐
│    Engagement Score     │ ← Title
├─────────────────────────┤
│                         │
│         82.1           │ ← Main Score (Large)
│   Overall Score - Good  │ ← Score Level
│                         │
├─────────────────────────┤
│  85      72      91    │ ← Three Metrics
│Interact Response Satisf │ ← Metric Labels
└─────────────────────────┘
```

### Score Level Ratings
- **90-100**: "Excellent" (Green indicator)
- **75-89**: "Good" (Blue indicator)  
- **50-74**: "Fair" (Yellow indicator)
- **0-49**: "Needs Improvement" (Red indicator)

## 🎯 Use Cases

### Executive Dashboard
- **Metric 1**: Customer Satisfaction Score (Weight: 0.5)
- **Metric 2**: Response Time Performance (Weight: 0.3)
- **Metric 3**: Resolution Rate (Weight: 0.2)
- **Result**: Executive-ready engagement overview

### Sales Performance
- **Metric 1**: Lead Conversion Rate (Weight: 0.4)
- **Metric 2**: Activity Level (Weight: 0.3)  
- **Metric 3**: Pipeline Health (Weight: 0.3)
- **Result**: Sales team performance scorecard

### Support Team Metrics
- **Metric 1**: Customer Satisfaction (Weight: 0.4)
- **Metric 2**: Response Time (Weight: 0.3)
- **Metric 3**: First Call Resolution (Weight: 0.3)
- **Result**: Support effectiveness score

### Marketing Campaign
- **Metric 1**: Engagement Rate (Weight: 0.35)
- **Metric 2**: Conversion Rate (Weight: 0.35)
- **Metric 3**: Reach/Impressions (Weight: 0.30)
- **Result**: Campaign performance score

## 🛠️ Implementation Details

### Files Structure
```
EngagementScorecard/
├── index.ts                    # Main TypeScript logic
├── css/
│   └── EngagementScorecard.css # Professional styling
├── strings/
│   └── *.1033.resx            # Localization
└── ControlManifest.Input.xml   # PCF manifest
```

### Key Methods
- `calculateScore()` - Computes engagement score using selected method
- `formatNumber()` - Formats numbers for display
- `applyStyling()` - Applies color themes and backgrounds
- `getScoreLevel()` - Determines score rating level

### CSS Classes
- `.engagement-scorecard` - Main container
- `.score-section` - Large score display area
- `.metrics-section` - Three-metric grid layout
- `.metric-item` - Individual metric display
- `.theme-{color}` - Color theme variants

## 🔍 Configuration Examples

### Customer Success Scorecard
```
Title: "Customer Success Score"
Metric 1: Satisfaction Score (85) - Weight: 0.5
Metric 2: Support Response (72) - Weight: 0.3  
Metric 3: Feature Usage (91) - Weight: 0.2
Method: Weighted Average
Result: 82.1 - "Good"
```

### Team Performance Dashboard
```
Title: "Team Performance"
Metric 1: Goals Met (90) - Weight: 0.4
Metric 2: Quality Score (88) - Weight: 0.3
Metric 3: Collaboration (85) - Weight: 0.3
Method: Weighted Average  
Result: 88.1 - "Good"
```

## 📱 Responsive Behavior

- **Desktop**: Full scorecard with detailed metrics
- **Tablet**: Proportional scaling with readable text
- **Mobile**: Compact layout optimized for touch

## 🐛 Troubleshooting

**Score not calculating correctly?**
- Verify all metric values are bound to numeric fields
- Check that weights sum appropriately for weighted method
- Ensure scoring method matches your needs

**Metrics not displaying?**
- Confirm field bindings for all three metric values
- Check that metric labels are configured
- Verify control is properly added to form

**Styling issues?**
- Publish all customizations after configuration changes
- Clear browser cache (Ctrl+F5)
- Test different color themes and background styles

## 📈 Version History

### v1.0.0 (Current)
- ✅ Initial release
- ✅ Three scoring methods (weighted, average, sum)
- ✅ Configurable metric weights
- ✅ Professional scorecard design
- ✅ Multiple color themes
- ✅ Score level indicators
- ✅ Responsive layout
- ✅ Executive dashboard ready

## 💡 Best Practices

- **Weight Configuration**: Ensure weights reflect actual business importance
- **Metric Selection**: Choose metrics that truly represent engagement
- **Score Ranges**: Calibrate score ranges to your business context
- **Visual Consistency**: Use consistent themes across related scorecards
- **Regular Review**: Update weights and metrics as business needs evolve