# Installation Guide - KPI Dashboard Suite

## Package Contents
- **KPI_Dashboard_Suite_PCF_Gallery_v6_1_0.zip**: Main solution package
- **PCF_GALLERY_README.md**: Complete documentation
- **INSTALLATION_GUIDE.md**: This installation guide
- **CONFIGURATION_EXAMPLES.md**: Configuration examples and use cases

## Installation Steps

### Prerequisites
- Power Platform environment with maker permissions
- PowerApps Component Framework enabled
- System Administrator or System Customizer role

### Step 1: Import Solution
1. Navigate to [Power Platform Admin Center](https://admin.powerplatform.microsoft.com)
2. Select your target environment
3. Go to **Solutions** > **Import Solution**
4. Upload **KPI_Dashboard_Suite_PCF_Gallery_v6_1_0.zip**
5. Follow the import wizard (typically 2-5 minutes)

### Step 2: Enable in Canvas Apps
1. Open Power Apps Studio
2. Create new app or edit existing app
3. Go to **Insert** > **Get more components** > **Code components**
4. Find and add:
   - **Circular KPI Card**
   - **Triple KPI Card** 
   - **KPI Stat Control**

### Step 3: Enable in Model-Driven Apps
1. Open your model-driven app in the designer
2. Edit any form where you want KPI displays
3. Add a **Text** field to the form
4. In field properties, go to **Controls** tab
5. **Add Control** > Select your KPI control
6. Configure data bindings and styling
7. Save and publish

## Quick Configuration

### Circular KPI Card
- **Current Value**: Bind to your metric field (e.g., Revenue, Count)
- **Target Value**: Bind to goal field or set static value
- **Card Title**: Set display name (e.g., "Monthly Revenue")
- **Display Format**: Choose currency, percentage, or number
- **Primary Color**: Set brand color (hex code)

### Triple KPI Card  
- **Value Fields**: Bind three metric fields
- **Labels**: Set descriptive names for each metric
- **Card Title**: Overall card header
- **Background Style**: Choose gradient, white, or clear
- **Accent Color**: Brand color for highlights

### KPI Stat Control
- **Value**: Primary metric to display
- **Label**: Descriptive name for the metric
- **Trend**: Optional trend indicator
- **Format**: Number formatting options

## Customization Tips
1. **Brand Colors**: Use your organization's hex colors
2. **Sizing**: Controls adapt to container size
3. **Multiple Cards**: Create dashboard layouts with multiple controls
4. **Data Refresh**: Controls automatically update with data changes

## Troubleshooting
- **Control not visible**: Check that PCF is enabled in environment
- **Data not loading**: Verify field bindings and permissions
- **Styling issues**: Ensure valid hex color codes
- **Performance**: Limit data to reasonable record counts

## Mobile Considerations
- Controls are responsive and mobile-friendly
- Test on different screen sizes
- Consider simplified layouts for mobile views

## Next Steps
1. Review **CONFIGURATION_EXAMPLES.md** for specific use cases
2. Create your first KPI dashboard
3. Share feedback and suggestions
4. Explore advanced customization options

---
*Installation typically takes 10-15 minutes | Test in development environment first*