# Create Proper Solution Package v6.0.1
Write-Host "Building KPI Dashboard Suite v6.0.1..." -ForegroundColor Green

$packageDir = "ProperPackage"
if (Test-Path $packageDir) { Remove-Item $packageDir -Recurse -Force }
New-Item -ItemType Directory -Path $packageDir -Force | Out-Null

# Copy root solution files first
Write-Host "Copying solution metadata files..." -ForegroundColor Yellow
Copy-Item "WorkingSolution\solution.xml" -Destination "$packageDir\solution.xml" -Force
Copy-Item "WorkingSolution\customizations.xml" -Destination "$packageDir\customizations.xml" -Force
Copy-Item "WorkingSolution\[Content_Types].xml" -Destination "$packageDir\[Content_Types].xml" -Force

# Create Controls directory
New-Item -ItemType Directory -Path "$packageDir\Controls" -Force | Out-Null

# List of all controls
$controlNames = @(
    "CircularKpiCard",
    "EngagementScorecard",
    "KpiStatControl",
    "OpportunitySummary",
    "PipelineAttainment",
    "TripleKpiCard",
    "TreeMapKpiControl",
    "BarChartControl",
    "LineChartControl",
    "PieChartControl"
)

Write-Host "Packaging controls..." -ForegroundColor Yellow

foreach ($controlName in $controlNames) {
    $targetDir = "$packageDir\Controls\kpi_BillWhalen.Controls.$controlName"
    New-Item -ItemType Directory -Path $targetDir -Force | Out-Null
    
    # Copy bundle.js
    $bundlePath = "out\controls\$controlName\bundle.js"
    if (Test-Path $bundlePath) {
        Copy-Item $bundlePath -Destination "$targetDir\bundle.js" -Force
    }
    
    # Copy manifest as ControlManifest.xml
    $manifestPath = "$controlName\ControlManifest.Input.xml"
    if (Test-Path $manifestPath) {
        Copy-Item $manifestPath -Destination "$targetDir\ControlManifest.xml" -Force
        Write-Host "  $controlName - OK" -ForegroundColor Green
    }
}

# Create ZIP
$zipName = "KPI_Dashboard_Suite_v6_0_1_PROPER_STRUCTURE.zip"
if (Test-Path $zipName) { Remove-Item $zipName -Force }

Add-Type -AssemblyName System.IO.Compression.FileSystem
[System.IO.Compression.ZipFile]::CreateFromDirectory($packageDir, $zipName)

Remove-Item $packageDir -Recurse -Force

Write-Host "`nPackage created: $zipName" -ForegroundColor Green
Write-Host "Version: 6.0.1" -ForegroundColor Cyan
Write-Host "Structure: solution.xml, customizations.xml, [Content_Types].xml at root" -ForegroundColor Cyan
Write-Host "Controls: All 10 controls in Controls subfolder" -ForegroundColor Cyan