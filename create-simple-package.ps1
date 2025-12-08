# Simple D3 Package Creator
Write-Host "Creating KPI Dashboard Suite v6.0.0 with D3 Controls..." -ForegroundColor Green

# Create temp directory
$tempDir = "TempPackage"
if (Test-Path $tempDir) { Remove-Item $tempDir -Recurse -Force }
New-Item -ItemType Directory -Path $tempDir -Force | Out-Null

# Copy WorkingSolution as base
Write-Host "Copying base solution..." -ForegroundColor Yellow
Copy-Item "WorkingSolution\*" -Destination $tempDir -Recurse -Force

# Check if we have the out directory with built controls
if (Test-Path "out\controls") {
    Write-Host "Found built controls, copying..." -ForegroundColor Green
    
    # Get list of all control directories in out
    $controlDirs = Get-ChildItems "out\controls" -Directory
    foreach ($control in $controlDirs) {
        $targetPath = "$tempDir\Controls\$($control.Name)"
        if (!(Test-Path $targetPath)) {
            Write-Host "  Adding new control: $($control.Name)" -ForegroundColor Yellow
            Copy-Item $control.FullName -Destination $targetPath -Recurse -Force
        }
    }
}

# Create ZIP package
$zipPath = "KPI_Dashboard_Suite_v6_0_0_Complete_Unmanaged.zip"
Write-Host "Creating ZIP: $zipPath" -ForegroundColor Yellow

if (Test-Path $zipPath) { Remove-Item $zipPath -Force }
Add-Type -AssemblyName System.IO.Compression.FileSystem
[System.IO.Compression.ZipFile]::CreateFromDirectory($tempDir, $zipPath)

# Clean up
Remove-Item $tempDir -Recurse -Force

Write-Host "Package created successfully!" -ForegroundColor Green
Write-Host "Location: $zipPath" -ForegroundColor Cyan