$hookDir = Join-Path (Get-Location) '.git\hooks'
if (-not (Test-Path $hookDir)) {
    Write-Error ".git/hooks não encontrado. Execute este script na raiz do repositório.";
    exit 1
}
$target = Join-Path $hookDir 'post-commit'
$script = "#!/bin/sh`n# Push automático após cada commit`ngit push --quiet"
Set-Content -Path $target -Value $script -NoNewline -Encoding UTF8
Write-Host "Hook instalado em $target"
Write-Host "Observação: se usar Git Bash, o hook será executado automaticamente. Se usar outro ambiente, verifique permissões." 