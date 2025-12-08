# KPI Statistics Control - Installation Guide

## 📦 Deployment Packages Available

Your PCF control has been successfully packaged and is ready for installation! Two versions have been created:

### 🔧 **Development/Testing Version** (Unmanaged)
- **File**: `Solution\bin\Debug\SimpleKPIControl_v1.2_Debug_Unmanaged.zip`
- **Size**: ~8.9 KB
- **Use for**: Development, testing, and customization environments
- **Features**: Can be modified and uninstalled easily, includes debug logging

### 🚀 **Production Version** (Managed)
- **File**: `Solution\bin\Release\SimpleKPIControl_v1.2_Managed.zip` 
- **Size**: ~7.1 KB
- **Use for**: Production environments
- **Features**: Protected from modification, cleaner deployment

## 🛠️ Installation Instructions

### Step 1: Access Your PowerApps Environment
1. Go to [Power Platform Admin Center](https://admin.powerplatform.microsoft.com/)
2. Select your target environment
3. Or go directly to [make.powerapps.com](https://make.powerapps.com)

### Step 2: Import the Solution
1. **Navigate to Solutions**:
   - In Power Apps maker portal, click **Solutions** in the left navigation
   
2. **Import Solution**:
   - Click **Import solution** at the top
   - Click **Browse** and select your ZIP file:
     - For testing: `Solution\bin\Debug\Solution.zip`
     - For production: `Solution\bin\Release\Solution.zip`
   
3. **Upload and Import**:
   - Click **Next** after the file uploads
   - Review the solution details
   - Click **Import** (this may take a few minutes)

### Step 3: Publish Customizations
1. After import completes, click **Publish all customizations**
2. Wait for publishing to complete

## 📱 Adding the Control to Your App

### For Model-Driven Apps:

1. **Open Your App**:
   - Go to **Apps** and select your model-driven app
   - Click **Edit** to open the app designer

2. **Edit Form**:
   - Navigate to **Data** → **Tables** → Select your table
   - Choose the form you want to modify
   - Click **Edit form**

3. **Add KPI Control**:
   - Select a numeric field (Currency, Decimal, Whole Number)
   - In the **Properties** panel, click **Components**
   - Select **+ Component** 
   - Choose **KPI Statistics Control**

4. **Configure Properties**:
   - **KPI Value**: Already bound to your selected field
   - **KPI Label**: Enter descriptive text (e.g., "Monthly Revenue")
   - **Format Type**: Choose Number, Currency, or Percentage
   - **Show Trend**: Enable if you want trend indicators
   - **Trend Value**: Bind to a comparison field (optional)
   - **Custom Color**: Enter red, green, blue, orange, or purple (optional)

5. **Save and Publish**:
   - Click **Save**
   - Click **Publish**

## 🎨 Configuration Examples

### Revenue KPI
```
KPI Value: [Revenue Amount Field]
KPI Label: "MONTHLY REVENUE" 
Format Type: Currency
Show Trend: Yes
Trend Value: [Previous Month Revenue]
Custom Color: green
```

### Satisfaction Score
```
KPI Value: [Satisfaction Score Field]  
KPI Label: "CUSTOMER SATISFACTION"
Format Type: Percentage
Show Trend: Yes
Trend Value: [Previous Quarter Score]
Custom Color: blue
```

### Order Count
```
KPI Value: [Order Count Field]
KPI Label: "ORDERS THIS MONTH"
Format Type: Number  
Show Trend: Yes
Trend Value: [Previous Month Orders]
Custom Color: purple
```

## 🔧 Troubleshooting

### Control Not Appearing
- Ensure the solution import completed successfully
- Verify customizations were published
- Check that you're editing the correct form
- Confirm the field type is numeric (Currency, Decimal, Whole Number)

### Styling Issues
- Refresh your browser cache (Ctrl+F5)
- Check if custom color name is spelled correctly
- Verify the control has enough space to display properly

### Permission Issues
- Ensure you have System Customizer or System Administrator role
- Check that your security role includes privileges for the target table

## 📋 Control Properties Reference

| Property | Type | Required | Purpose |
|----------|------|----------|---------|
| KPI Value | Number/Currency/Decimal | ✅ | Main value to display |
| KPI Label | Single Line Text | ❌ | Descriptive label |
| Format Type | Choice | ❌ | Number/Currency/Percentage |
| Show Trend | Yes/No | ❌ | Enable trend indicators |
| Trend Value | Number/Currency/Decimal | ❌ | Comparison value |
| Custom Color | Single Line Text | ❌ | Color theme name |

## 🔄 Updating the Control

To update the control with new features:
1. Build a new solution package following the same steps
2. Import the new solution (it will update the existing one)
3. Publish customizations
4. Refresh your app

## 📞 Support

If you encounter issues:
1. Check the browser console for error messages
2. Verify all required fields are properly configured
3. Ensure the PowerApps environment supports PCF controls
4. Test with a simple configuration first

---

**Your KPI Statistics Control is now ready to enhance your PowerApps experience! 🎉**