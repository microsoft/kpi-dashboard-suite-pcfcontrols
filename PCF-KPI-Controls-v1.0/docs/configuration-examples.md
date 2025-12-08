# Configuration Examples - PCF KPI Controls

Real-world configuration examples and implementation patterns for the PCF KPI Controls. Copy and adapt these configurations for your specific use cases.

## 🎯 Circular KPI Card Configurations

### Sales Revenue Dashboard
Perfect for displaying monthly/quarterly revenue metrics with targets.

```javascript
// Properties Configuration
Card Title: "Q4 Revenue"
Current Value: Sum(Filter(Opportunities, 
    EstimatedCloseDate >= DateValue("10/1/2024") && 
    EstimatedCloseDate <= DateValue("12/31/2024") && 
    StateCode = 1), EstimatedValue)
Target Value: 2500000
Display Format: "currency"
Primary Color: "#107C10"
Secondary Color: "#F3F2F1"
Title Color: "#323130"
Value Color: "#107C10"
Progress Width: 8
Show Percentage: true
Animate Progress: true
```

### Customer Satisfaction Score
Ideal for tracking NPS or customer satisfaction metrics.

```javascript
// Properties Configuration
Card Title: "Customer Satisfaction"
Current Value: Average(Filter(Surveys, 
    DateCompleted >= Today() - 30), SatisfactionScore)
Target Value: 8.5
Display Format: "number"
Primary Color: "#0078D4"
Secondary Color: "#EDEBE9"
Title Color: "#323130"
Value Color: "#0078D4"
Progress Width: 6
Show Percentage: false
Animate Progress: true
Decimal Places: 1
Unit Text: "/10"
```

### Project Completion Rate
Track project milestones and completion percentages.

```javascript
// Properties Configuration
Card Title: "Project Progress"
Current Value: CountRows(Filter(ProjectTasks, Status = "Completed")) / 
               CountRows(ProjectTasks) * 100
Target Value: 100
Display Format: "percentage"
Primary Color: "#FF8C00"
Secondary Color: "#FAF9F8"
Title Color: "#323130"
Value Color: "#FF8C00"
Progress Width: 10
Show Percentage: true
Animate Progress: true
```

## 📊 Triple KPI Card Configurations

### Sales Activity Tracking
Monitor key sales activities across your team.

```javascript
// Properties Configuration
Card Title: "Weekly Sales Activity"
Background Style: "gradient"

// Phone Calls
Phone Calls Value: CountRows(Filter(Activities, 
    ActivityTypeCode = "phonecall" && 
    CreatedOn >= Today() - 7))
Phone Calls Label: "Calls Made"
Phone Calls Color: "#0078D4"
Phone Calls Target: 150
Phone Calls Show Progress: true

// Emails
Emails Value: CountRows(Filter(Activities, 
    ActivityTypeCode = "email" && 
    CreatedOn >= Today() - 7))
Emails Label: "Emails Sent"
Emails Color: "#107C10"
Emails Target: 200
Emails Show Progress: true

// Meetings
Meetings Value: CountRows(Filter(Activities, 
    ActivityTypeCode = "appointment" && 
    CreatedOn >= Today() - 7))
Meetings Label: "Meetings"
Meetings Color: "#FF8C00"
Meetings Target: 25
Meetings Show Progress: true

// Card Styling
Title Color: "#FFFFFF"
Background Color: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
Border Radius: 12
```

### Customer Service Metrics
Track support ticket resolution and customer service KPIs.

```javascript
// Properties Configuration
Card Title: "Support Dashboard"
Background Style: "white"

// Open Tickets
Phone Calls Value: CountRows(Filter(Cases, StatusCode = 1))
Phone Calls Label: "Open Tickets"
Phone Calls Color: "#D13438"
Phone Calls Target: 50
Phone Calls Show Progress: true
Phone Calls Format: "number"

// Resolved Today
Emails Value: CountRows(Filter(Cases, 
    ResolvedOn >= Today() && 
    ResolvedOn < Today() + 1))
Emails Label: "Resolved Today"
Emails Color: "#107C10"
Emails Target: 20
Emails Show Progress: true
Emails Format: "number"

// Avg Response Time
Meetings Value: Average(Filter(Cases, 
    ResolvedOn >= Today() - 7), ResponseTimeHours)
Meetings Label: "Avg Response (hrs)"
Meetings Color: "#0078D4"
Meetings Target: 4
Meetings Show Progress: true
Meetings Format: "decimal"
Meetings Decimal Places: 1
```

### Marketing Campaign Performance
Monitor campaign effectiveness across different channels.

```javascript
// Properties Configuration
Card Title: "Campaign Performance"
Background Style: "clear"

// Email Opens
Phone Calls Value: Sum(Filter(Campaigns, 
    Campaign_Type = "Email"), EmailOpens)
Phone Calls Label: "Email Opens"
Phone Calls Color: "#8764B8"
Phone Calls Target: 5000
Phone Calls Show Progress: true
Phone Calls Format: "number"

// Social Engagement
Emails Value: Sum(Filter(Campaigns, 
    Campaign_Type = "Social"), Engagements)
Emails Label: "Social Engagement"
Emails Color: "#E3008C"
Emails Target: 1000
Emails Show Progress: true
Emails Format: "number"

// Conversion Rate
Meetings Value: Sum(Filter(Campaigns, Active = true), Conversions) / 
                Sum(Filter(Campaigns, Active = true), Impressions) * 100
Meetings Label: "Conversion %"
Meetings Color: "#00BCF2"
Meetings Target: 3.5
Meetings Show Progress: true
Meetings Format: "percentage"
Meetings Decimal Places: 2
```

## 📈 KPI Stat Control Configurations

### Financial Growth Metrics
Display key financial indicators with trend analysis.

```javascript
// Revenue Growth
Value: (ThisMonth.Revenue - LastMonth.Revenue) / LastMonth.Revenue * 100
Label: "Revenue Growth"
Format: "percentage"
Trend: If(ThisMonth.Revenue > LastMonth.Revenue, "up", 
         If(ThisMonth.Revenue < LastMonth.Revenue, "down", "neutral"))
Primary Color: "#107C10"
Secondary Color: "#F3F2F1"
Font Size: 24
Show Icon: true
Icon Type: "trend"
Decimal Places: 1
Unit Text: "% MoM"
```

### User Engagement Statistics
Track application or website user engagement metrics.

```javascript
// Daily Active Users
Value: CountRows(Filter(UserSessions, 
    SessionDate = Today() && SessionDuration > 300))
Label: "Daily Active Users"
Format: "number"
Trend: If(TodayUsers > YesterdayUsers, "up", 
         If(TodayUsers < YesterdayUsers, "down", "neutral"))
Primary Color: "#0078D4"
Secondary Color: "#EDEBE9"
Font Size: 28
Show Icon: true
Icon Type: "users"
Animate Value: true
```

### Inventory Management
Monitor stock levels and inventory turnover.

```javascript
// Stock Alerts
Value: CountRows(Filter(Inventory, StockLevel <= ReorderPoint))
Label: "Low Stock Items"
Format: "number"
Trend: If(LowStockCount > PreviousLowStock, "down", "up")
Primary Color: If(LowStockCount > 10, "#D13438", "#107C10")
Secondary Color: "#FAF9F8"
Font Size: 32
Show Icon: true
Icon Type: "warning"
Alert Threshold: 10
```

## 🏢 Industry-Specific Examples

### Healthcare Dashboard
Patient care metrics and hospital operations.

```javascript
// Circular KPI: Patient Satisfaction
Card Title: "Patient Satisfaction"
Current Value: Average(Filter(PatientSurveys, 
    SurveyDate >= Today() - 30), SatisfactionRating)
Target Value: 4.5
Display Format: "number"
Primary Color: "#00A4EF"
Decimal Places: 2
Unit Text: "/5.0"

// Triple KPI: Daily Operations
Card Title: "Daily Hospital Metrics"
Phone Calls Value: CountRows(Filter(Patients, AdmitDate = Today()))
Phone Calls Label: "New Admissions"
Emails Value: CountRows(Filter(Patients, DischargeDate = Today()))
Emails Label: "Discharges"
Meetings Value: CountRows(Filter(Surgeries, ScheduledDate = Today()))
Meetings Label: "Surgeries"
```

### Manufacturing Operations
Production efficiency and quality control metrics.

```javascript
// Circular KPI: Production Efficiency
Card Title: "Production Efficiency"
Current Value: Sum(Filter(ProductionLines, 
    OperationDate = Today()), UnitsProduced) / 
    Sum(Filter(ProductionLines, 
    OperationDate = Today()), TargetProduction) * 100
Target Value: 95
Display Format: "percentage"
Primary Color: "#FF8C00"

// Stat Control: Quality Score
Value: Average(Filter(QualityChecks, 
    CheckDate >= Today() - 7), QualityScore)
Label: "Weekly Quality Score"
Format: "percentage"
Trend: "up"
Primary Color: "#107C10"
```

### Education Analytics
Student performance and institutional metrics.

```javascript
// Triple KPI: Student Engagement
Card Title: "Student Engagement Metrics"
Phone Calls Value: Average(Filter(Students, 
    Semester = "Fall 2024"), AttendanceRate) * 100
Phone Calls Label: "Attendance %"
Emails Value: Average(Filter(Students, 
    Semester = "Fall 2024"), GPAScore)
Emails Label: "Average GPA"
Meetings Value: CountRows(Filter(Events, 
    EventDate >= Today() - 7 && EventType = "Extracurricular"))
Meetings Label: "Activities"
```

## 🔧 Advanced Configuration Patterns

### Dynamic Color Coding
Implement conditional formatting based on performance thresholds.

```javascript
// Dynamic Primary Color Based on Performance
Primary Color: Switch(
    PerformanceScore >= 90, "#107C10",  // Green for excellent
    PerformanceScore >= 75, "#FF8C00",  // Orange for good
    PerformanceScore >= 50, "#FFB900",  // Yellow for average
    "#D13438"                           // Red for poor
)
```

### Responsive Sizing
Adapt control sizes based on container dimensions.

```javascript
// Responsive Font Sizes
Font Size: If(Parent.Width > 400, 24, 
             If(Parent.Width > 300, 20, 16))

// Responsive Progress Width
Progress Width: If(Parent.Width > 500, 12, 
                  If(Parent.Width > 300, 8, 6))
```

### Data Aggregation Patterns
Common formulas for different aggregation needs.

```javascript
// Rolling 30-day Average
Rolling Average: Average(Filter(DataSource, 
    DateColumn >= Today() - 30), ValueColumn)

// Year-over-Year Growth
YoY Growth: (ThisYear.Value - LastYear.Value) / LastYear.Value * 100

// Cumulative Sum
Cumulative Total: Sum(Filter(DataSource, 
    DateColumn <= Today()), ValueColumn)

// Percentage of Goal
Goal Percentage: ActualValue / TargetValue * 100
```

## 📱 Mobile-Optimized Configurations

### Compact Layout for Mobile
Optimized settings for mobile device displays.

```javascript
// Mobile Triple KPI
Card Title: "Mobile Dashboard"
Background Style: "white"
Font Size: 16
Progress Width: 4
Show Progress: false  // Hide progress bars on small screens
Compact Mode: true

// Mobile Circular KPI
Display Format: "number"
Progress Width: 6
Font Size: 20
Show Percentage: false
Compact Display: true
```

## 🎨 Brand Customization Examples

### Corporate Brand Colors
Implement your organization's brand colors consistently.

```javascript
// Microsoft Brand Example
Primary Color: "#0078D4"      // Microsoft Blue
Secondary Color: "#F3F2F1"    // Light Gray
Title Color: "#323130"        // Dark Gray
Success Color: "#107C10"      // Green
Warning Color: "#FF8C00"      // Orange
Error Color: "#D13438"        // Red

// Gradient Backgrounds
Background: "linear-gradient(135deg, #0078D4 0%, #40E0D0 100%)"
```

---

**💡 Pro Tips:**
- Always test configurations with realistic data volumes
- Use consistent color schemes across all controls
- Implement proper error handling for missing data
- Test on multiple devices and screen sizes
- Document your configuration patterns for team consistency