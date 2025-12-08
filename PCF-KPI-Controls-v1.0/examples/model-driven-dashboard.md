# Model-Driven App Dashboard Example

This example shows how to integrate PCF KPI Controls into model-driven app forms and dashboards for comprehensive business intelligence.

## 🎯 Overview

This example demonstrates:
- **Account Form Integration**: KPI controls on account forms showing account health
- **Opportunity Dashboard**: Real-time sales performance tracking
- **Contact Activity Summary**: Communication metrics per contact
- **System Dashboard**: Organization-wide KPIs

## 🏢 Account Form Integration

### Form Configuration
```
Entity: Account
Form: Main - Account Information  
Tab: Performance Metrics
Section: Account Health KPIs
```

### Circular KPI: Account Revenue
**Field Configuration:**
- **Base Field**: `new_accountrevenue` (Currency field)
- **Control**: BillWhalen.Controls.CircularKpiCard

**Control Properties:**
```xml
<control id="BillWhalen.Controls.CircularKpiCard" classid="{CIRCULAR-KPI-GUID}">
  <parameters>
    <currentValue>
      <bind attribute="new_accountrevenue" />
    </currentValue>
    <targetValue>
      <bind attribute="new_revenuetarget" />
    </targetValue>
    <cardTitle>
      <static>Account Revenue YTD</static>
    </cardTitle>
    <displayFormat>
      <static>currency</static>
    </displayFormat>
    <primaryColor>
      <static>#0078D4</static>
    </primaryColor>
    <showPercentage>
      <static>true</static>
    </showPercentage>
  </parameters>
</control>
```

### Triple KPI: Account Activities
**Field Configuration:**
- **Base Field**: `new_activitysummary` (Text field for display)
- **Control**: BillWhalen.Controls.TripleKpiCard

**Control Properties:**
```xml
<control id="BillWhalen.Controls.TripleKpiCard" classid="{TRIPLE-KPI-GUID}">
  <parameters>
    <cardTitle>
      <static>Recent Activity (30 Days)</static>
    </cardTitle>
    <phoneCallsValue>
      <bind attribute="new_callcount" />
    </phoneCallsValue>
    <phoneCallsLabel>
      <static>Phone Calls</static>
    </phoneCallsLabel>
    <emailsValue>
      <bind attribute="new_emailcount" />
    </emailsValue>
    <emailsLabel>
      <static>Emails</static>
    </emailsLabel>
    <meetingsValue>
      <bind attribute="new_meetingcount" />
    </meetingsValue>
    <meetingsLabel>
      <static>Meetings</static>
    </meetingsLabel>
    <backgroundStyle>
      <static>white</static>
    </backgroundStyle>
  </parameters>
</control>
```

## 📊 Opportunity Dashboard Configuration

### System Dashboard Setup
```
Dashboard Name: Sales Performance Dashboard
Dashboard Type: System Dashboard
Layout: 3-column layout
```

### Revenue Performance Chart
**Position**: Column 1, Row 1
**Chart Type**: Custom Component (Circular KPI)

**View Configuration:**
```sql
-- Create view: Active Opportunities Revenue
SELECT 
    SUM(estimatedvalue) as TotalRevenue,
    2500000 as TargetRevenue,
    COUNT(*) as OpportunityCount
FROM opportunitybase 
WHERE statecode = 0 
  AND estimatedclosedate >= DATEADD(year, -1, GETDATE())
```

### Sales Activity Metrics
**Position**: Column 2, Row 1  
**Chart Type**: Custom Component (Triple KPI)

**Multiple Views Required:**
```sql
-- View 1: Phone Call Count
SELECT COUNT(*) as CallCount
FROM activitypointerbase 
WHERE activitytypecode = 'phonecall'
  AND createdon >= DATEADD(day, -30, GETDATE())

-- View 2: Email Count  
SELECT COUNT(*) as EmailCount
FROM activitypointerbase
WHERE activitytypecode = 'email'
  AND createdon >= DATEADD(day, -30, GETDATE())

-- View 3: Meeting Count
SELECT COUNT(*) as MeetingCount  
FROM activitypointerbase
WHERE activitytypecode = 'appointment'
  AND createdon >= DATEADD(day, -30, GETDATE())
```

## 📋 Contact Form Enhancement

### Contact Performance Tab
**Tab Name**: Performance Insights
**Sections**: 
- Communication Summary
- Engagement Metrics
- Relationship Health

### Communication KPI Control
**Field**: `new_communicationsummary` (Multiple Lines of Text)
**Control**: Triple KPI Card

**Business Rules for Data Population:**
```javascript
// Business rule to calculate communication metrics
function calculateCommunicationMetrics() {
    // Get activities for this contact in last 30 days
    var contactId = Xrm.Page.data.entity.getId();
    
    // Retrieve phone calls
    var phoneCallsReq = "activities?$filter=_regardingobjectid_value eq " + contactId + 
        " and activitytypecode eq 'phonecall' and createdon ge " + 
        getThirtyDaysAgo() + "&$count=true";
    
    // Retrieve emails
    var emailsReq = "activities?$filter=_regardingobjectid_value eq " + contactId + 
        " and activitytypecode eq 'email' and createdon ge " + 
        getThirtyDaysAgo() + "&$count=true";
    
    // Retrieve meetings
    var meetingsReq = "activities?$filter=_regardingobjectid_value eq " + contactId + 
        " and activitytypecode eq 'appointment' and createdon ge " + 
        getThirtyDaysAgo() + "&$count=true";
    
    // Update fields with counts
    // These fields will be bound to the KPI control
}
```

### Engagement Score Stat Control
**Field**: `new_engagementscore` (Decimal Number)
**Control**: KPI Stat Control

**Calculated Field Formula:**
```
// Engagement score based on activity frequency and recency
(CallCount * 2) + (EmailCount * 1) + (MeetingCount * 3) + 
(DaysLastContact > 30 ? -10 : 0)
```

## 🏭 Organization Dashboard

### Executive Overview Dashboard
**Dashboard Type**: Power BI Dashboard with PCF Controls
**Audience**: Executives and Senior Management

### Key Performance Indicators

#### Revenue Performance (Circular KPI)
```xml
<control id="revenue-performance-kpi">
  <parameters>
    <currentValue>
      <bind dataset="organization-revenue" field="current_revenue" />
    </currentValue>
    <targetValue>
      <bind dataset="organization-revenue" field="target_revenue" />
    </targetValue>
    <cardTitle>
      <static>Organization Revenue (YTD)</static>
    </cardTitle>
    <displayFormat>
      <static>currency</static>
    </displayFormat>
    <primaryColor>
      <conditional>
        <condition field="performance_ratio">
          <case value=">= 1.0" color="#107C10" />
          <case value=">= 0.8" color="#FF8C00" />
          <default color="#D13438" />
        </condition>
      </conditional>
    </primaryColor>
  </parameters>
</control>
```

#### Team Performance (Triple KPI)
```xml
<control id="team-performance-kpi">
  <parameters>
    <cardTitle>
      <static>Team Performance Metrics</static>
    </cardTitle>
    <phoneCallsValue>
      <bind dataset="team-metrics" field="total_calls" />
    </phoneCallsValue>
    <phoneCallsLabel>
      <static>Total Calls</static>
    </phoneCallsLabel>
    <phoneCallsTarget>
      <bind dataset="team-metrics" field="calls_target" />
    </phoneCallsTarget>
    <emailsValue>
      <bind dataset="team-metrics" field="total_emails" />
    </emailsValue>
    <emailsLabel>
      <static>Total Emails</static>
    </emailsLabel>
    <emailsTarget>
      <bind dataset="team-metrics" field="emails_target" />
    </emailsTarget>
    <meetingsValue>
      <bind dataset="team-metrics" field="total_meetings" />
    </meetingsValue>
    <meetingsLabel>
      <static>Total Meetings</static>
    </meetingsLabel>
    <meetingsTarget>
      <bind dataset="team-metrics" field="meetings_target" />
    </meetingsTarget>
  </parameters>
</control>
```

## 🔄 Data Integration Patterns

### Real-Time Data Updates
**Plugin Registration:**
```csharp
// Plugin to update KPI fields when activities are created/updated
public class UpdateKpiMetrics : IPlugin
{
    public void Execute(IServiceProvider serviceProvider)
    {
        var context = (IPluginExecutionContext)serviceProvider.GetService(typeof(IPluginExecutionContext));
        var service = serviceProvider.GetService<IOrganizationServiceFactory>()
            .CreateOrganizationService(context.UserId);
        
        if (context.MessageName == "Create" || context.MessageName == "Update")
        {
            if (context.PrimaryEntityName == "activitypointer")
            {
                UpdateAccountActivityMetrics(service, context);
                UpdateContactActivityMetrics(service, context);
            }
        }
    }
    
    private void UpdateAccountActivityMetrics(IOrganizationService service, IPluginExecutionContext context)
    {
        // Calculate and update account activity counts
        // This feeds the Triple KPI control on account forms
    }
}
```

### Rollup Field Configuration
```sql
-- Rollup field for account revenue (feeds Circular KPI)
Source Entity: Opportunity
Target Entity: Account  
Rollup Field Type: SUM
Field to Aggregate: estimatedvalue
Filter: statecode = 1 AND estimatedclosedate >= THIS_YEAR
```

### FetchXML Queries for Complex Metrics
```xml
<!-- Query for opportunity pipeline health -->
<fetch aggregate="true">
  <entity name="opportunity">
    <attribute name="estimatedvalue" alias="pipeline_value" aggregate="sum" />
    <attribute name="opportunityid" alias="opportunity_count" aggregate="count" />
    <filter>
      <condition attribute="statecode" operator="eq" value="0" />
      <condition attribute="estimatedclosedate" operator="this-fiscal-year" />
    </filter>
    <link-entity name="account" from="accountid" to="customerid">
      <filter>
        <condition attribute="ownerid" operator="eq-userid" />
      </filter>
    </link-entity>
  </entity>
</fetch>
```

## 📱 Mobile Model-Driven App Integration

### Mobile Form Optimization
```xml
<!-- Mobile-optimized form layout -->
<form type="main">
  <tab name="overview" verticallayout="true">
    <section name="kpi-summary" columns="1">
      <!-- Single column layout for mobile -->
      <row>
        <cell id="revenue-kpi" colspan="1">
          <control id="BillWhalen.Controls.CircularKpiCard" />
        </cell>
      </row>
      <row>
        <cell id="activity-kpi" colspan="1">
          <control id="BillWhalen.Controls.TripleKpiCard" />
        </cell>
      </row>
    </section>
  </tab>
</form>
```

### Responsive Control Properties
```xml
<parameters>
  <compactMode>
    <static>true</static>
  </compactMode>
  <fontSize>
    <static>18</static>
  </fontSize>
  <progressWidth>
    <static>6</static>
  </progressWidth>
</parameters>
```

## 🔐 Security Configuration

### Field-Level Security
```
Entity: Account
Field: new_accountrevenue
Security Role: Sales Manager
Permissions: Read, Write

Entity: Account  
Field: new_revenuetarget
Security Role: Sales Director
Permissions: Read, Write
```

### Role-Based Dashboard Access
```xml
<!-- Security role configuration -->
<dashboard id="sales-performance-dashboard">
  <security>
    <role name="Sales Representative" access="read" />
    <role name="Sales Manager" access="read,write" />
    <role name="Sales Director" access="read,write,delete" />
  </security>
</dashboard>
```

## 🎨 Branding and Theming

### Corporate Color Scheme
```xml
<parameters>
  <!-- Primary brand colors -->
  <primaryColor>
    <static>#0078D4</static> <!-- Microsoft Blue -->
  </primaryColor>
  <secondaryColor>
    <static>#F3F2F1</static> <!-- Light Gray -->
  </secondaryColor>
  <titleColor>
    <static>#323130</static> <!-- Dark Gray -->
  </titleColor>
  
  <!-- Status colors -->
  <successColor>
    <static>#107C10</static> <!-- Green -->
  </successColor>
  <warningColor>
    <static>#FF8C00</static> <!-- Orange -->
  </warningColor>
  <errorColor>
    <static>#D13438</static> <!-- Red -->
  </errorColor>
</parameters>
```

### Conditional Formatting
```xml
<primaryColor>
  <conditional>
    <condition field="performance_percentage">
      <case value=">= 100" color="#107C10" />
      <case value=">= 80" color="#FF8C00" />
      <case value=">= 60" color="#FFB900" />
      <default color="#D13438" />
    </condition>
  </conditional>
</primaryColor>
```

## 📈 Performance Optimization

### Indexing Strategy
```sql
-- Create indexes for frequently queried fields
CREATE NONCLUSTERED INDEX IX_Activity_RegardingObject_CreatedOn
ON ActivityPointerBase (regardingobjectid, createdon)
INCLUDE (activitytypecode, statecode);

CREATE NONCLUSTERED INDEX IX_Opportunity_Account_CloseDate  
ON OpportunityBase (customerid, estimatedclosedate)
INCLUDE (estimatedvalue, statecode);
```

### View Optimization
```sql
-- Optimized view for KPI data
CREATE VIEW vw_AccountKPIMetrics AS
SELECT 
    a.accountid,
    a.name as account_name,
    ISNULL(rev.total_revenue, 0) as current_revenue,
    a.new_revenuetarget as target_revenue,
    ISNULL(act.call_count, 0) as call_count,
    ISNULL(act.email_count, 0) as email_count,
    ISNULL(act.meeting_count, 0) as meeting_count
FROM Account a
LEFT JOIN (
    SELECT 
        customerid,
        SUM(estimatedvalue) as total_revenue
    FROM Opportunity 
    WHERE statecode = 1 
      AND estimatedclosedate >= DATEADD(year, -1, GETDATE())
    GROUP BY customerid
) rev ON a.accountid = rev.customerid
LEFT JOIN (
    SELECT 
        regardingobjectid,
        SUM(CASE WHEN activitytypecode = 'phonecall' THEN 1 ELSE 0 END) as call_count,
        SUM(CASE WHEN activitytypecode = 'email' THEN 1 ELSE 0 END) as email_count,
        SUM(CASE WHEN activitytypecode = 'appointment' THEN 1 ELSE 0 END) as meeting_count
    FROM Activity
    WHERE createdon >= DATEADD(day, -30, GETDATE())
    GROUP BY regardingobjectid
) act ON a.accountid = act.regardingobjectid;
```

---

**🎯 Implementation Checklist:**
- [ ] Create custom fields for KPI metrics
- [ ] Configure rollup fields for automated calculations  
- [ ] Set up business rules or plugins for real-time updates
- [ ] Design form layouts with proper KPI control placement
- [ ] Test security roles and field-level permissions
- [ ] Optimize database indexes for KPI queries
- [ ] Configure mobile-friendly layouts
- [ ] Document control configurations for team members