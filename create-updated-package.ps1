# KPI Dashboard Suite v5.3.0 Package Creator
# Creates updated solution with TreeMap control

Write-Host "Creating KPI Dashboard Suite v5.3.0 with TreeMap Control..." -ForegroundColor Green

# Create temporary solution directory
$tempDir = "TempSolution"
$solutionDir = "$tempDir\KPI_Dashboard_Suite_v5_3_0"

# Clean and create directories
if (Test-Path $tempDir) { Remove-Item $tempDir -Recurse -Force }
New-Item -ItemType Directory -Path $solutionDir -Force | Out-Null
New-Item -ItemType Directory -Path "$solutionDir\Controls" -Force | Out-Null

Write-Host "Copying built controls..." -ForegroundColor Yellow

# Copy all built controls
Copy-Item "out\controls\*" -Destination "$solutionDir\Controls" -Recurse -Force

# Create solution XML with updated version
$solutionXml = @"
<?xml version="1.0" encoding="utf-8"?>
<ImportExportXml version="9.1.0.643" SolutionPackageVersion="9.1" languagecode="1033" generatedBy="PowerPlatformCLI">
  <SolutionManifest>
    <UniqueName>BillWhalenKPIDashboardSuite</UniqueName>
    <LocalizedNames>
      <LocalizedName description="KPI Dashboard Suite" languagecode="1033" />
    </LocalizedNames>
    <Descriptions>
      <Description description="Complete suite of professional PCF controls for KPI dashboards: KPI statistics, communication summary, engagement scorecards, opportunity tracking, and D3.js TreeMap visualization with enhanced styling and consistent heights" languagecode="1033" />
    </Descriptions>
    <Version>5.3.0</Version>
    <Managed>0</Managed>
    <Publisher>
      <UniqueName>BillWhalen</UniqueName>
      <LocalizedNames>
        <LocalizedName description="Bill Whalen" languagecode="1033" />
      </LocalizedNames>
      <Descriptions>
        <Description description="Custom PCF Controls by Bill Whalen" languagecode="1033" />
      </Descriptions>
      <CustomizationPrefix>kpi</CustomizationPrefix>
      <CustomizationOptionValuePrefix>45786</CustomizationOptionValuePrefix>
    </Publisher>
  </SolutionManifest>
</ImportExportXml>
"@

# Write solution XML
$solutionXml | Out-File "$solutionDir\solution.xml" -Encoding utf8

Write-Host "Creating ZIP package..." -ForegroundColor Yellow

# Create ZIP file
$zipPath = "KPI_Dashboard_Suite_v5_3_0_TreeMap_Unmanaged.zip"
if (Test-Path $zipPath) { Remove-Item $zipPath -Force }

Add-Type -AssemblyName System.IO.Compression.FileSystem
[System.IO.Compression.ZipFile]::CreateFromDirectory($solutionDir, $zipPath)

# Cleanup
Remove-Item $tempDir -Recurse -Force

Write-Host "Package created successfully: $zipPath" -ForegroundColor Green
Write-Host "Controls included:" -ForegroundColor Cyan
Write-Host "  - CircularKpiCard" -ForegroundColor White
Write-Host "  - EngagementScorecard" -ForegroundColor White  
Write-Host "  - KpiStatControl" -ForegroundColor White
Write-Host "  - OpportunitySummary" -ForegroundColor White
Write-Host "  - PipelineAttainment" -ForegroundColor White
Write-Host "  - TripleKpiCard" -ForegroundColor White
Write-Host "  - TreeMapKpiControl (NEW with D3.js)" -ForegroundColor Yellow

Write-Host "`nReady to import into your Power Platform environment!" -ForegroundColor Green