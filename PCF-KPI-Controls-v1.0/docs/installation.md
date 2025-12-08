# Installation Guide - PCF KPI Controls

Complete step-by-step instructions for installing and configuring the PCF KPI Controls in your Power Platform environment.

## 📋 Prerequisites

### System Requirements
- **Power Platform Environment** with maker permissions
- **PowerApps Component Framework (PCF)** enabled
- **System Administrator** or **System Customizer** role
- **Modern Browser** (Edge 88+, Chrome 88+, Firefox 85+, Safari 14+)

### Environment Preparation
1. Verify PCF is enabled in your environment:
   - Go to [Power Platform Admin Center](https://admin.powerplatform.microsoft.com)
   - Select your environment
   - Navigate to **Settings** → **Features**
   - Ensure **PowerApps component framework for canvas apps** is **On**

## 🚀 Installation Process

### Step 1: Download the Solution Package
1. Navigate to the [Releases](../release/) folder
2. Download `KPI_Dashboard_Suite_v1.0.zip`
3. Save to your local machine

### Step 2: Import Solution to Power Platform
1. Open [Power Platform Admin Center](https://admin.powerplatform.microsoft.com)
2. Select your target environment
3. Go to **Solutions** → **Import Solution**
4. Click **Browse** and select `KPI_Dashboard_Suite_v1.0.zip`
5. Click **Next** and review the package information
6. Click **Import** (typically takes 2-5 minutes)
7. Wait for "Import successful" confirmation

### Step 3: Verify Installation
1. In the Power Platform Admin Center, go to **Solutions**
2. Confirm "KPI Dashboard Suite" appears in your solutions list
3. Click on the solution to verify all three controls are included:
   - BillWhalen.Controls.CircularKpiCard
   - BillWhalen.Controls.TripleKpiCard
   - BillWhalen.Controls.KpiStatControl

## 🎨 Configuration for Canvas Apps

### Enable Controls in Canvas Apps
1. Open **Power Apps Studio** ([make.powerapps.com](https://make.powerapps.com))
2. Create a new app or edit an existing canvas app
3. Go to **Insert** → **Get more components**
4. Select **Code components** tab
5. Find and add the KPI controls:
   - **Circular KPI Card** - Modern circular progress indicators
   - **Triple KPI Card** - Horizontal three-metric layout
   - **KPI Stat Control** - Statistical displays with trends

### Adding Controls to Your App
1. From the **Insert** menu, expand **Code components**
2. Click on any KPI control to add it to your screen
3. Resize and position as needed
4. Configure properties in the right panel

## 🏢 Configuration for Model-Driven Apps

### Enable Controls in Model-Driven Apps
1. Open your **Model-driven app designer**
2. Navigate to the entity form where you want KPI displays
3. Edit the form in the **Form Designer**
4. Add a **Text field** to the form (or use existing field)
5. Select the field and go to **Properties**
6. Click the **Controls** tab
7. Click **Add Control** and select your desired KPI control
8. Configure the control properties and data bindings
9. **Save** and **Publish** the form

### Field Configuration
- **For Circular KPI**: Use Number or Currency fields
- **For Triple KPI**: Use multiple Number/Currency fields  
- **For Stat Control**: Use Number, Currency, or Text fields

## ⚙️ Basic Configuration

### Circular KPI Card Quick Setup
```javascript
// Essential Properties
Current Value: YourDataSource.MetricValue
Target Value: YourDataSource.TargetValue (or static number)
Card Title: "Monthly Revenue"
Display Format: "currency" | "percentage" | "number"
Primary Color: "#0078D4" (hex color code)
```

### Triple KPI Card Quick Setup
```javascript
// Essential Properties
Phone Calls Value: YourDataSource.CallCount
Emails Value: YourDataSource.EmailCount
Meetings Value: YourDataSource.MeetingCount
Card Title: "Weekly Activity"
Background Style: "gradient" | "white" | "clear"
```

### KPI Stat Control Quick Setup
```javascript
// Essential Properties
Value: YourDataSource.StatValue
Label: "Performance Metric"
Trend: "up" | "down" | "neutral"
Format: "number" | "currency" | "percentage"
```

## 🔗 Data Source Integration

### Dataverse (Recommended)
- **Tables**: Opportunities, Accounts, Contacts, Activities
- **Views**: Create custom views for optimized data loading
- **Rollup Fields**: Use for calculated aggregations
- **Choice Fields**: For status and category mappings

### SharePoint Lists
- **Numeric Columns**: For values and counts
- **Calculated Columns**: For derived metrics
- **Date Columns**: For time-based filtering

### Excel/CSV Data
- **Power Query**: Use for data transformation
- **Refresh Schedules**: Set up automatic data updates
- **Data Types**: Ensure proper numeric formatting

### External APIs
- **Power Automate**: Create flows for API data retrieval
- **Custom Connectors**: For direct API integration
- **JSON Parsing**: Handle complex response structures

## 🎯 Performance Optimization

### Data Loading Best Practices
1. **Limit Record Counts**: Use Top(50) or similar filtering
2. **Use Indexes**: Ensure filtered fields are indexed
3. **Optimize Views**: Only include necessary columns
4. **Cache Results**: Store calculations in variables

### Control Optimization
1. **Appropriate Sizing**: Size controls based on container
2. **Color Consistency**: Use your brand's hex color codes
3. **Font Readability**: Ensure text is visible on backgrounds
4. **Mobile Testing**: Verify appearance on mobile devices

## 🔧 Troubleshooting

### Common Issues and Solutions

#### Control Not Visible
**Problem**: Control doesn't appear after adding to app
**Solution**: 
- Verify PCF is enabled in environment settings
- Check browser compatibility (use Edge or Chrome)
- Clear browser cache and refresh
- Ensure solution import completed successfully

#### Data Not Loading
**Problem**: Control shows but no data appears
**Solution**:
- Verify data source connections are active
- Check field bindings in control properties
- Ensure user has permissions to data source
- Test with static values first

#### Styling Issues
**Problem**: Colors or layout don't appear correctly
**Solution**:
- Use valid hex color codes (e.g., #0078D4)
- Check container sizing and positioning
- Verify font and background color contrast
- Test on different browsers and devices

#### Performance Problems
**Problem**: Controls load slowly or cause lag
**Solution**:
- Limit data to reasonable record counts (<100 rows)
- Use efficient formulas and filtering
- Optimize images and avoid complex calculations
- Test with realistic data volumes

### Advanced Troubleshooting

#### Browser Developer Tools
1. Press **F12** to open developer tools
2. Check **Console** tab for JavaScript errors
3. Review **Network** tab for failed data requests
4. Use **Performance** tab for timing analysis

#### Power Apps Monitor
1. Enable **Power Apps Monitor** in your app
2. Review data source call performance
3. Check for errors in formula evaluation
4. Analyze control rendering times

## 📱 Mobile Considerations

### Responsive Design
- Controls automatically adapt to screen sizes
- Test layouts on various device dimensions
- Consider simplified views for small screens
- Ensure touch targets are appropriately sized

### Performance on Mobile
- Use lower-resolution images when possible
- Minimize complex animations on slower devices
- Test with various network conditions
- Consider offline scenarios and error handling

## 🔐 Security Considerations

### Data Access
- Follow principle of least privilege for data access
- Use role-based security for sensitive metrics
- Implement proper authentication and authorization
- Regularly review and audit data permissions

### Privacy Compliance
- Consider GDPR, CCPA, and other privacy regulations
- Implement proper data retention policies
- Use appropriate data classification and labeling
- Document data processing activities

## 📞 Support Resources

### Getting Help
- **GitHub Issues**: Report bugs and request features
- **Power Platform Community**: Ask questions and share experiences
- **Microsoft Documentation**: Official PCF and Power Platform guides
- **Training Resources**: Microsoft Learn paths and modules

### Best Practices Documentation
- [Configuration Examples](./configuration-examples.md)
- [API Reference](./api-reference.md)
- [Troubleshooting Guide](./troubleshooting.md)

---

**Installation typically takes 10-15 minutes**  
**Always test in a development environment first**  
**Keep solution packages for backup and rollback purposes**