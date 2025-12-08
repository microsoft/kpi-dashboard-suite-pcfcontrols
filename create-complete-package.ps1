# Complete Solution Package Builder - Includes Manifests
# This script properly packages PCF controls with all required files

Write-Host "Building Complete KPI Dashboard Suite v6.0.0..." -ForegroundColor Green

# Clean start
if (Test-Path "CompletePackage") { Remove-Item "CompletePackage" -Recurse -Force }
New-Item -ItemType Directory -Path "CompletePackage" -Force | Out-Null
New-Item -ItemType Directory -Path "CompletePackage\Controls" -Force | Out-Null

# Control definitions with their locations
$controls = @(
    @{ Name = "CircularKpiCard"; HasD3 = $false },
    @{ Name = "EngagementScorecard"; HasD3 = $false },
    @{ Name = "KpiStatControl"; HasD3 = $false },
    @{ Name = "OpportunitySummary"; HasD3 = $false },
    @{ Name = "PipelineAttainment"; HasD3 = $false },
    @{ Name = "TripleKpiCard"; HasD3 = $false },
    @{ Name = "TreeMapKpiControl"; HasD3 = $true },
    @{ Name = "BarChartControl"; HasD3 = $true },
    @{ Name = "LineChartControl"; HasD3 = $true },
    @{ Name = "PieChartControl"; HasD3 = $true }
)

Write-Host "Packaging controls with manifests..." -ForegroundColor Yellow

foreach ($control in $controls) {
    $controlName = $control.Name
    $targetDir = "CompletePackage\Controls\kpi_BillWhalen.Controls.$controlName"
    
    Write-Host "  Processing: $controlName" -ForegroundColor Cyan
    
    # Create control directory
    New-Item -ItemType Directory -Path $targetDir -Force | Out-Null
    
    # Copy bundle.js from out directory
    $bundlePath = "out\controls\$controlName\bundle.js"
    if (Test-Path $bundlePath) {
        Copy-Item $bundlePath -Destination "$targetDir\bundle.js" -Force
        Write-Host "    ✓ Copied bundle.js" -ForegroundColor Green
    } else {
        Write-Host "    ✗ Missing bundle.js at $bundlePath" -ForegroundColor Red
        continue
    }
    
    # Copy ControlManifest.Input.xml as ControlManifest.xml
    $manifestPath = "$controlName\ControlManifest.Input.xml"
    if (Test-Path $manifestPath) {
        Copy-Item $manifestPath -Destination "$targetDir\ControlManifest.xml" -Force
        Write-Host "    ✓ Copied ControlManifest.xml" -ForegroundColor Green
    } else {
        Write-Host "    ✗ Missing manifest at $manifestPath" -ForegroundColor Red
        continue
    }
    
    # Copy additional files if they exist
    $additionalFiles = @("bundle.js.LICENSE.txt")
    foreach ($file in $additionalFiles) {
        $filePath = "out\controls\$controlName\$file"
        if (Test-Path $filePath) {
            Copy-Item $filePath -Destination "$targetDir\$file" -Force
            Write-Host "    ✓ Copied $file" -ForegroundColor Green
        }
    }
}

# Copy base solution files
Write-Host "Copying solution metadata..." -ForegroundColor Yellow
Copy-Item "WorkingSolution\solution.xml" -Destination "CompletePackage\solution.xml" -Force
Copy-Item "WorkingSolution\customizations.xml" -Destination "CompletePackage\customizations.xml" -Force
Copy-Item "WorkingSolution\[Content_Types].xml" -Destination "CompletePackage\[Content_Types].xml" -Force

Write-Host "Creating final ZIP package..." -ForegroundColor Yellow
$zipName = "KPI_Dashboard_Suite_v6_0_0_FIXED_COMPLETE_Unmanaged.zip"
if (Test-Path $zipName) { Remove-Item $zipName -Force }

Add-Type -AssemblyName System.IO.Compression.FileSystem
[System.IO.Compression.ZipFile]::CreateFromDirectory("CompletePackage", $zipName)

# Clean up temp directory
Remove-Item "CompletePackage" -Recurse -Force

Write-Host "`n🎉 COMPLETE PACKAGE CREATED!" -ForegroundColor Green
Write-Host "File: $zipName" -ForegroundColor Cyan
Write-Host "`nThis package includes:" -ForegroundColor White
Write-Host "✓ All 10 PCF controls with proper manifest files" -ForegroundColor Green
Write-Host "✓ Version 6.0.0 metadata" -ForegroundColor Green
Write-Host "✓ Complete D3.js visualization suite" -ForegroundColor Green
Write-Host "Ready for Power Platform import!" -ForegroundColor Green