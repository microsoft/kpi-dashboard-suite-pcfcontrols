# API Reference - PCF KPI Controls

Complete technical reference for all properties, methods, and events available in the PCF KPI Controls suite.

## 🔵 Circular KPI Card API

### Properties

#### Required Properties

| Property | Type | Description | Example |
|----------|------|-------------|---------|
| `currentValue` | Number | Current metric value to display | `25000` |
| `targetValue` | Number | Target value for progress calculation | `30000` |

#### Display Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `cardTitle` | String | `"KPI Card"` | Title displayed at the top of the card |
| `displayFormat` | String | `"number"` | Format for value display: `"number"`, `"currency"`, `"percentage"` |
| `decimalPlaces` | Number | `0` | Number of decimal places to show |
| `unitText` | String | `""` | Unit text displayed after the value |
| `showPercentage` | Boolean | `true` | Whether to show percentage of target achieved |

#### Styling Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `primaryColor` | String | `"#0078D4"` | Main color for progress ring and values (hex format) |
| `secondaryColor` | String | `"#F3F2F1"` | Background color for progress ring |
| `titleColor` | String | `"#323130"` | Color for the card title text |
| `valueColor` | String | `"#323130"` | Color for the main value text |
| `progressWidth` | Number | `8` | Width of the progress ring in pixels |
| `fontSize` | Number | `24` | Font size for the main value |

#### Animation Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `animateProgress` | Boolean | `true` | Enable progress ring animation |
| `animationDuration` | Number | `1000` | Animation duration in milliseconds |
| `animateValue` | Boolean | `false` | Enable value counting animation |

#### Responsive Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `compactMode` | Boolean | `false` | Enable compact layout for small screens |
| `responsiveSizing` | Boolean | `true` | Auto-adjust sizing based on container |

### Methods

#### Public Methods

```typescript
interface ICircularKpiCard {
    // Refresh the control with new data
    refresh(): void;
    
    // Update the current value programmatically
    updateValue(newValue: number): void;
    
    // Update the target value
    updateTarget(newTarget: number): void;
    
    // Get the current percentage of target achieved
    getPercentage(): number;
    
    // Check if target is achieved
    isTargetAchieved(): boolean;
}
```

### Events

| Event | Trigger | Parameters |
|-------|---------|------------|
| `onValueClick` | User clicks on the main value | `{ value: number, percentage: number }` |
| `onCardClick` | User clicks anywhere on the card | `{ title: string, value: number }` |

### Calculated Properties

| Property | Formula | Description |
|----------|---------|-------------|
| `percentage` | `(currentValue / targetValue) * 100` | Percentage of target achieved |
| `isOverTarget` | `currentValue > targetValue` | Whether current value exceeds target |
| `progressAngle` | `Math.min(percentage / 100 * 360, 360)` | Angle for progress ring |

## 🔷 Triple KPI Card API

### Properties

#### Content Properties

| Property | Type | Description |
|----------|------|-------------|
| `cardTitle` | String | Main title for the entire card |
| `phoneCallsValue` | Number | Value for first metric |
| `phoneCallsLabel` | String | Label for first metric |
| `emailsValue` | Number | Value for second metric |
| `emailsLabel` | String | Label for second metric |
| `meetingsValue` | Number | Value for third metric |
| `meetingsLabel` | String | Label for third metric |

#### Formatting Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `phoneCallsFormat` | String | `"number"` | Format: `"number"`, `"currency"`, `"percentage"` |
| `emailsFormat` | String | `"number"` | Format for second metric |
| `meetingsFormat` | String | `"number"` | Format for third metric |
| `phoneCallsDecimals` | Number | `0` | Decimal places for first metric |
| `emailsDecimals` | Number | `0` | Decimal places for second metric |
| `meetingsDecimals` | Number | `0` | Decimal places for third metric |

#### Progress Tracking Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `phoneCallsTarget` | Number | `null` | Target value for first metric |
| `emailsTarget` | Number | `null` | Target value for second metric |
| `meetingsTarget` | Number | `null` | Target value for third metric |
| `phoneCallsShowProgress` | Boolean | `false` | Show progress bar for first metric |
| `emailsShowProgress` | Boolean | `false` | Show progress bar for second metric |
| `meetingsShowProgress` | Boolean | `false` | Show progress bar for third metric |

#### Styling Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `backgroundStyle` | String | `"white"` | Background style: `"white"`, `"gradient"`, `"clear"` |
| `backgroundColor` | String | `"#FFFFFF"` | Custom background color |
| `phoneCallsColor` | String | `"#0078D4"` | Color for first metric |
| `emailsColor` | String | `"#107C10"` | Color for second metric |
| `meetingsColor` | String | `"#FF8C00"` | Color for third metric |
| `titleColor` | String | `"#323130"` | Color for card title |
| `borderRadius` | Number | `8` | Corner radius in pixels |

### Methods

```typescript
interface ITripleKpiCard {
    // Update all metric values at once
    updateAllValues(phoneCalls: number, emails: number, meetings: number): void;
    
    // Update individual metric values
    updatePhoneCallsValue(value: number): void;
    updateEmailsValue(value: number): void;
    updateMeetingsValue(value: number): void;
    
    // Get progress percentages
    getPhoneCallsProgress(): number;
    getEmailsProgress(): number;
    getMeetingsProgress(): number;
    
    // Check if targets are met
    areTargetsMet(): { phoneCalls: boolean, emails: boolean, meetings: boolean };
}
```

### Events

| Event | Trigger | Parameters |
|-------|---------|------------|
| `onMetricClick` | User clicks on a metric | `{ metric: string, value: number, label: string }` |
| `onCardClick` | User clicks on the card | `{ title: string, metrics: object }` |

## 📊 KPI Stat Control API

### Properties

#### Core Properties

| Property | Type | Description |
|----------|------|-------------|
| `value` | Number | The main statistical value to display |
| `label` | String | Descriptive label for the statistic |

#### Formatting Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `format` | String | `"number"` | Display format: `"number"`, `"currency"`, `"percentage"`, `"decimal"` |
| `decimalPlaces` | Number | `0` | Number of decimal places |
| `unitText` | String | `""` | Unit text displayed after value |
| `prefix` | String | `""` | Text displayed before value |

#### Trend Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `trend` | String | `"neutral"` | Trend direction: `"up"`, `"down"`, `"neutral"` |
| `trendValue` | Number | `null` | Optional trend percentage value |
| `showTrendIcon` | Boolean | `true` | Whether to show trend icon |
| `trendColor` | String | `"auto"` | Color for trend indicator |

#### Visual Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `primaryColor` | String | `"#323130"` | Main color for value text |
| `secondaryColor` | String | `"#605E5C"` | Color for label text |
| `backgroundColor` | String | `"transparent"` | Background color |
| `fontSize` | Number | `28` | Font size for main value |
| `labelSize` | Number | `14` | Font size for label |

#### Icon Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `showIcon` | Boolean | `false` | Whether to show an icon |
| `iconType` | String | `"trend"` | Icon type: `"trend"`, `"users"`, `"warning"`, `"success"`, `"info"` |
| `iconColor` | String | `"#323130"` | Color for the icon |
| `iconSize` | Number | `16` | Size of the icon |

#### Animation Properties

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `animateValue` | Boolean | `false` | Enable value counting animation |
| `animationDuration` | Number | `1000` | Animation duration in milliseconds |

### Methods

```typescript
interface IKpiStatControl {
    // Update the main value
    updateValue(newValue: number): void;
    
    // Update the trend
    updateTrend(trend: "up" | "down" | "neutral", trendValue?: number): void;
    
    // Get formatted value string
    getFormattedValue(): string;
    
    // Get trend information
    getTrendInfo(): { direction: string, value: number, color: string };
}
```

### Events

| Event | Trigger | Parameters |
|-------|---------|------------|
| `onValueClick` | User clicks on the value | `{ value: number, label: string, trend: string }` |
| `onLabelClick` | User clicks on the label | `{ label: string, value: number }` |

## 🔧 Common Interfaces

### Color Definitions

```typescript
interface ColorPalette {
    primary: string;      // Main brand color
    secondary: string;    // Supporting color
    success: string;      // Green (#107C10)
    warning: string;      // Orange (#FF8C00)
    error: string;        // Red (#D13438)
    info: string;         // Blue (#0078D4)
    neutral: string;      // Gray (#605E5C)
}
```

### Format Types

```typescript
type DisplayFormat = "number" | "currency" | "percentage" | "decimal";
type TrendDirection = "up" | "down" | "neutral";
type BackgroundStyle = "white" | "gradient" | "clear";
type IconType = "trend" | "users" | "warning" | "success" | "info" | "custom";
```

### Data Binding Context

```typescript
interface DataContext {
    // Primary data source
    dataSource: any[];
    
    // Current record context
    currentRecord?: any;
    
    // User context
    user: {
        id: string;
        name: string;
        roles: string[];
    };
    
    // Environment context
    environment: {
        name: string;
        url: string;
        version: string;
    };
}
```

## 🎯 Usage Patterns

### Basic Implementation

```javascript
// Canvas App PowerFx
// Circular KPI Card
{
    currentValue: Sum(Opportunities, EstimatedValue),
    targetValue: 1000000,
    cardTitle: "Revenue Target",
    displayFormat: "currency",
    primaryColor: "#0078D4",
    showPercentage: true
}

// Triple KPI Card
{
    cardTitle: "Weekly Activities",
    phoneCallsValue: CountRows(Filter(Activities, ActivityType = "Call")),
    phoneCallsLabel: "Calls",
    emailsValue: CountRows(Filter(Activities, ActivityType = "Email")),
    emailsLabel: "Emails",
    meetingsValue: CountRows(Filter(Activities, ActivityType = "Meeting")),
    meetingsLabel: "Meetings"
}
```

### Model-Driven Apps Implementation

```xml
<!-- Form XML Configuration -->
<control id="BillWhalen.Controls.CircularKpiCard" classid="{{GUID}}">
    <parameters>
        <currentValue>
            <bind attribute="revenue" />
        </currentValue>
        <targetValue>
            <static>1000000</static>
        </targetValue>
        <cardTitle>
            <static>Revenue Performance</static>
        </cardTitle>
    </parameters>
</control>
```

### Advanced Data Binding

```javascript
// Dynamic color based on performance
primaryColor: Switch(
    (currentValue / targetValue) >= 1, "#107C10",    // Green for achieved
    (currentValue / targetValue) >= 0.8, "#FF8C00",  // Orange for close
    "#D13438"                                         // Red for behind
)

// Conditional formatting
format: If(value > 1000000, "currency", "number")
```

## 📐 Responsive Design Guidelines

### Screen Size Breakpoints

| Breakpoint | Width | Recommended Settings |
|------------|-------|---------------------|
| Mobile | < 480px | `fontSize: 16-20`, `progressWidth: 4-6`, `compactMode: true` |
| Tablet | 481-768px | `fontSize: 20-24`, `progressWidth: 6-8` |
| Desktop | > 768px | `fontSize: 24-32`, `progressWidth: 8-12` |

### Container Sizing

```javascript
// Responsive sizing formulas
fontSize: If(Parent.Width < 400, 16, If(Parent.Width < 600, 20, 24))
progressWidth: If(Parent.Width < 300, 4, If(Parent.Width < 500, 6, 8))
```

## 🔐 Security Considerations

### Data Access Patterns

```javascript
// Secure data filtering
// Only show data user has access to
currentValue: Sum(Filter(Opportunities, 
    OwnerId = User().Email || 
    TeamMembers.Email = User().Email), EstimatedValue)

// Role-based visibility
visible: User().Role = "Sales Manager" || User().Role = "Sales Director"
```

### Input Validation

```typescript
interface ValidationRules {
    // Numeric validation
    isValidNumber(value: any): boolean;
    
    // Color validation
    isValidHexColor(color: string): boolean;
    
    // Range validation
    isInRange(value: number, min: number, max: number): boolean;
}
```

---

**💡 Performance Notes:**
- Use efficient data queries with proper filtering
- Implement caching for calculated values when possible
- Minimize formula complexity in property bindings
- Test with realistic data volumes (< 1000 records recommended)
- Use indexes on filtered fields in Dataverse