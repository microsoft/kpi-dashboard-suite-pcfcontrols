# Troubleshooting Guide - PCF KPI Controls

Comprehensive troubleshooting guide for common issues, error messages, and resolution strategies for the PCF KPI Controls.

## 🚨 Common Issues & Quick Fixes

### Installation & Import Issues

#### ❌ Problem: Solution Import Fails
**Error Message**: "Solution import failed" or "Package validation errors"

**Possible Causes:**
- PCF not enabled in environment
- Insufficient permissions
- Corrupted solution file
- Environment version compatibility

**Solutions:**
1. **Enable PCF in Environment:**
   ```
   Admin Center → Environment → Settings → Features → 
   PowerApps Component Framework: ON
   ```

2. **Check User Permissions:**
   - Ensure you have **System Administrator** or **System Customizer** role
   - Verify **Solution Import** privileges are assigned

3. **Verify Solution File:**
   - Re-download the solution package
   - Check file integrity (should be ~2-5MB)
   - Try importing in a different browser

4. **Environment Compatibility:**
   - Ensure environment is updated to latest version
   - Try importing in a different environment first

#### ❌ Problem: Controls Not Visible After Import
**Error Message**: "Component not found" or controls missing from Insert menu

**Solutions:**
1. **Wait for Deployment:**
   - Allow 5-10 minutes for solution deployment to complete
   - Refresh browser and clear cache

2. **Verify Solution Status:**
   ```
   Power Platform Admin → Solutions → Check "KPI Dashboard Suite" status
   Should show "Installed" not "Installing"
   ```

3. **Check Component Registration:**
   - Go to **Solutions** → **KPI Dashboard Suite**
   - Verify all three controls are listed:
     - CircularKpiCard
     - TripleKpiCard  
     - KpiStatControl

### Control Display Issues

#### ❌ Problem: Control Shows But No Data
**Symptoms**: Control appears but values are blank or show "0"

**Diagnostic Steps:**
1. **Check Data Source Connection:**
   ```javascript
   // Test with static values first
   currentValue: 1234
   targetValue: 5000
   ```

2. **Verify Formula Syntax:**
   ```javascript
   // Common syntax errors
   ❌ Wrong: Sum(Opportunities.EstimatedValue)
   ✅ Correct: Sum(Opportunities, EstimatedValue)
   
   ❌ Wrong: Count(Activities)  
   ✅ Correct: CountRows(Activities)
   ```

3. **Test Data Source Permissions:**
   - Verify user has read access to data source
   - Check if filters are too restrictive
   - Test with simpler data source (static collection)

#### ❌ Problem: Controls Look Wrong/Distorted
**Symptoms**: Colors not showing, layout broken, text overlapping

**Solutions:**
1. **Check Color Values:**
   ```javascript
   // Use valid hex colors
   ❌ Wrong: primaryColor: "blue"
   ✅ Correct: primaryColor: "#0078D4"
   
   ❌ Wrong: primaryColor: "rgb(0,120,212)"
   ✅ Correct: primaryColor: "#0078D4"
   ```

2. **Verify Container Sizing:**
   ```javascript
   // Ensure adequate container size
   Minimum recommended sizes:
   - Circular KPI: 200x200 pixels
   - Triple KPI: 300x150 pixels
   - Stat Control: 150x100 pixels
   ```

3. **Check Browser Compatibility:**
   - Use Edge, Chrome, or Firefox (latest versions)
   - Avoid Internet Explorer
   - Clear browser cache and cookies

### Performance Issues

#### ❌ Problem: Controls Load Slowly
**Symptoms**: Long loading times, app becomes unresponsive

**Diagnostic Questions:**
- How many records in your data source?
- Are you using complex formulas?
- How many controls on the screen?

**Solutions:**
1. **Optimize Data Queries:**
   ```javascript
   // Limit record counts
   ❌ Slow: Sum(AllOpportunities, EstimatedValue)
   ✅ Fast: Sum(FirstN(Opportunities, 100), EstimatedValue)
   
   // Use efficient filtering
   ✅ Better: Sum(Filter(Opportunities, CloseDate >= Today()-30), EstimatedValue)
   ```

2. **Simplify Formulas:**
   ```javascript
   // Cache complex calculations
   // Instead of repeating complex formula, use variables:
   Set(MonthlyRevenue, Sum(Filter(Opportunities, 
       CloseDate >= DateAdd(Today(), -1, Months)), EstimatedValue));
   ```

3. **Reduce Control Count:**
   - Limit to 5-10 KPI controls per screen
   - Use navigation between dashboards instead of single screen

#### ❌ Problem: App Crashes or Freezes
**Error Message**: "Something went wrong" or browser becomes unresponsive

**Immediate Actions:**
1. **Refresh and Retry:**
   - Close all browser tabs
   - Clear cache (Ctrl+Shift+Delete)
   - Restart browser

2. **Check Browser Console:**
   - Press F12 → Console tab
   - Look for JavaScript errors
   - Screenshot errors for support

3. **Test in Incognito/Private Mode:**
   - Helps identify browser extension conflicts
   - Confirms if issue is browser-specific

### Data Binding Issues

#### ❌ Problem: Formulas Not Working
**Error Message**: "Invalid formula" or unexpected results

**Common Formula Fixes:**
```javascript
// Date filtering issues
❌ Wrong: Filter(Activities, CreatedOn = Today())
✅ Correct: Filter(Activities, 
    CreatedOn >= Today() && CreatedOn < Today() + 1)

// Aggregation with null values  
❌ Wrong: Average(Opportunities, EstimatedValue) // fails with nulls
✅ Correct: Average(Filter(Opportunities, 
    !IsBlank(EstimatedValue)), EstimatedValue)

// Text comparison issues
❌ Wrong: Filter(Accounts, Status = "Active") // case sensitive
✅ Correct: Filter(Accounts, Upper(Status) = "ACTIVE")
```

#### ❌ Problem: Numbers Not Formatting Correctly
**Symptoms**: Currency shows as numbers, percentages look wrong

**Solutions:**
1. **Check Display Format Property:**
   ```javascript
   // Ensure format matches data type
   displayFormat: "currency"  // for money values
   displayFormat: "percentage"  // for 0.75 → 75%
   displayFormat: "number"  // for counts/integers
   ```

2. **Verify Decimal Places:**
   ```javascript
   // Set appropriate decimal places
   decimalPlaces: 0  // for whole numbers
   decimalPlaces: 2  // for currency
   decimalPlaces: 1  // for percentages
   ```

### Model-Driven App Issues

#### ❌ Problem: Controls Not Showing in Forms
**Symptoms**: Controls don't appear in model-driven app forms

**Solutions:**
1. **Check Control Configuration:**
   - Open Form Designer
   - Select field with KPI control
   - Go to **Properties** → **Controls** tab
   - Verify control is added and configured

2. **Verify Field Type:**
   ```
   Supported field types:
   - Number (Whole Number, Decimal, Currency)
   - Text (for labels and formatting)
   ```

3. **Check Form Publishing:**
   - Save and publish the form
   - Clear browser cache
   - Wait 5-10 minutes for changes to propagate

#### ❌ Problem: Controls Show in Designer but Not Runtime
**Symptoms**: Controls visible in form designer but not when form loads

**Solutions:**
1. **Check User Permissions:**
   - Verify user has read access to the field
   - Ensure field is not hidden by security roles

2. **Verify Data Availability:**
   - Check if field has data in the record
   - Test with records that have values in bound fields

## 🔍 Advanced Troubleshooting

### Browser Developer Tools

#### Using Console for Debugging
```javascript
// Check for JavaScript errors
1. Press F12 → Console tab
2. Look for red error messages
3. Common error patterns:

// PCF-specific errors:
"Cannot read property 'getValue' of null"
→ Data binding issue, check property configuration

"Control not found"  
→ Solution import or registration issue

"Invalid color format"
→ Use hex colors like #0078D4
```

#### Network Tab Analysis
```
1. F12 → Network tab
2. Refresh page and look for:
   - Failed requests (red status codes)
   - Slow loading resources (>5 seconds)
   - 404 errors for control resources

3. Common network issues:
   - Large data queries (>1MB response)
   - Timeout errors (>30 seconds)
   - Authentication failures (401/403 errors)
```

### Power Apps Monitor

#### Enabling Monitor
```
1. Open your app in Power Apps Studio
2. Go to Advanced tools → Monitor
3. Click "Open monitor"
4. Reproduce the issue
5. Review events for:
   - Data source call failures
   - Formula evaluation errors  
   - Control lifecycle events
```

#### Reading Monitor Data
```
Event Types to Watch:
- Network: Data source calls and performance
- Control: PCF control events and errors
- Formula: Expression evaluation issues
- Error: Runtime exceptions and failures
```

### Solution Health Checker

#### Running Health Check
```
1. Go to Power Platform Admin Center
2. Select your environment
3. Go to Solutions
4. Select "KPI Dashboard Suite"
5. Click "Solution checker"
6. Review results for:
   - Performance issues
   - Security vulnerabilities
   - Best practice violations
```

## 📞 Getting Support

### Before Contacting Support

#### Information to Gather
```
1. Environment Details:
   - Environment URL
   - Region (US, Europe, etc.)
   - Environment version
   - Solution version installed

2. Error Information:
   - Exact error messages
   - Steps to reproduce
   - Screenshots of issues
   - Browser console errors

3. Configuration Details:
   - Control properties used
   - Data source information
   - Formula expressions
   - Expected vs actual behavior
```

#### Self-Service Resources

1. **GitHub Repository:**
   - Check existing issues
   - Review documentation
   - Submit new issues with details

2. **Power Platform Community:**
   - Search existing posts
   - Ask questions with specific details
   - Share screenshots and code

3. **Microsoft Documentation:**
   - PCF framework documentation
   - Power Apps troubleshooting guides
   - Power Platform best practices

### Creating Support Tickets

#### Effective Issue Reporting Template
```markdown
## Issue Description
Brief description of the problem

## Environment Information
- Environment URL: [your-env.crm.dynamics.com]
- Solution Version: [1.0.0]
- Browser: [Chrome 95.0.4638.69]
- User Role: [System Administrator]

## Steps to Reproduce
1. Step one
2. Step two  
3. Expected result vs actual result

## Error Messages
[Exact error text or screenshots]

## Configuration Used
```javascript
// Paste relevant control configuration
{
    currentValue: [your formula],
    targetValue: [your target],
    // ... other properties
}
```

## Troubleshooting Attempted
- [X] Cleared browser cache
- [X] Tested in different browser
- [X] Verified user permissions
- [ ] Other steps tried
```

## 🔧 Preventive Measures

### Development Best Practices

1. **Always Test in Development First:**
   - Create test environment
   - Use sample data
   - Test all scenarios before production

2. **Implement Proper Error Handling:**
   ```javascript
   // Use IfError for robust formulas
   currentValue: IfError(
       Sum(Filter(Opportunities, IsActive), EstimatedValue),
       0  // Default value if error occurs
   )
   ```

3. **Monitor Performance:**
   - Use Power Apps Monitor regularly
   - Set up performance alerts
   - Review and optimize slow queries

### Maintenance Checklist

#### Weekly
- [ ] Check for solution updates
- [ ] Review performance metrics
- [ ] Verify data source connections

#### Monthly  
- [ ] Review user feedback and issues
- [ ] Update documentation
- [ ] Test backup and recovery procedures

#### Quarterly
- [ ] Review and optimize formulas
- [ ] Update color schemes and branding
- [ ] Plan for new features and improvements

---

**🚨 Emergency Contacts:**
- **Critical Production Issues:** Contact your system administrator immediately
- **Data Loss or Security Concerns:** Follow your organization's incident response procedures
- **General Support:** Use GitHub issues or Power Platform Community forums

**⏰ Response Expectations:**
- **GitHub Issues:** 1-3 business days
- **Community Forums:** Community-driven response times
- **Critical Issues:** Follow your organization's escalation procedures