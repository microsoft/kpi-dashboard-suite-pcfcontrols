# PCF Control Build & Deployment Instructions

## CRITICAL LESSONS LEARNED

### 1. PCF Control Manifest Requirements

**Every PCF control MUST have at least one `usage="bound"` property to be registered as a field control in Dataverse.**

```xml
<!-- WRONG - Control will fail to register -->
<control namespace="..." constructor="..." version="..." display-name-key="..." description-key="...">
  <property name="value" display-name-key="..." of-type="Whole.None" usage="input" />
</control>

<!-- CORRECT - Control will register properly -->
<control namespace="..." constructor="..." version="..." display-name-key="..." description-key="..." control-type="standard">
  <property name="sampleValue" display-name-key="..." of-type-group="numbers" usage="bound" required="true" />
  <property name="value" display-name-key="..." of-type="Whole.None" usage="input" />
</control>
```

**Key attributes:**
- `control-type="standard"` - Required for controls that work with multiple field types
- `usage="bound"` - At least ONE property must be bound for the control to register
- `of-type-group="numbers"` - Use type groups for flexibility (numbers, strings, etc.)

### 2. Build Output Directory Issue

**MSBuild scans subdirectories in `out/controls/` and fails if it finds css/strings folders**

The PCF build process copies css and strings folders into the output, which causes MSBuild to fail with:
```
error: ControlManifest.xml not found for control in ...\out\controls\css
```

**Solution:** Remove css/strings from output before building solution:
```powershell
# Clean output directories before solution build
Get-ChildItem -Path ".\*\out\controls" -Recurse -Directory | 
  Where-Object { $_.Name -in @('css','strings') } | 
  Remove-Item -Recurse -Force
```

### 3. Solution Building Process

**CORRECT workflow for creating a deployable PCF solution:**

1. **Build each control individually:**
   ```powershell
   cd ControlName
   npm run build
   cd ..
   ```

2. **Clean output directories:**
   ```powershell
   # Remove css/strings from out/controls folders
   Get-ChildItem -Path ".\ControlName\out\controls" -Recurse -Directory | 
     Where-Object { $_.Name -in @('css','strings') } | 
     Remove-Item -Recurse -Force
   ```

3. **Create solution project:**
   ```powershell
   mkdir MySolutionProject
   cd MySolutionProject
   pac solution init --publisher-name PublisherName --publisher-prefix prefix
   ```

4. **Add control references:**
   ```powershell
   pac solution add-reference --path "..\ControlName"
   ```

5. **Update Solution.xml** with proper UniqueName, LocalizedName, Description, and Version

6. **Build the solution:**
   ```powershell
   dotnet build
   ```

7. **Import to Dataverse:**
   ```powershell
   pac solution import --path "bin\Debug\SolutionName.zip" --force-overwrite
   pac solution publish
   ```

### 4. Solution.xml RootComponents

**PCF controls use `type="66"` in RootComponents:**

```xml
<RootComponents>
  <RootComponent type="66" schemaName="prefix_Namespace.ControlName" behavior="0" />
</RootComponents>
```

The `schemaName` format is: `{publisher_prefix}_{namespace}.{controlname}`

### 5. Customizations.xml CustomControl Entries

**Each control needs a CustomControl entry:**

```xml
<ImportExportXml>
  <CustomControls>
    <CustomControl Name="prefix_Namespace.ControlName" CompatibleDataTypes="0">
      <FileName>/Controls/prefix_Namespace.ControlName/ControlManifest.xml</FileName>
    </CustomControl>
  </CustomControls>
</ImportExportXml>
```

### 6. Verifying Controls in Environment

**PCF controls don't appear in the Solution "Objects" view in Power Apps!**

To verify controls are deployed:
1. Go to a Model-Driven App form editor
2. Select a field
3. Click "+ Component" 
4. The custom controls should appear in the list

Or use CLI:
```powershell
# This doesn't list individual controls - need to check via form editor
pac solution list
```

### 7. Common Errors and Fixes

| Error | Cause | Fix |
|-------|-------|-----|
| "ControlManifest.xml not found for control in css" | MSBuild scanning css subfolder | Remove css/strings from out/controls |
| "Cannot add Root Component ... not in target system" | Control not pushed to Dataverse | Push control first with `pac pcf push` or include in solution build |
| Solution imports but shows empty | Controls registered in Default Solution | Controls ARE there - they just don't show in Objects view |
| "An unexpected error occurred" | Usually manifest issues | Check for bound properties, control-type attribute |

### 8. Demo Control Pattern

For demo controls with static/configurable values:

1. Add `control-type="standard"` to control element
2. Add a bound property (can be any numeric field):
   ```xml
   <type-group name="numbers">
     <type>Whole.None</type>
     <type>Currency</type>
     <type>Decimal</type>
     <type>FP</type>
   </type-group>
   <property name="sampleValue" display-name-key="sampleValue_Display_Key" 
             of-type-group="numbers" usage="bound" required="true" />
   ```
3. All other properties should be `usage="input"` with default values
4. In the control code, use input properties for display, ignore the bound value

### 9. File Structure for Solution Package

```
SolutionProject/
├── src/
│   └── Other/
│       ├── Solution.xml
│       └── Customizations.xml
├── [Content_Types].xml (auto-generated)
└── SolutionProject.cdsproj
```

### 10. Publisher Consistency

**Always use the same publisher for all controls in a solution:**
- UniqueName: `BillWhalen`
- CustomizationPrefix: `kpi`
- CustomizationOptionValuePrefix: `45786`

Control schemaNames will be: `kpi_BillWhalen.Controls.ControlName`

## Quick Reference Commands

```powershell
# Build single control
cd ControlName && npm run build && cd ..

# Build all controls
Get-ChildItem -Directory | Where-Object { Test-Path "$($_.Name)\package.json" } | ForEach-Object { 
  Push-Location $_.Name; npm run build; Pop-Location 
}

# Create solution and add references
pac solution init --publisher-name BillWhalen --publisher-prefix kpi
pac solution add-reference --path "..\ControlName"

# Clean, build, import
dotnet build
pac solution import --path "bin\Debug\SolutionName.zip" --force-overwrite
pac solution publish

# Check connection
pac auth list
pac org who
```
