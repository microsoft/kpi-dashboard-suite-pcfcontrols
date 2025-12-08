# Sales Dashboard Canvas App Example

This example demonstrates how to create a comprehensive sales dashboard using all three PCF KPI Controls in a Power Apps Canvas App.

## 📊 Dashboard Overview

This sales dashboard provides key performance indicators for:
- **Revenue Performance**: Circular KPI showing current vs target revenue
- **Sales Activities**: Triple KPI tracking calls, emails, and meetings
- **Lead Conversion**: Stat control showing conversion rate trends

## 🎯 Canvas App Configuration

### App Structure
```
Screen: SalesDashboard
├── Header: CompanyLogo + Title
├── Revenue Section: CircularKpiCard_Revenue
├── Activities Section: TripleKpiCard_Activities  
├── Performance Section: KpiStatControl_Conversion
└── Footer: LastUpdated + RefreshButton
```

### Data Sources Required
```
- Opportunities (Dataverse table)
- Activities (Dataverse table)  
- Leads (Dataverse table)
- Users (for current user context)
```

## 🔵 Circular KPI Card: Revenue Performance

### Properties Configuration
```javascript
// Basic Properties
currentValue: Sum(Filter(Opportunities, 
    EstimatedCloseDate >= DateValue("1/1/2024") && 
    EstimatedCloseDate <= DateValue("12/31/2024") && 
    StateCode = 1  // Won opportunities
), EstimatedValue)

targetValue: 2500000  // $2.5M annual target

cardTitle: "Annual Revenue"
displayFormat: "currency"
showPercentage: true

// Styling
primaryColor: If(
    (Sum(Filter(Opportunities, 
        EstimatedCloseDate >= DateValue("1/1/2024") && 
        EstimatedCloseDate <= DateValue("12/31/2024") && 
        StateCode = 1), EstimatedValue) / 2500000) >= 1,
    "#107C10",  // Green when target achieved
    "#0078D4"   // Blue when working toward target
)

secondaryColor: "#F3F2F1"
titleColor: "#323130" 
valueColor: "#323130"
progressWidth: 10
fontSize: 28
animateProgress: true
```

### Data Refresh Formula
```javascript
// Variable to store current revenue (set on screen visible)
Set(CurrentRevenue, 
    Sum(Filter(Opportunities, 
        EstimatedCloseDate >= DateValue("1/1/2024") && 
        EstimatedCloseDate <= DateValue("12/31/2024") && 
        StateCode = 1), EstimatedValue)
);

Set(RevenuePercentage, 
    Round((CurrentRevenue / 2500000) * 100, 1)
);
```

## 🔷 Triple KPI Card: Sales Activities

### Properties Configuration
```javascript
// Card Settings
cardTitle: "Weekly Activity Summary"
backgroundStyle: "gradient"
backgroundColor: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
titleColor: "#FFFFFF"

// Phone Calls Metric
phoneCallsValue: CountRows(Filter(Activities, 
    ActivityTypeCode = "phonecall" && 
    CreatedOn >= Today() - 7 && 
    OwnerId = User().Email
))
phoneCallsLabel: "Calls Made"
phoneCallsTarget: 50
phoneCallsShowProgress: true
phoneCallsColor: "#FFFFFF"
phoneCallsFormat: "number"

// Emails Metric  
emailsValue: CountRows(Filter(Activities, 
    ActivityTypeCode = "email" && 
    CreatedOn >= Today() - 7 && 
    OwnerId = User().Email
))
emailsLabel: "Emails Sent"
emailsTarget: 75
emailsShowProgress: true
emailsColor: "#FFFFFF"
emailsFormat: "number"

// Meetings Metric
meetingsValue: CountRows(Filter(Activities, 
    ActivityTypeCode = "appointment" && 
    CreatedOn >= Today() - 7 && 
    OwnerId = User().Email
))
meetingsLabel: "Meetings"
meetingsTarget: 15
meetingsShowProgress: true
meetingsColor: "#FFFFFF"
meetingsFormat: "number"
```

### Performance Tracking Variables
```javascript
// Set weekly activity variables (on screen visible)
Set(WeeklyCalls, 
    CountRows(Filter(Activities, 
        ActivityTypeCode = "phonecall" && 
        CreatedOn >= Today() - 7 && 
        OwnerId = User().Email))
);

Set(WeeklyEmails,
    CountRows(Filter(Activities, 
        ActivityTypeCode = "email" && 
        CreatedOn >= Today() - 7 && 
        OwnerId = User().Email))
);

Set(WeeklyMeetings,
    CountRows(Filter(Activities, 
        ActivityTypeCode = "appointment" && 
        CreatedOn >= Today() - 7 && 
        OwnerId = User().Email))
);

// Calculate activity completion rate
Set(ActivityCompletion,
    ((WeeklyCalls/50) + (WeeklyEmails/75) + (WeeklyMeetings/15)) / 3 * 100
);
```

## 📊 KPI Stat Control: Lead Conversion Rate

### Properties Configuration
```javascript
// Core Properties
value: Round(
    CountRows(Filter(Leads, 
        StateCode = 2 &&  // Qualified leads
        CreatedOn >= Today() - 30
    )) / 
    CountRows(Filter(Leads, 
        CreatedOn >= Today() - 30
    )) * 100, 
    1
)

label: "30-Day Lead Conversion"
format: "percentage"
decimalPlaces: 1
unitText: "%"

// Trend Calculation
trend: If(
    // Compare this month vs last month conversion rates
    (CountRows(Filter(Leads, StateCode = 2 && CreatedOn >= Today() - 30)) / 
     CountRows(Filter(Leads, CreatedOn >= Today() - 30))) >
    (CountRows(Filter(Leads, StateCode = 2 && CreatedOn >= Today() - 60 && CreatedOn < Today() - 30)) / 
     CountRows(Filter(Leads, CreatedOn >= Today() - 60 && CreatedOn < Today() - 30))),
    "up",
    If(
        (CountRows(Filter(Leads, StateCode = 2 && CreatedOn >= Today() - 30)) / 
         CountRows(Filter(Leads, CreatedOn >= Today() - 30))) <
        (CountRows(Filter(Leads, StateCode = 2 && CreatedOn >= Today() - 60 && CreatedOn < Today() - 30)) / 
         CountRows(Filter(Leads, CreatedOn >= Today() - 60 && CreatedOn < Today() - 30))),
        "down",
        "neutral"
    )
)

// Styling based on performance
primaryColor: Switch(
    value >= 25, "#107C10",  // Green for excellent (>25%)
    value >= 15, "#FF8C00",  // Orange for good (15-25%)
    value >= 10, "#FFB900",  // Yellow for average (10-15%)
    "#D13438"                // Red for poor (<10%)
)

secondaryColor: "#605E5C"
fontSize: 32
showIcon: true
iconType: "trend"
animateValue: true
```

## 🎨 Screen Layout & Design

### Screen Properties
```javascript
// Screen Settings
Fill: RGBA(248, 248, 248, 1)  // Light gray background
LoadingSpinner: LoadingSpinner.None
```

### Header Section
```javascript
// Company Logo
Logo_Image:
- Image: Your company logo
- Width: 200
- Height: 60
- X: 40
- Y: 20

// Dashboard Title
Title_Label:
- Text: "Sales Performance Dashboard"
- Font: Segoe UI
- Size: 24
- Color: #323130
- X: 260
- Y: 30
```

### Layout Grid
```
┌─────────────────────────────────────────────┐
│  Logo              Sales Dashboard          │
├─────────────────────────────────────────────┤
│                                             │
│    [Circular KPI]     [Triple KPI Card]     │
│    Revenue Target     Weekly Activities     │
│                                             │
│    [Stat Control]    [Additional Metrics]   │
│    Conversion Rate   Future Expansion       │
│                                             │
│         Last Updated: [timestamp]           │
└─────────────────────────────────────────────┘
```

### Component Positioning
```javascript
// Circular KPI Card - Revenue
CircularKpiCard_Revenue:
- X: 40
- Y: 120  
- Width: 300
- Height: 300

// Triple KPI Card - Activities  
TripleKpiCard_Activities:
- X: 380
- Y: 120
- Width: 400
- Height: 200

// KPI Stat Control - Conversion
KpiStatControl_Conversion:
- X: 40
- Y: 460
- Width: 250
- Height: 120
```

## 🔄 Data Refresh Logic

### Auto-Refresh Timer
```javascript
// Timer control for auto-refresh (every 5 minutes)
Timer_Refresh:
- Duration: 300000  // 5 minutes in milliseconds
- AutoStart: true
- Repeat: true
- OnTimerEnd: 
    // Refresh data collections
    Refresh(Opportunities);
    Refresh(Activities);
    Refresh(Leads);
    
    // Update timestamp
    Set(LastRefreshTime, Now());
```

### Manual Refresh Button
```javascript
// Refresh button
Button_Refresh:
- Text: "Refresh Data"
- OnSelect:
    // Show loading indicator
    Set(IsRefreshing, true);
    
    // Refresh all data sources
    Refresh(Opportunities);
    Refresh(Activities); 
    Refresh(Leads);
    
    // Update variables
    Set(CurrentRevenue, Sum(Filter(Opportunities, 
        EstimatedCloseDate >= DateValue("1/1/2024") && 
        EstimatedCloseDate <= DateValue("12/31/2024") && 
        StateCode = 1), EstimatedValue));
    
    Set(LastRefreshTime, Now());
    Set(IsRefreshing, false);
```

## 📱 Mobile Optimization

### Responsive Layout
```javascript
// Conditional positioning for mobile
CircularKpiCard_Revenue:
- X: If(App.Width < 600, 20, 40)
- Y: If(App.Width < 600, 100, 120) 
- Width: If(App.Width < 600, App.Width - 40, 300)
- Height: If(App.Width < 600, 250, 300)

// Stack vertically on mobile
TripleKpiCard_Activities:
- X: If(App.Width < 600, 20, 380)
- Y: If(App.Width < 600, 370, 120)
- Width: If(App.Width < 600, App.Width - 40, 400)
```

### Mobile-Specific Properties
```javascript
// Smaller fonts for mobile
CircularKpiCard_Revenue.fontSize: If(App.Width < 600, 20, 28)
TripleKpiCard_Activities.progressWidth: If(App.Width < 600, 4, 8)
```

## 🎯 User Experience Enhancements

### Loading States
```javascript
// Loading overlay while data refreshes
Rectangle_LoadingOverlay:
- Visible: IsRefreshing
- Fill: RGBA(0, 0, 0, 0.5)
- X: 0
- Y: 0
- Width: App.Width
- Height: App.Height

Label_Loading:
- Visible: IsRefreshing
- Text: "Refreshing dashboard data..."
- Color: White
- X: (App.Width - Self.Width) / 2
- Y: (App.Height - Self.Height) / 2
```

### Navigation Menu
```javascript
// Navigation to other screens
Button_OpportunityDetail:
- Text: "View Opportunities"
- OnSelect: Navigate(OpportunityListScreen, ScreenTransition.Fade)

Button_ActivityDetail:  
- Text: "View Activities"
- OnSelect: Navigate(ActivityListScreen, ScreenTransition.Fade)
```

## 🔒 Security & Permissions

### Data Security
```javascript
// Filter data by user's security role
currentValue: Sum(Filter(Opportunities, 
    // Only show opportunities user owns or has access to
    (OwnerId = User().Email) ||
    (TeamId in User().Teams) ||
    (User().SecurityRoles in ["Sales Manager", "Sales Director"])
), EstimatedValue)
```

### Role-Based Visibility
```javascript
// Hide sensitive metrics for certain roles
TripleKpiCard_Activities.Visible: 
    User().SecurityRoles in ["Sales Rep", "Sales Manager", "Sales Director"]

CircularKpiCard_Revenue.Visible:
    User().SecurityRoles in ["Sales Manager", "Sales Director", "Executive"]
```

## 📊 Performance Optimization

### Efficient Data Loading
```javascript
// Use collections for frequently accessed data
OnScreenVisible:
    // Load data once into collections
    ClearCollect(UserOpportunities, 
        Filter(Opportunities, 
            OwnerId = User().Email &&
            EstimatedCloseDate >= DateValue("1/1/2024")
        )
    );
    
    ClearCollect(UserActivities,
        Filter(Activities,
            OwnerId = User().Email &&
            CreatedOn >= Today() - 30
        )
    );
```

### Cached Calculations
```javascript
// Pre-calculate expensive formulas
Set(MonthlyRevenue, Sum(UserOpportunities, EstimatedValue));
Set(WeeklyActivityCount, CountRows(Filter(UserActivities, CreatedOn >= Today() - 7)));
Set(ConversionRate, CountRows(Filter(Leads, StateCode = 2)) / CountRows(Leads) * 100);
```

---

**💡 Implementation Tips:**
- Start with static test data to verify layout and styling
- Implement one control at a time and test thoroughly
- Use variables for complex calculations to improve performance
- Test on both desktop and mobile devices
- Implement proper error handling for missing data scenarios