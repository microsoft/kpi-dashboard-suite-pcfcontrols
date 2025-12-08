# Fixed Complete Package Builder
Write-Host "Building Complete KPI Dashboard Suite v6.0.0..." -ForegroundColor Green

# Clean start
if (Test-Path "FixedPackage") { Remove-Item "FixedPackage" -Recurse -Force }
New-Item -ItemType Directory -Path "FixedPackage" -Force | Out-Null
New-Item -ItemType Directory -Path "FixedPackage\Controls" -Force | Out-Null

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

Write-Host "Processing controls..." -ForegroundColor Yellow

foreach ($controlName in $controlNames) {
    $targetDir = "FixedPackage\Controls\kpi_BillWhalen.Controls.$controlName"
    New-Item -ItemType Directory -Path $targetDir -Force | Out-Null
    
    # Copy bundle.js
    $bundlePath = "out\controls\$controlName\bundle.js"
    if (Test-Path $bundlePath) {
        Copy-Item $bundlePath -Destination "$targetDir\bundle.js" -Force
        Write-Host "  $controlName - bundle.js copied" -ForegroundColor Green
    }
    
    # Copy manifest
    $manifestPath = "$controlName\ControlManifest.Input.xml"
    if (Test-Path $manifestPath) {
        Copy-Item $manifestPath -Destination "$targetDir\ControlManifest.xml" -Force
        Write-Host "  $controlName - manifest copied" -ForegroundColor Green
    }
}

# Copy solution files
Copy-Item "WorkingSolution\solution.xml" -Destination "FixedPackage\solution.xml" -Force
Copy-Item "WorkingSolution\customizations.xml" -Destination "FixedPackage\customizations.xml" -Force  
Copy-Item "WorkingSolution\[Content_Types].xml" -Destination "FixedPackage\[Content_Types].xml" -Force

# Create ZIP
$zipName = "KPI_Dashboard_Suite_v6_0_0_COMPLETE_WITH_MANIFESTS.zip"
if (Test-Path $zipName) { Remove-Item $zipName -Force }

Add-Type -AssemblyName System.IO.Compression.FileSystem
[System.IO.Compression.ZipFile]::CreateFromDirectory("FixedPackage", $zipName)

Remove-Item "FixedPackage" -Recurse -Force

Write-Host "Package created: $zipName" -ForegroundColor Green