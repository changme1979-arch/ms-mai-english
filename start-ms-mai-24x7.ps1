$ErrorActionPreference = "SilentlyContinue"
$appDir = "C:\Users\tanho\.gemini\antigravity\scratch\ms-mai-english"
$cfExe = "C:\Users\tanho\.gemini\antigravity\scratch\bin\cloudflared.exe"
$cfToken = "eyJhIjoiMDY3YzhjMmUyNGJlMTQzY2Q2Y2YxYzJkZmJlNjE0NDgiLCJ0IjoiZmY0Mjc2MGQtNTVkMy00NmE4LWI4MDAtNGEzYmM3NTY4YTM5IiwicyI6Ik5tTTVNREkwWmpFdFpEY3pOUzAwTkRNeExUZzFPV1V0TjJNM05XSmhObVppTURReSJ9"

while ($true) {
    $pyProc = Get-CimInstance Win32_Process -Filter "Name like 'python%'" | Where-Object { $_.CommandLine -like "*server.py*" }
    if (-not $pyProc) {
        Start-Process -FilePath "python" -ArgumentList "server.py" -WorkingDirectory $appDir -WindowStyle Hidden
    }

    $cfProc = Get-Process -Name "cloudflared" -ErrorAction SilentlyContinue
    if (-not $cfProc) {
        Start-Process -FilePath $cfExe -ArgumentList "tunnel", "run", "--token", $cfToken -WindowStyle Hidden
    }

    Start-Sleep -Seconds 15
}
