# Configuration Examples - KPI Dashboard Suite

## Real-World Scenarios

### Scenario 1: Sales Revenue Dashboard
**Use Case**: Track monthly revenue progress against goals

#### Circular KPI Card Configuration
- **Card Title**: "Monthly Revenue"
- **Current Value**: Bind to `sum_of_revenue` field
- **Target Value**: Set to monthly goal (e.g., 500000)
- **Display Format**: "currency"
- **Primary Color**: "#0078D4" (Microsoft Blue)
- **Activity Type 1**: "Opportunities"
- **Activity Count 1**: Bind to opportunity count
- **Activity Type 2**: "Closed Won"
- **Activity Count 2**: Bind to won opportunity count

### Scenario 2: Team Activity Summary
**Use Case**: Show communication activities at a glance

#### Triple KPI Card Configuration
- **Card Title**: "Weekly Activity Summary" 
- **Phone Calls Value**: Bind to phone call count
- **Phone Calls Label**: "Calls Made"
- **Emails Value**: Bind to email count  
- **Emails Label**: "Emails Sent"
- **Meetings Value**: Bind to meeting count
- **Meetings Label**: "Meetings Held"
- **Background Style**: "gradient"
- **Accent Color**: "#107C10" (Success Green)

### Scenario 3: Pipeline Health Indicators
**Use Case**: Executive dashboard showing key pipeline metrics

#### Multiple KPI Stat Controls
1. **Total Pipeline Value**
   - Value: Bind to sum of opportunity estimates
   - Label: "Pipeline Value"
   - Format: Currency
   
2. **Average Deal Size** 
   - Value: Bind to calculated average
   - Label: "Avg Deal Size"
   - Format: Currency
   
3. **Win Rate**
   - Value: Bind to calculated percentage
   - Label: "Win Rate"
   - Format: Percentage

## Color Schemes

### Microsoft Brand Colors
- **Primary Blue**: #0078D4
- **Success Green**: #107C10  
- **Warning Orange**: #FF8C00
- **Error Red**: #D13438

### Salesforce-Inspired
- **Primary**: #1976D2
- **Success**: #4CAF50
- **Warning**: #FF9800  
- **Accent**: #9C27B0

### Professional Neutral
- **Primary**: #2C3E50
- **Secondary**: #34495E
- **Accent**: #3498DB
- **Success**: #27AE60

## Data Binding Examples

### Common Field Mappings
- **Revenue Fields**: `estimatedvalue`, `actualvalue`, `totalamount`
- **Count Fields**: `opportunityid` (count), `accountid` (count)
- **Date Fields**: `createdon`, `modifiedon`, `scheduledstart`
- **Status Fields**: `statecode`, `statuscode`

### Calculated Fields
```javascript
// Example: Win Rate Calculation
// Create calculated field in view or use Power Automate
WinRate = (ClosedWon / TotalOpportunities) * 100
```

### Dynamic Targets
```javascript
// Example: Monthly Target Based on Annual Goal
MonthlyTarget = AnnualGoal / 12
```

## Refresh Patterns

### Auto-Refresh Setup
1. Use **OnVisible** triggers in canvas apps
2. Set up **Power Automate** flows for real-time updates
3. Configure **Dataverse** rollup fields for calculations

### Manual Refresh Options
- Add refresh buttons to trigger data reload
- Use timer controls for periodic updates
- Implement pull-to-refresh on mobile

## Responsive Layouts

### Desktop Layout (1920x1080)
- 4 circular KPI cards per row
- Large font sizes and spacing
- Full detail text visible

### Tablet Layout (1024x768) 
- 2-3 KPI cards per row
- Medium font sizes
- Condensed activity text

### Mobile Layout (375x667)
- 1 KPI card per row (stacked)
- Smaller fonts but still readable
- Essential information only

## Performance Tips

### Data Optimization
- Limit initial data load to recent records
- Use indexed fields for filtering
- Implement paging for large datasets
- Cache calculations when possible

### Visual Optimization  
- Use web-safe colors for consistency
- Optimize images and icons
- Test with various data volumes
- Consider loading states

## Advanced Customizations

### Custom Formulas
```powerformula
// Revenue Progress Percentage
(Current_Revenue / Target_Revenue) * 100

// Days Remaining in Period
DateDiff(Today(), EndOfMonth(Today()), Days)

// Trend Indicator
If(Current > Previous, "↗️", If(Current < Previous, "↘️", "→"))
```

### Integration Examples
- **Power BI**: Embed controls in Power BI reports
- **SharePoint**: Add to SharePoint pages
- **Teams**: Include in Teams apps and tabs
- **Portals**: Use in Power Pages for external dashboards

---
*These examples provide starting points - customize based on your specific business needs*