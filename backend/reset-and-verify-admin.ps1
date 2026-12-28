
$ErrorActionPreference = "Stop"

Set-Location "C:\CV\backend"

Write-Host "`nChecking admin accounts..."

docker compose exec -T portfolio-db psql `
    -U neda_portfolio_user `
    -d neda_portfolio `
    -c "SELECT id, full_name, email, role, is_active, (password_hash IS NOT NULL) AS has_password FROM admin_users ORDER BY id;"

if ($LASTEXITCODE -ne 0) {
    throw "Database check failed."
}

Write-Host "`nAdmin account check completed."
