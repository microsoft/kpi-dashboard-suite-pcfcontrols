# Simple Dataverse Record Creator using curl
# This script creates demo engagement data using REST API calls

$dataverseUrl = "https://org6feab6b5.crm.dynamics.com"
$jsonFile = "demo-activities-data.json"

Write-Host "🚀 Creating Demo Engagement Records..." -ForegroundColor Cyan
Write-Host "🌐 Dataverse URL: $dataverseUrl" -ForegroundColor Yellow

# Get access token using Azure CLI
Write-Host "🔐 Getting access token..." -ForegroundColor Yellow
try {
    $token = az account get-access-token --resource $dataverseUrl --query accessToken -o tsv
    if ($LASTEXITCODE -ne 0) {
        throw "Failed to get access token"
    }
    Write-Host "✅ Access token obtained" -ForegroundColor Green
}
catch {
    Write-Host "❌ Failed to get access token. Please run 'az login' first" -ForegroundColor Red
    exit 1
}

# Read JSON data
if (-not (Test-Path $jsonFile)) {
    Write-Host "❌ JSON file not found: $jsonFile" -ForegroundColor Red
    exit 1
}

$data = Get-Content $jsonFile | ConvertFrom-Json

# Function to create record via curl
function New-DataverseRecord {
    param($entitySet, $recordData, $token, $baseUrl)
    
    $headers = @(
        "Authorization: Bearer $token"
        "Content-Type: application/json"
        "Accept: application/json"
        "OData-MaxVersion: 4.0"
        "OData-Version: 4.0"
    )
    
    $apiUrl = "$baseUrl/api/data/v9.2/$entitySet"
    $jsonBody = $recordData | ConvertTo-Json -Compress
    $tempFile = [System.IO.Path]::GetTempFileName()
    
    try {
        # Write JSON to temp file
        $jsonBody | Out-File -FilePath $tempFile -Encoding UTF8
        
        # Build curl command
        $headerArgs = $headers | ForEach-Object { "--header", $_ }
        
        # Execute curl
        $result = & curl -s -X POST $apiUrl @headerArgs --data "@$tempFile"
        
        if ($LASTEXITCODE -eq 0) {
            return $true
        } else {
            Write-Host "❌ Curl failed with exit code: $LASTEXITCODE" -ForegroundColor Red
            Write-Host "Response: $result" -ForegroundColor Gray
            return $false
        }
    }
    catch {
        Write-Host "❌ Error: $($_.Exception.Message)" -ForegroundColor Red
        return $false
    }
    finally {
        if (Test-Path $tempFile) {
            Remove-Item $tempFile -Force
        }
    }
}

# Create email records
Write-Host ""
Write-Host "📧 Creating email activities..." -ForegroundColor Cyan
$emailCount = 0
foreach ($email in $data.emails) {
    Write-Host "  Creating: $($email.subject)" -ForegroundColor Yellow
    if (New-DataverseRecord -entitySet "emails" -recordData $email -token $token -baseUrl $dataverseUrl) {
        $emailCount++
        Write-Host "  ✅ Email created successfully" -ForegroundColor Green
    }
    Start-Sleep -Seconds 1
}

# Create phone call records  
Write-Host ""
Write-Host "📞 Creating phone call activities..." -ForegroundColor Cyan
$phoneCount = 0
foreach ($phone in $data.phonecalls) {
    Write-Host "  Creating: $($phone.subject)" -ForegroundColor Yellow
    if (New-DataverseRecord -entitySet "phonecalls" -recordData $phone -token $token -baseUrl $dataverseUrl) {
        $phoneCount++
        Write-Host "  ✅ Phone call created successfully" -ForegroundColor Green
    }
    Start-Sleep -Seconds 1
}

# Summary
Write-Host ""
Write-Host "🎉 Demo Data Creation Complete!" -ForegroundColor Green
Write-Host "📊 Results:" -ForegroundColor Cyan
Write-Host "  • Emails created: $emailCount / $($data.emails.Count)" -ForegroundColor White
Write-Host "  • Phone calls created: $phoneCount / $($data.phonecalls.Count)" -ForegroundColor White  
Write-Host "  • Total activities: $($emailCount + $phoneCount)" -ForegroundColor White

Write-Host ""
Write-Host "🔄 Next Steps:" -ForegroundColor Yellow
Write-Host "  1. Wait 5-10 minutes for rollup field recalculation" -ForegroundColor White
Write-Host "  2. Refresh your Engagement Score control" -ForegroundColor White
Write-Host "  3. Check account timeline for new activities" -ForegroundColor White
Write-Host "  4. Demo should now show $($emailCount + $phoneCount) engagement touchpoints!" -ForegroundColor White