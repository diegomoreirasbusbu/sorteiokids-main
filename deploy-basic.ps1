# Script basico para deploy do SorteKids
Write-Host "SorteKids - Deploy para GitHub" -ForegroundColor Green
Write-Host "===============================" -ForegroundColor Green

# Verificar se Git esta instalado
Write-Host "`nVerificando Git..." -ForegroundColor Yellow
try {
    $gitVersion = git --version
    Write-Host "Git encontrado: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "Git nao encontrado!" -ForegroundColor Red
    Write-Host "Baixe e instale o Git de: https://git-scm.com/download/win" -ForegroundColor Yellow
    exit 1
}

# Verificar se arquivo .env existe
if (Test-Path ".env") {
    Write-Host "Arquivo .env encontrado" -ForegroundColor Green
} else {
    Write-Host "Arquivo .env nao encontrado! Criando..." -ForegroundColor Yellow
    
    $envContent = "VITE_SUPABASE_URL=https://lekhtpqkwrghkjxnyxbe.supabase.co`nVITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imxla2h0cHFrd3JnaGtqeG55eGJlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA4MTU4MTcsImV4cCI6MjA3NjM5MTgxN30.rH9Q2Nk30m1RCzcrMYT64Cucfpz1BOrSoV3h-1gGTrQ`nVITE_APP_NAME=SorteKids`nVITE_APP_VERSION=1.0.0"
    
    $envContent | Out-File -FilePath ".env" -Encoding UTF8
    Write-Host "Arquivo .env criado!" -ForegroundColor Green
}

# Inicializar Git se necessario
if (-not (Test-Path ".git")) {
    Write-Host "`nInicializando Git..." -ForegroundColor Yellow
    git init
    Write-Host "Git inicializado" -ForegroundColor Green
} else {
    Write-Host "Git ja inicializado" -ForegroundColor Green
}

# Configurar Git
Write-Host "`nConfigurando Git..." -ForegroundColor Yellow
$userName = Read-Host "Digite seu nome para o Git"
$userEmail = Read-Host "Digite seu email para o Git"

git config --global user.name $userName
git config --global user.email $userEmail
Write-Host "Git configurado" -ForegroundColor Green

# Adicionar arquivos
Write-Host "`nAdicionando arquivos..." -ForegroundColor Yellow
git add .
Write-Host "Arquivos adicionados" -ForegroundColor Green

# Fazer commit
Write-Host "`nFazendo commit..." -ForegroundColor Yellow
git commit -m "SorteKids: Sistema completo com Supabase + Vercel - CORRIGIDO"
Write-Host "Commit realizado" -ForegroundColor Green

# Perguntar sobre repositorio GitHub
Write-Host "`nConfiguracao do GitHub:" -ForegroundColor Yellow
$githubUser = Read-Host "Digite seu username do GitHub"
$repoName = Read-Host "Digite o nome do repositorio (ou Enter para 'sortekids')"

if ([string]::IsNullOrWhiteSpace($repoName)) {
    $repoName = "sortekids"
}

# Adicionar remote
Write-Host "`nConectando ao GitHub..." -ForegroundColor Yellow
git remote add origin "https://github.com/$githubUser/$repoName.git"
Write-Host "Remote adicionado" -ForegroundColor Green

# Fazer push
Write-Host "`nFazendo push para GitHub..." -ForegroundColor Yellow
git branch -M main
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host "`nSUCESSO! Codigo enviado para GitHub!" -ForegroundColor Green
    Write-Host "=====================================" -ForegroundColor Green
    Write-Host "Proximos passos:" -ForegroundColor Yellow
    Write-Host "1. Acesse: https://vercel.com" -ForegroundColor Cyan
    Write-Host "2. Faca login com GitHub" -ForegroundColor Cyan
    Write-Host "3. Importe o repositorio: $githubUser/$repoName" -ForegroundColor Cyan
    Write-Host "4. Adicione as variaveis de ambiente:" -ForegroundColor Cyan
    Write-Host "   - VITE_SUPABASE_URL" -ForegroundColor White
    Write-Host "   - VITE_SUPABASE_ANON_KEY" -ForegroundColor White
    Write-Host "5. Deploy!" -ForegroundColor Cyan
    Write-Host "`nSua aplicacao estara em: https://$repoName.vercel.app" -ForegroundColor Green
} else {
    Write-Host "`nErro no push!" -ForegroundColor Red
    Write-Host "Verifique se o repositorio existe no GitHub" -ForegroundColor Yellow
}
