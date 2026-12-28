
$ErrorActionPreference = "Stop"

$email = Read-Host "Admin email"
$securePassword = Read-Host "New admin password (minimum 16 characters)" -AsSecureString

$bstr = [IntPtr]::Zero

try {
    $bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR(
        $securePassword
    )

    $plainPassword = [Runtime.InteropServices.Marshal]::PtrToStringBSTR(
        $bstr
    )

    $env:ADMIN_EMAIL = $email
    $env:ADMIN_PASSWORD = $plainPassword

    npx tsx .\src\scripts\resetAdminPassword.ts

    if ($LASTEXITCODE -ne 0) {
        throw "Password reset failed."
    }
}
finally {
    if ($bstr -ne [IntPtr]::Zero) {
        [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr)
    }

    Remove-Item Env:ADMIN_EMAIL -ErrorAction SilentlyContinue
    Remove-Item Env:ADMIN_PASSWORD -ErrorAction SilentlyContinue

    Remove-Variable plainPassword, securePassword -ErrorAction SilentlyContinue
}
