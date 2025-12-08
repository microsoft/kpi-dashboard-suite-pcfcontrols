# Power Platform Solution Creation Script
# Creates a complete solution package with Canvas App and Dataverse connections

Write-Host "Creating D365 Sales Seller Home Solution Package..." -ForegroundColor Green

# Solution details
$solutionName = "D365SellerHomeSolution"
$publisherPrefix = "sellerhome"
$version = "1.0.0.0"

# Create solution structure
Write-Host "Creating solution structure..." -ForegroundColor Yellow
pac solution init --publisher-name "SellerHomeDev" --publisher-prefix $publisherPrefix

# Add Canvas App to solution
Write-Host "Adding Canvas App to solution..." -ForegroundColor Yellow
pac canvas add-to-solution --canvas-app-name "D365SellerHome" --solution-name $solutionName

# Create security roles for D365 Sales table access
Write-Host "Creating security roles..." -ForegroundColor Yellow

$securityRole = @"
<?xml version="1.0" encoding="utf-8"?>
<ImportExportXml version="9.2.24021.204" SolutionPackageVersion="9.2" languagecode="1033">
  <Roles>
    <Role Name="Seller Home User" Id="$(New-Guid)">
      <RolePrivileges>
        <!-- Opportunity privileges -->
        <RolePrivilege Name="prvReadOpportunity" Level="User" />
        <RolePrivilege Name="prvWriteOpportunity" Level="User" />
        
        <!-- Account privileges -->
        <RolePrivilege Name="prvReadAccount" Level="User" />
        <RolePrivilege Name="prvWriteAccount" Level="User" />
        
        <!-- Lead privileges -->
        <RolePrivilege Name="prvReadLead" Level="User" />
        <RolePrivilege Name="prvWriteLead" Level="User" />
        
        <!-- Contact privileges -->
        <RolePrivilege Name="prvReadContact" Level="User" />
        <RolePrivilege Name="prvWriteContact" Level="User" />
        
        <!-- User privileges -->
        <RolePrivilege Name="prvReadSystemUser" Level="Global" />
      </RolePrivileges>
    </Role>
  </Roles>
</ImportExportXml>
"@

$securityRole | Out-File "SolutionPackage\SecurityRoles\SellerHomeUser.xml" -Encoding UTF8

# Create connection references
Write-Host "Creating connection references..." -ForegroundColor Yellow
New-Item -Path "SolutionPackage\ConnectionReferences" -ItemType Directory -Force

$connectionReference = @"
{
  "schemaVersion": "1.0.0.0",
  "connectionReferences": [
    {
      "logicalName": "cr_dataverse",
      "connectionId": "/providers/Microsoft.PowerApps/apis/shared_commondataserviceforapps",
      "displayName": "Dataverse",
      "description": "Connection to Dataverse for D365 Sales tables"
    },
    {
      "logicalName": "cr_office365users",
      "connectionId": "/providers/Microsoft.PowerApps/apis/shared_office365users",
      "displayName": "Office 365 Users",
      "description": "Connection to Office 365 for user information"
    }
  ]
}
"@

$connectionReference | Out-File "SolutionPackage\ConnectionReferences\connections.json" -Encoding UTF8

# Create deployment script
$deploymentScript = @"
# D365 Sales Seller Home Deployment Script

param(
    [Parameter(Mandatory=`$true)]
    [string]`$EnvironmentUrl,
    
    [Parameter(Mandatory=`$false)]
    [string]`$SolutionFile = "D365SellerHomeSolution.zip"
)

Write-Host "Starting deployment to `$EnvironmentUrl..." -ForegroundColor Green

# Authenticate
pac auth create --url `$EnvironmentUrl

# Import solution
Write-Host "Importing solution..." -ForegroundColor Yellow
pac solution import --path `$SolutionFile --force-overwrite

# Configure connections
Write-Host "Configuring connections..." -ForegroundColor Yellow
pac connection list --environment `$EnvironmentUrl

Write-Host "Deployment completed!" -ForegroundColor Green
Write-Host "Please configure the following:" -ForegroundColor Cyan
Write-Host "1. Assign 'Seller Home User' security role to users" -ForegroundColor White
Write-Host "2. Configure Dataverse connection in the Canvas App" -ForegroundColor White
Write-Host "3. Test KPI calculations with live data" -ForegroundColor White
"@

$deploymentScript | Out-File "deploy-seller-home.ps1" -Encoding UTF8

# Package solution
Write-Host "Packaging solution..." -ForegroundColor Yellow
pac solution pack --zipfile "$solutionName.zip" --folder "SolutionPackage" --packagetype Managed

Write-Host "Solution package created successfully!" -ForegroundColor Green
Write-Host "Files created:" -ForegroundColor Cyan
Write-Host "- $solutionName.zip (Solution package)" -ForegroundColor White
Write-Host "- deploy-seller-home.ps1 (Deployment script)" -ForegroundColor White
Write-Host "- Security roles and connection references" -ForegroundColor White