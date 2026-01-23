# Push PCF KPI Dashboard Suite to GitHub
# Repository: https://github.com/microsoft/kpi-dashboard-suite-pcfcontrols

Write-Host "=== Pushing KPI Dashboard Suite to GitHub ===" -ForegroundColor Cyan
Write-Host ""

# Check if git is configured
$gitUser = git config user.name
$gitEmail = git config user.email

if (-not $gitUser -or -not $gitEmail) {
    Write-Host "Git user configuration not found. Please configure:" -ForegroundColor Yellow
    Write-Host "  git config --global user.name 'Your Name'" -ForegroundColor White
    Write-Host "  git config --global user.email 'your.email@microsoft.com'" -ForegroundColor White
    Write-Host ""
    exit 1
}

Write-Host "Git configured as: $gitUser <$gitEmail>" -ForegroundColor Green
Write-Host ""

# Add remote
Write-Host "Setting up remote repository..." -ForegroundColor Yellow
git remote remove origin 2>$null
git remote add origin https://github.com/microsoft/kpi-dashboard-suite-pcfcontrols.git

# Show what will be committed
Write-Host ""
Write-Host "Files to be committed:" -ForegroundColor Yellow
git add -A
git status --short

Write-Host ""
Write-Host "Ready to commit and push!" -ForegroundColor Green
Write-Host ""

# Commit
$commitMessage = "Initial commit: PCF KPI Dashboard Suite v6.0.0

- 7 professional PCF controls for Power Platform
- KpiStatControl, TripleKpiCard, CircularKpiCard
- EngagementScorecard, OpportunitySummary, PipelineAttainment
- TreeMapKpiControl with D3.js visualization
- Complete documentation and build scripts
- Ultra-compact 150px designs for maximum dashboard density"

Write-Host "Creating commit..." -ForegroundColor Yellow
git commit -m $commitMessage

# Check if main or master
Write-Host ""
Write-Host "Renaming branch to 'main'..." -ForegroundColor Yellow
git branch -M main

# Push
Write-Host ""
Write-Host "Pushing to GitHub..." -ForegroundColor Yellow
Write-Host "Repository: https://github.com/microsoft/kpi-dashboard-suite-pcfcontrols" -ForegroundColor Cyan
Write-Host ""

git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "=== SUCCESS! ===" -ForegroundColor Green
    Write-Host ""
    Write-Host "Your repository has been pushed to:" -ForegroundColor Green
    Write-Host "https://github.com/microsoft/kpi-dashboard-suite-pcfcontrols" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Yellow
    Write-Host "1. Visit the repository URL above" -ForegroundColor White
    Write-Host "2. Verify all files are present" -ForegroundColor White
    Write-Host "3. Consider creating a Release with a solution ZIP file" -ForegroundColor White
    Write-Host "4. Add topics/tags for discoverability" -ForegroundColor White
} else {
    Write-Host ""
    Write-Host "=== PUSH FAILED ===" -ForegroundColor Red
    Write-Host ""
    Write-Host "Possible reasons:" -ForegroundColor Yellow
    Write-Host "1. You may need to authenticate with GitHub" -ForegroundColor White
    Write-Host "2. You may need repository permissions" -ForegroundColor White
    Write-Host "3. The repository may not exist yet" -ForegroundColor White
    Write-Host ""
    Write-Host "For authentication, you may need to:" -ForegroundColor Yellow
    Write-Host "- Use GitHub Desktop" -ForegroundColor White
    Write-Host "- Use a Personal Access Token (PAT)" -ForegroundColor White
    Write-Host "- Use SSH keys" -ForegroundColor White
}
