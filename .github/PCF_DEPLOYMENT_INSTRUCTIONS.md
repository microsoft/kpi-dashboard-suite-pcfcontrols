# PCF Control Deployment Instructions for Copilot

## CRITICAL LESSONS LEARNED

### 1. PCF Controls Do NOT Appear in Solution "Objects" View
- PCF controls are **Custom Controls** - they don't show up under the standard Objects panel in Power Apps
- To see controls: Go to **Settings > Solutions > [Solution] > Components > Custom Controls**
- Or verify via: Form editor when adding a control to a field

### 2. MSBuild CSS/Strings Directory Bug
When building solutions with `dotnet build`, MSBuild recursively scans for `ControlManifest.xml` files. If `css/` or `strings/` folders exist in `out/controls/`, it fails with:
```
ControlManifest.xml not found for control in ...\out\controls\css
```

**FIX**: After running `npm run build`, delete css/strings folders from output:
```powershell
Remove-Item "out\controls\css" -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item "out\controls\strings" -Recurse -Force -ErrorAction SilentlyContinue
```

### 3. PCF Controls MUST Have a Bound Property
Controls with ONLY `usage="input"` properties CANNOT be deployed as field controls.

**REQUIRED**: At least one property with `usage="bound"`:
```xml
<property name="sampleValue" display-name-key="Sample Value" 
          usage="bound" of-type-group="numbers" required="true" />
```

### 4. Demo Controls Need `control-type="standard"`
For controls that don't actually bind to data (demo/configurable versions):
```xml
<control namespace="..." constructor="..." version="..." 
         display-name-key="..." description-key="..." 
         control-type="standard">
```

### 5. Solution Building Workflow

#### Option A: Using `pac solution` commands (RECOMMENDED)
```powershell
# 1. Create solution project
mkdir MySolutionProject
cd MySolutionProject
pac solution init --publisher-name MyPublisher --publisher-prefix myp

# 2. Add control references
pac solution add-reference --path "..\MyControl1"
pac solution add-reference --path "..\MyControl2"

# 3. Edit src\Other\Solution.xml to set proper UniqueName and Version

# 4. Build each control first
cd ..\MyControl1
npm run build
# Remove problematic folders
Remove-Item "out\controls\css" -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item "out\controls\strings" -Recurse -Force -ErrorAction SilentlyContinue

# 5. Build solution
cd ..\MySolutionProject
dotnet build

# 6. Import
pac solution import --path "bin\Debug\MySolutionProject.zip" --force-overwrite
pac solution publish
```

#### Option B: Manual Solution Package
1. Create folder structure:
   ```
   MySolution/
   ├── [Content_Types].xml
   ├── solution.xml
   ├── customizations.xml
   └── Controls/
       └── namespace.ControlName/
           ├── ControlManifest.xml
           ├── bundle.js
           └── ControlName.css (if applicable)
   ```

2. **solution.xml** must include RootComponents:
   ```xml
   <RootComponents>
     <RootComponent type="66" schemaName="prefix_namespace.ControlName" behavior="0" />
   </RootComponents>
   ```

3. **customizations.xml** must include CustomControls:
   ```xml
   <CustomControls>
     <CustomControl Name="prefix_namespace.ControlName" ... />
   </CustomControls>
   ```

### 6. Verifying Deployment

Controls won't show in Objects panel. Verify with:

1. **Form Editor**: Edit a form, select a field, click "Add control" - your control should be listed
2. **Classic Solution Explorer**: Settings > Solutions > [Solution] > Components
3. **API Query**: Check `customcontrol` entity in Dataverse

### 7. Publisher Consistency

Always use the SAME publisher for all solutions in an org:
- Publisher Name: `BillWhalen`
- Publisher Prefix: `kpi`
- Option Value Prefix: `45786`

Controls are registered as: `kpi_BillWhalen.Controls.ControlName`

### 8. Common Errors

| Error | Cause | Fix |
|-------|-------|-----|
| "ControlManifest.xml not found for control in css" | MSBuild scanning css folder | Delete css/strings from out/controls |
| "Cannot add Root Component...not in target system" | Control not pushed/built | Build control first, then import solution |
| "An unexpected error occurred" | Usually missing bound property | Add `usage="bound"` property |
| Solution imports but shows empty | Controls are Custom Controls | Check via Form Editor, not Objects panel |

### 9. Full Demo Solution Build Script

```powershell
$controls = @("KpiStatControlDemo", "CircularKpiCardDemo", "TripleKpiCardDemo", 
              "EngagementScorecardDemo", "OpportunitySummaryDemo")

# Build all controls
foreach ($ctrl in $controls) {
    Push-Location $ctrl
    npm run build
    Remove-Item "out\controls\css" -Recurse -Force -ErrorAction SilentlyContinue
    Remove-Item "out\controls\strings" -Recurse -Force -ErrorAction SilentlyContinue
    Pop-Location
}

# Build solution
Push-Location DemoSolutionProject
dotnet build
Pop-Location

# Import
pac solution import --path "DemoSolutionProject\bin\Debug\DemoSolutionProject.zip" --force-overwrite
pac solution publish
```

## WHERE TO FIND CONTROLS AFTER DEPLOYMENT

1. Open any Model-Driven App
2. Edit a Form
3. Select a field (like a currency or number field)
4. Click "Add control" or "Change control"
5. Look for controls with names ending in "Demo" (for demo controls) or the regular names (for production controls)

The controls ARE there - they just don't show in the standard solution Objects view!
