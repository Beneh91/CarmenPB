# Ejecutar en PowerShell desde la carpeta del proyecto (carmen-abreu-web)
# 1. Edita $GitHubUser y $RepoName
# 2. Ejecuta: Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass; .\scripts\push-github.ps1

$GitHubUser = "TU_USUARIO"
$RepoName   = "carmen-abreu-web"

if ($GitHubUser -eq "TU_USUARIO") {
  Write-Host "Edita GitHubUser y RepoName en scripts/push-github.ps1" -ForegroundColor Yellow
  exit 1
}

$ProjectRoot = Split-Path -Parent $PSScriptRoot
Set-Location $ProjectRoot

if (-not (Test-Path .git)) {
  git init
  git branch -M main
}

git add -A
git status
$msg = Read-Host "Mensaje de commit [Enter para usar el predeterminado]"
if ([string]::IsNullOrWhiteSpace($msg)) { $msg = "Sitio web Carmen Abreu Marketing" }
git commit -m $msg 2>$null
if ($LASTEXITCODE -ne 0) {
  Write-Host "No hay cambios nuevos o falta configurar git user.name / user.email" -ForegroundColor Yellow
}

$remoteUrl = "https://github.com/$GitHubUser/$RepoName.git"
$hasOrigin = git remote get-url origin 2>$null
if (-not $hasOrigin) {
  git remote add origin $remoteUrl
} else {
  git remote set-url origin $remoteUrl
}

Write-Host ""
Write-Host "Repositorio remoto: $remoteUrl" -ForegroundColor Cyan
Write-Host "Tras el push, el repo publico sera: https://github.com/$GitHubUser/$RepoName" -ForegroundColor Cyan
Write-Host "GitHub Pages (rama main, raiz): https://$GitHubUser.github.io/$RepoName/" -ForegroundColor Cyan
Write-Host ""
git push -u origin main
