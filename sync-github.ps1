$ErrorActionPreference = "Stop"
$env:PATH = "C:\Users\oguzu\AppData\Local\Microsoft\WinGet\Packages\GitHub.cli_Microsoft.Winget.Source_8wekyb3d8bbwe\bin;$env:PATH"
$git = "C:\Users\oguzu\AppData\Local\Microsoft\WinGet\Packages\Git.MinGit_Microsoft.Winget.Source_8wekyb3d8bbwe\cmd\git.exe"
Set-Location "C:\Users\oguzu\Documents\mebi-etkinlikler"
python "C:\Users\oguzu\Documents\mebi-etkinlikler\build_catalog.py" | Out-Null
$status = & $git status --porcelain
if (-not $status) { exit 0 }
& $git add -A
$ts = Get-Date -Format "yyyy-MM-dd HH:mm"
& $git commit -m "Otomatik guncelleme: $ts"
& $git push -u origin main
