# KPI Dashboard Suite - PCF Gallery Package Creator
# This script creates a comprehensive package for PCF Gallery submission

Write-Host "🎯 Creating KPI Dashboard Suite for PCF Gallery..." -ForegroundColor Green

# Set variables
$ProjectRoot = Get-Location
$PackageName = "KPI_Dashboard_Suite_PCF_Gallery_v6_1_0"
$PackageDate = Get-Date -Format "yyyy-MM-dd"
$TempDir = Join-Path $ProjectRoot "temp_gallery_package"
$OutputDir = Join-Path $ProjectRoot "PCF_Gallery_Package"

# Clean up any existing temp directories
if (Test-Path $TempDir) {
    Remove-Item $TempDir -Recurse -Force
}
if (Test-Path $OutputDir) {
    Remove-Item $OutputDir -Recurse -Force
}

# Create directories
New-Item -ItemType Directory -Path $TempDir -Force | Out-Null
New-Item -ItemType Directory -Path $OutputDir -Force | Out-Null

Write-Host "📦 Building PCF controls..." -ForegroundColor Yellow

# Build the solution
try {
    npm run rebuild
    Write-Host "✅ PCF controls built successfully" -ForegroundColor Green
} catch {
    Write-Host "❌ Failed to build PCF controls" -ForegroundColor Red
    exit 1
}

# Build the solution package
Write-Host "📦 Creating solution package..." -ForegroundColor Yellow
try {
    Set-Location "Solution"
    dotnet build
    Set-Location $ProjectRoot
    Write-Host "✅ Solution package created successfully" -ForegroundColor Green
} catch {
    Write-Host "❌ Failed to create solution package" -ForegroundColor Red
    Set-Location $ProjectRoot
    exit 1
}

# Copy the main solution zip
$SolutionZip = Join-Path "Solution" "bin" "Debug" "Solution.zip"
if (Test-Path $SolutionZip) {
    Copy-Item $SolutionZip (Join-Path $OutputDir "$PackageName.zip")
    Write-Host "✅ Solution package copied" -ForegroundColor Green
} else {
    Write-Host "❌ Solution.zip not found at $SolutionZip" -ForegroundColor Red
    exit 1
}

# Create documentation package
Write-Host "📚 Creating documentation package..." -ForegroundColor Yellow

# Create a comprehensive README for PCF Gallery
$GalleryReadme = @'
# KPI Dashboard Suite for Power Platform

## Overview
A comprehensive collection of modern, customizable KPI dashboard controls for Power Apps and Dynamics 365. Perfect for creating executive dashboards, sales performance tracking, and business intelligence displays.

## What's Included

### 1. Circular KPI Card
Visual Style: Modern circular progress indicators with gradient fills
Use Cases: Revenue tracking, goal progress, completion rates
Features: 
- Animated circular progress bars
- Customizable colors and formatting (currency, percentage, numbers)
- Activity breakdown display
- Responsive design

### 2. Triple KPI Card  
Visual Style: Clean horizontal layout showing three metrics
Use Cases: Communication summaries, activity tracking, comparative metrics
Features:
- Side-by-side metric display
- Gradient or solid background options
- Configurable labels and colors
- Compact horizontal design

### 3. KPI Stat Control
Visual Style: Statistical display with trend indicators
Use Cases: Performance metrics, statistical analysis, data insights
Features:
- Trend indication (up/down/neutral)
- Statistical formatting options
- Clean, minimal design
- Flexible sizing

## Perfect For
- Sales Dashboards: Track revenue, opportunities, pipeline progress
- Executive Reporting: High-level KPI visualization for leadership
- Performance Management: Team and individual metric tracking  
- Business Intelligence: Key metric displays in model-driven apps
- Custom Dashboards: Flexible components for any industry

## Customization Options
- Colors: Full color customization for branding alignment
- Formats: Currency, percentage, number formatting
- Sizing: Responsive design adapts to container sizes
- Styling: Multiple visual themes and backgrounds
- Data Binding: Works with any Dataverse number/currency fields

## Technical Features
- Framework: Built with PowerApps Component Framework (PCF)
- Compatibility: Power Apps, Dynamics 365, Power Pages
- Performance: Optimized for fast loading and smooth animations
- Accessibility: WCAG compliant with screen reader support
- Mobile Ready: Responsive design works on all devices

## Data Integration
Seamlessly connects to:
- Dataverse tables and views
- Power BI datasets  
- SharePoint lists
- External APIs via Power Automate
- Excel data sources

## Quick Start
1. Import the solution package into your Power Platform environment
2. Add controls to your Power Apps canvas or model-driven forms
3. Bind to your data sources
4. Customize colors and formatting to match your brand
5. Publish and enjoy beautiful KPI displays!

## Demo Scenarios
- Seller Dashboard: Pipeline tracking with circular progress for revenue goals
- Manager Overview: Triple KPI showing team performance metrics
- Executive Summary: Statistical KPIs with trend indicators

## Support & Updates
- Regular updates with new features and improvements
- Community support through GitHub issues
- Compatible with latest Power Platform updates

## Version Information
Version: 6.1.0  
Release Date: '$PackageDate'
Compatibility: Power Apps, Dynamics 365, Power Pages  
Framework: PCF 1.3.0+

Built by Bill Whalen | Optimized for Power Platform | Ready for Production
'@

# Save the gallery README
$GalleryReadme | Out-File -FilePath (Join-Path $OutputDir "PCF_GALLERY_README.md") -Encoding UTF8

# Create installation guide
$InstallGuide = @'
# Installation Guide - KPI Dashboard Suite

## Package Contents
- KPI_Dashboard_Suite_PCF_Gallery_v6_1_0.zip: Main solution package
- PCF_GALLERY_README.md: Complete documentation
- INSTALLATION_GUIDE.md: This installation guide
- CONFIGURATION_EXAMPLES.md: Configuration examples and use cases

## Installation Steps

### Prerequisites
- Power Platform environment with maker permissions
- PowerApps Component Framework enabled
- System Administrator or System Customizer role

### Step 1: Import Solution
1. Navigate to Power Platform Admin Center (https://admin.powerplatform.microsoft.com)
2. Select your target environment
3. Go to Solutions > Import Solution
4. Upload KPI_Dashboard_Suite_PCF_Gallery_v6_1_0.zip
5. Follow the import wizard (typically 2-5 minutes)

### Step 2: Enable in Canvas Apps
1. Open Power Apps Studio
2. Create new app or edit existing app
3. Go to Insert > Get more components > Code components
4. Find and add:
   - Circular KPI Card
   - Triple KPI Card
   - KPI Stat Control

### Step 3: Enable in Model-Driven Apps
1. Open your model-driven app in the designer
2. Edit any form where you want KPI displays
3. Add a Text field to the form
4. In field properties, go to Controls tab
5. Add Control > Select your KPI control
6. Configure data bindings and styling
7. Save and publish

## Quick Configuration

### Circular KPI Card
- Current Value: Bind to your metric field (e.g., Revenue, Count)
- Target Value: Bind to goal field or set static value
- Card Title: Set display name (e.g., "Monthly Revenue")
- Display Format: Choose currency, percentage, or number
- Primary Color: Set brand color (hex code)

### Triple KPI Card  
- Value Fields: Bind three metric fields
- Labels: Set descriptive names for each metric
- Card Title: Overall card header
- Background Style: Choose gradient, white, or clear
- Accent Color: Brand color for highlights

### KPI Stat Control
- Value: Primary metric to display
- Label: Descriptive name for the metric
- Trend: Optional trend indicator
- Format: Number formatting options

## Customization Tips
1. Brand Colors: Use your organization hex colors
2. Sizing: Controls adapt to container size
3. Multiple Cards: Create dashboard layouts with multiple controls
4. Data Refresh: Controls automatically update with data changes

## Troubleshooting
- Control not visible: Check that PCF is enabled in environment
- Data not loading: Verify field bindings and permissions
- Styling issues: Ensure valid hex color codes
- Performance: Limit data to reasonable record counts

## Mobile Considerations
- Controls are responsive and mobile-friendly
- Test on different screen sizes
- Consider simplified layouts for mobile views

## Next Steps
1. Review CONFIGURATION_EXAMPLES.md for specific use cases
2. Create your first KPI dashboard
3. Share feedback and suggestions
4. Explore advanced customization options

Installation typically takes 10-15 minutes | Test in development environment first
'@

$InstallGuide | Out-File -FilePath (Join-Path $OutputDir "INSTALLATION_GUIDE.md") -Encoding UTF8

# Create configuration examples
$ConfigExamples = @'
# Configuration Examples - KPI Dashboard Suite

## Real-World Scenarios

### Scenario 1: Sales Revenue Dashboard
Use Case: Track monthly revenue progress against goals

#### Circular KPI Card Configuration
- Card Title: "Monthly Revenue"
- Current Value: Bind to sum_of_revenue field
- Target Value: Set to monthly goal (e.g., 500000)
- Display Format: "currency"
- Primary Color: "#0078D4" (Microsoft Blue)
- Activity Type 1: "Opportunities"
- Activity Count 1: Bind to opportunity count
- Activity Type 2: "Closed Won"
- Activity Count 2: Bind to won opportunity count

### Scenario 2: Team Activity Summary
Use Case: Show communication activities at a glance

#### Triple KPI Card Configuration
- Card Title: "Weekly Activity Summary" 
- Phone Calls Value: Bind to phone call count
- Phone Calls Label: "Calls Made"
- Emails Value: Bind to email count  
- Emails Label: "Emails Sent"
- Meetings Value: Bind to meeting count
- Meetings Label: "Meetings Held"
- Background Style: "gradient"
- Accent Color: "#107C10" (Success Green)

### Scenario 3: Pipeline Health Indicators
Use Case: Executive dashboard showing key pipeline metrics

#### Multiple KPI Stat Controls
1. Total Pipeline Value
   - Value: Bind to sum of opportunity estimates
   - Label: "Pipeline Value"
   - Format: Currency
   
2. Average Deal Size 
   - Value: Bind to calculated average
   - Label: "Avg Deal Size"
   - Format: Currency
   
3. Win Rate
   - Value: Bind to calculated percentage
   - Label: "Win Rate"
   - Format: Percentage

## Color Schemes

### Microsoft Brand Colors
- Primary Blue: #0078D4
- Success Green: #107C10  
- Warning Orange: #FF8C00
- Error Red: #D13438

### Salesforce-Inspired
- Primary: #1976D2
- Success: #4CAF50
- Warning: #FF9800  
- Accent: #9C27B0

### Professional Neutral
- Primary: #2C3E50
- Secondary: #34495E
- Accent: #3498DB
- Success: #27AE60

## Data Binding Examples

### Common Field Mappings
- Revenue Fields: estimatedvalue, actualvalue, totalamount
- Count Fields: opportunityid (count), accountid (count)
- Date Fields: createdon, modifiedon, scheduledstart
- Status Fields: statecode, statuscode

### Calculated Fields
Example: Win Rate Calculation
Create calculated field in view or use Power Automate
WinRate = (ClosedWon / TotalOpportunities) * 100

### Dynamic Targets
Example: Monthly Target Based on Annual Goal
MonthlyTarget = AnnualGoal / 12

## Refresh Patterns

### Auto-Refresh Setup
1. Use OnVisible triggers in canvas apps
2. Set up Power Automate flows for real-time updates
3. Configure Dataverse rollup fields for calculations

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
Revenue Progress Percentage: (Current_Revenue / Target_Revenue) * 100
Days Remaining in Period: DateDiff(Today(), EndOfMonth(Today()), Days)
Trend Indicator: If(Current > Previous, "UP", If(Current < Previous, "DOWN", "FLAT"))

### Integration Examples
- Power BI: Embed controls in Power BI reports
- SharePoint: Add to SharePoint pages
- Teams: Include in Teams apps and tabs
- Portals: Use in Power Pages for external dashboards

These examples provide starting points - customize based on your specific business needs
'@

$ConfigExamples | Out-File -FilePath (Join-Path $OutputDir "CONFIGURATION_EXAMPLES.md") -Encoding UTF8

# Create a package manifest
$PackageManifest = @'
{
  "packageName": "KPI Dashboard Suite",
  "version": "6.1.0",
  "publisher": "Bill Whalen",
  "releaseDate": "'$PackageDate'",
  "description": "Comprehensive KPI dashboard controls for Power Platform",
  "controls": [
    {
      "name": "CircularKpiCard",
      "displayName": "Circular KPI Card",
      "description": "Modern circular progress indicators for KPI tracking",
      "category": "Data Visualization"
    },
    {
      "name": "TripleKpiCard", 
      "displayName": "Triple KPI Card",
      "description": "Horizontal layout showing three metrics side-by-side",
      "category": "Data Visualization"
    },
    {
      "name": "KpiStatControl",
      "displayName": "KPI Stat Control", 
      "description": "Statistical display with trend indicators",
      "category": "Data Visualization"
    }
  ],
  "compatibility": {
    "powerApps": "Canvas and Model-driven apps",
    "dynamics365": "All Dynamics 365 applications", 
    "powerPages": "Power Pages sites",
    "framework": "PCF 1.3.0+"
  },
  "features": [
    "Responsive design",
    "Brand customization",
    "Multiple data formats",
    "Animation effects",
    "Accessibility compliant",
    "Mobile optimized"
  ]
}
'@

$PackageManifest | Out-File -FilePath (Join-Path $OutputDir "package-manifest.json") -Encoding UTF8

# Create submission checklist
$SubmissionChecklist = @'
# PCF Gallery Submission Checklist

## Package Preparation
- [ ] Solution Package: KPI_Dashboard_Suite_PCF_Gallery_v6_1_0.zip created
- [ ] Documentation: Comprehensive README and guides included
- [ ] Examples: Configuration examples provided
- [ ] Manifest: Package information documented

## Testing Completed
- [ ] Canvas Apps: Controls work in canvas applications
- [ ] Model-Driven: Controls function in model-driven forms
- [ ] Mobile: Responsive design tested on mobile devices
- [ ] Browsers: Cross-browser compatibility verified
- [ ] Data Binding: Various data sources tested
- [ ] Performance: Load testing with realistic data volumes

## Quality Standards
- [ ] Code Quality: Clean, commented, maintainable code
- [ ] Error Handling: Graceful handling of edge cases
- [ ] Accessibility: WCAG compliance verified
- [ ] Localization: Support for multiple languages/regions
- [ ] Security: No security vulnerabilities identified

## Documentation Standards  
- [ ] User Guide: Clear installation and configuration instructions
- [ ] Examples: Real-world use case examples
- [ ] Troubleshooting: Common issues and solutions documented
- [ ] API Reference: Property and method documentation

## Design Standards
- [ ] Visual Consistency: Professional, polished appearance
- [ ] Brand Flexibility: Customizable colors and styling
- [ ] Responsive: Adapts to different screen sizes
- [ ] Animation: Smooth, purposeful animations
- [ ] Loading States: Appropriate loading indicators

## Technical Requirements
- [ ] Framework Version: Compatible with PCF 1.3.0+
- [ ] Dependencies: No external dependencies or minimal dependencies
- [ ] Bundle Size: Optimized file sizes for fast loading
- [ ] Memory Usage: Efficient memory management
- [ ] Network: Minimal network calls, caching implemented

## Business Value
- [ ] Use Cases: Clear business scenarios identified
- [ ] ROI: Demonstrates value proposition
- [ ] Productivity: Improves user productivity
- [ ] Insights: Enables better business decision making

## Submission Ready
- [ ] Package Complete: All files included and organized
- [ ] Testing Complete: Comprehensive testing finished  
- [ ] Documentation Complete: All guides and examples ready
- [ ] Quality Assurance: Meets PCF Gallery standards

## Submission Process
1. Review Checklist: Ensure all items are completed
2. Final Testing: One more round of testing in clean environment
3. Package Upload: Submit to PCF Gallery portal
4. Description: Use content from PCF_GALLERY_README.md
5. Screenshots: Prepare 3-5 high-quality screenshots
6. Demo Video: Optional but recommended demo video

## Success Metrics  
- Professional appearance and functionality
- Clear value proposition for business users
- Easy installation and configuration
- Positive community feedback and adoption

Status: Ready for PCF Gallery Submission
'@

$SubmissionChecklist | Out-File -FilePath (Join-Path $OutputDir "SUBMISSION_CHECKLIST.md") -Encoding UTF8

# Copy additional helpful files
$FilesToCopy = @(
    "PCF-GALLERY-SUBMISSION.md",
    "INSTALLATION.md", 
    "README.md"
)

foreach ($file in $FilesToCopy) {
    if (Test-Path $file) {
        Copy-Item $file $OutputDir
        Write-Host "✅ Copied $file" -ForegroundColor Green
    }
}

# Create final summary
Write-Host ""
Write-Host "🎉 PCF Gallery Package Created Successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "📁 Package Location: $OutputDir" -ForegroundColor Cyan
Write-Host "📦 Main Package: $PackageName.zip" -ForegroundColor Cyan
Write-Host ""
Write-Host "📋 Package Contents:" -ForegroundColor Yellow
Write-Host "   • Solution package (.zip)" -ForegroundColor White
Write-Host "   • Comprehensive documentation" -ForegroundColor White  
Write-Host "   • Installation guide" -ForegroundColor White
Write-Host "   • Configuration examples" -ForegroundColor White
Write-Host "   • Submission checklist" -ForegroundColor White
Write-Host ""
Write-Host "🚀 Next Steps:" -ForegroundColor Yellow
Write-Host "   1. Review SUBMISSION_CHECKLIST.md" -ForegroundColor White
Write-Host "   2. Test package in clean environment" -ForegroundColor White
Write-Host "   3. Prepare screenshots/demo" -ForegroundColor White
Write-Host "   4. Submit to PCF Gallery" -ForegroundColor White
Write-Host ""
Write-Host "✨ Your KPI Dashboard Suite is ready for the PCF Gallery! ✨" -ForegroundColor Magenta