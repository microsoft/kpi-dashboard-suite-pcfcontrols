# KPI Dashboard Suite v6.0.0 with All D3 Controls Package Creator
# Creates complete solution with all original controls + all D3 visualization controls

Write-Host "Creating KPI Dashboard Suite v6.0.0 with Complete D3 Control Suite..." -ForegroundColor Green

# Create temporary solution directory
$tempDir = "TempD3Solution"
$solutionDir = "$tempDir\KPI_Dashboard_Suite_v6_0_0"

# Clean and create directories
if (Test-Path $tempDir) { Remove-Item $tempDir -Recurse -Force }
New-Item -ItemType Directory -Path $solutionDir -Force | Out-Null
New-Item -ItemType Directory -Path "$solutionDir\Controls" -Force | Out-Null

Write-Host "Copying all built controls..." -ForegroundColor Yellow

# Copy all original built controls from out directory
if (Test-Path "out\controls") {
    Copy-Item "out\controls\*" -Destination "$solutionDir\Controls" -Recurse -Force
    Write-Host "  ✓ Copied original controls from out directory" -ForegroundColor Green
}

# Copy specific D3 controls that were just built
$d3Controls = @(
    "BarChartControl",
    "LineChartControl", 
    "PieChartControl",
    "TreeMapKpiControl"
)

foreach ($control in $d3Controls) {
    $controlOutPath = "$control\out\$control"
    if (Test-Path $controlOutPath) {
        $targetPath = "$solutionDir\Controls\kpi_BillWhalen.Controls.$control"
        New-Item -ItemType Directory -Path $targetPath -Force | Out-Null
        Copy-Item "$controlOutPath\*" -Destination $targetPath -Recurse -Force
        Write-Host "  ✓ Copied $control (D3.js)" -ForegroundColor Green
    } else {
        Write-Host "  ⚠ Warning: $control not found at $controlOutPath" -ForegroundColor Yellow
    }
}

# Create updated solution XML with version 6.0.0
$solutionXml = '<?xml version="1.0" encoding="utf-8"?>
<ImportExportXml version="9.1.0.643" SolutionPackageVersion="9.1" languagecode="1033" generatedBy="PowerPlatformCLI">
  <SolutionManifest>
    <UniqueName>BillWhalenKPIDashboardSuite</UniqueName>
    <LocalizedNames>
      <LocalizedName description="KPI Dashboard Suite" languagecode="1033" />
    </LocalizedNames>
    <Descriptions>
      <Description description="Complete suite of professional PCF controls for KPI dashboards: KPI statistics, communication summary, engagement scorecards, opportunity tracking, TreeMap visualization, and interactive D3.js controls (Bar Chart, Line Chart, Pie Chart) with enhanced styling and consistent heights" languagecode="1033" />
    </Descriptions>
    <Version>6.0.0</Version>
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
</ImportExportXml>'

# Write solution XML
$solutionXml | Out-File "$solutionDir\solution.xml" -Encoding utf8

# Create [Content_Types].xml
$contentTypesXml = '<?xml version="1.0" encoding="utf-8"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="xml" ContentType="application/xml" />
  <Default Extension="zip" ContentType="application/zip" />
</Types>'

$contentTypesXml | Out-File "$solutionDir\[Content_Types].xml" -Encoding utf8

# Create customizations.xml with all controls listed
$customizationsXml = '<?xml version="1.0" encoding="utf-8"?>
<ImportExportXml version="9.1.0.643" SolutionPackageVersion="9.1" languagecode="1033" generatedBy="PowerPlatformCLI">
  <CustomControls>
    <!-- Original KPI Controls -->
    <CustomControl>
      <Name>CircularKpiCard</Name>
      <Version>1.0.0.0</Version>
    </CustomControl>
    <CustomControl>
      <Name>EngagementScorecard</Name>
      <Version>1.0.0.0</Version>
    </CustomControl>
    <CustomControl>
      <Name>KpiStatControl</Name>
      <Version>1.0.0.0</Version>
    </CustomControl>
    <CustomControl>
      <Name>OpportunitySummary</Name>
      <Version>1.0.0.0</Version>
    </CustomControl>
    <CustomControl>
      <Name>PipelineAttainment</Name>
      <Version>1.0.0.0</Version>
    </CustomControl>
    <CustomControl>
      <Name>TripleKpiCard</Name>
      <Version>1.0.0.0</Version>
    </CustomControl>
    <!-- D3.js Visualization Controls -->
    <CustomControl>
      <Name>TreeMapKpiControl</Name>
      <Version>1.0.0.0</Version>
    </CustomControl>
    <CustomControl>
      <Name>BarChartControl</Name>
      <Version>1.0.0.0</Version>
    </CustomControl>
    <CustomControl>
      <Name>LineChartControl</Name>
      <Version>1.0.0.0</Version>
    </CustomControl>
    <CustomControl>
      <Name>PieChartControl</Name>
      <Version>1.0.0.0</Version>
    </CustomControl>
  </CustomControls>
</ImportExportXml>'

$customizationsXml | Out-File "$solutionDir\customizations.xml" -Encoding utf8

# Create ZIP package
Write-Host "Creating ZIP package..." -ForegroundColor Yellow
$zipPath = "KPI_Dashboard_Suite_v6_0_0_Complete_D3_Unmanaged.zip"

# Remove existing zip if it exists
if (Test-Path $zipPath) { Remove-Item $zipPath -Force }

# Create ZIP using System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem
[System.IO.Compression.ZipFile]::CreateFromDirectory($solutionDir, $zipPath)

# Clean up temp directory
Remove-Item $tempDir -Recurse -Force

Write-Host "`nPackage created successfully: $zipPath" -ForegroundColor Green
Write-Host "`nAll Controls included:" -ForegroundColor Cyan
Write-Host "  Original Controls:" -ForegroundColor White
Write-Host "  - CircularKpiCard" -ForegroundColor Gray
Write-Host "  - EngagementScorecard" -ForegroundColor Gray
Write-Host "  - KpiStatControl" -ForegroundColor Gray
Write-Host "  - OpportunitySummary" -ForegroundColor Gray
Write-Host "  - PipelineAttainment" -ForegroundColor Gray
Write-Host "  - TripleKpiCard" -ForegroundColor Gray
Write-Host "`n  D3.js Visualization Controls:" -ForegroundColor White
Write-Host "  - TreeMapKpiControl (D3.js hierarchical data)" -ForegroundColor Yellow
Write-Host "  - BarChartControl (D3.js bar charts)" -ForegroundColor Yellow
Write-Host "  - LineChartControl (D3.js line/area charts)" -ForegroundColor Yellow
Write-Host "  - PieChartControl (D3.js pie/donut charts)" -ForegroundColor Yellow
Write-Host "`nVersion: 6.0.0" -ForegroundColor Magenta
Write-Host "Ready to import into your Power Platform environment!" -ForegroundColor Green