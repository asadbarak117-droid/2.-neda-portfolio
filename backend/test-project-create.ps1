
$ErrorActionPreference = "Stop"

$projectDir = "C:\CV\backend"
$baseUrl = "http://127.0.0.1:5000"
$serverJob = $null
$bstr = [IntPtr]::Zero

try {
    # Start backend server
    $serverJob = Start-Job -ArgumentList $projectDir -ScriptBlock {
        param($dir)
        Set-Location $dir
        npm run dev
    }

    # Wait for server readiness
    $ready = $false

    for ($i = 0; $i -lt 30; $i++) {
        Start-Sleep -Seconds 1

        try {
            Invoke-RestMethod "$baseUrl/api/health" -TimeoutSec 2 | Out-Null
            $ready = $true
            break
        }
        catch {}
    }

    if (-not $ready) {
        throw "Backend did not start on port 5000."
    }

    Write-Host "Backend connected successfully."

    # Get admin credentials
    $email = Read-Host "Admin email"
    $securePassword = Read-Host "Admin password" -AsSecureString

    $bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR(
        $securePassword
    )

    $password = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($bstr)

    $session = New-Object Microsoft.PowerShell.Commands.WebRequestSession

    # Login
    $loginBody = @{
        email = $email
        password = $password
    } | ConvertTo-Json

    Invoke-RestMethod `
        -Uri "$baseUrl/api/auth/login" `
        -Method POST `
        -ContentType "application/json" `
        -Body $loginBody `
        -WebSession $session | Out-Null

    Write-Host "Admin login successful."

    # Create test project
    $slug = "debug-" + [guid]::NewGuid().ToString("N")

    $projectBody = @{
        title = "Portfolio Debug Test"
        slug = $slug
        summary = "Testing project creation."
        description = "Temporary test project."
        technologies = @("React", "TypeScript")
        status = "draft"
        isFeatured = $false
        sortOrder = 999
    } | ConvertTo-Json -Depth 5

    $created = Invoke-RestMethod `
        -Uri "$baseUrl/api/admin/projects" `
        -Method POST `
        -ContentType "application/json" `
        -Body $projectBody `
        -WebSession $session

    Write-Host "`nPROJECT CREATED SUCCESSFULLY:"
    $created | ConvertTo-Json -Depth 5
}
catch {
    Write-Host "`nREQUEST ERROR:"

    if ($_.ErrorDetails.Message) {
        Write-Host $_.ErrorDetails.Message
    }
    else {
        Write-Host $_.Exception.Message
    }
}
finally {
    if ($bstr -ne [IntPtr]::Zero) {
        [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr)
    }

    if ($serverJob) {
        Start-Sleep -Milliseconds 500

        Write-Host "`n========== BACKEND SERVER LOG =========="

        Stop-Job -Job $serverJob -ErrorAction SilentlyContinue

        Receive-Job -Job $serverJob -Keep 2>&1 |
            ForEach-Object { Write-Host $_ }

        Remove-Job -Job $serverJob -Force -ErrorAction SilentlyContinue
    }

    Remove-Variable password, securePassword, loginBody, projectBody `
        -ErrorAction SilentlyContinue
}
