# Script PowerShell para deploy do SorteKids
# Execute como administrador se necessário

Write-Host "🚀 SorteKids - Deploy para GitHub + Vercel" -ForegroundColor Green
Write-Host "===============================================" -ForegroundColor Green

# Verificar se Git está instalado
Write-Host "`n📋 Verificando Git..." -ForegroundColor Yellow
try {
    $gitVersion = git --version
    Write-Host "✅ Git encontrado: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Git não encontrado!" -ForegroundColor Red
    Write-Host "📥 Baixe e instale o Git de: https://git-scm.com/download/win" -ForegroundColor Yellow
    Write-Host "🔄 Reinicie o PowerShell após a instalação" -ForegroundColor Yellow
    exit 1
}

# Verificar se estamos na pasta correta
$currentPath = Get-Location
Write-Host "`n📁 Pasta atual: $currentPath" -ForegroundColor Cyan

# Verificar se arquivo .env existe
if (Test-Path ".env") {
    Write-Host "✅ Arquivo .env encontrado" -ForegroundColor Green
} else {
    Write-Host "⚠️  Arquivo .env não encontrado!" -ForegroundColor Yellow
    Write-Host "📝 Criando arquivo .env..." -ForegroundColor Yellow
    
    $envContent = @"
VITE_SUPABASE_URL=https://lekhtpqkwrghkjxnyxbe.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imxla2h0cHFrd3JnaGtqeG55eGJlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA4MTU4MTcsImV4cCI6MjA3NjM5MTgxN30.rH9Q2Nk30m1RCzcrMYT64Cucfpz1BOrSoV3h-1gGTrQ
VITE_APP_NAME=SorteKids
VITE_APP_VERSION=1.0.0
"@
    
    $envContent | Out-File -FilePath ".env" -Encoding UTF8
    Write-Host "✅ Arquivo .env criado!" -ForegroundColor Green
}

# Inicializar Git se necessário
if (-not (Test-Path ".git")) {
    Write-Host "`n🔧 Inicializando Git..." -ForegroundColor Yellow
    git init
    Write-Host "✅ Git inicializado" -ForegroundColor Green
} else {
    Write-Host "✅ Git já inicializado" -ForegroundColor Green
}

# Configurar Git (se necessário)
Write-Host "`n👤 Configurando Git..." -ForegroundColor Yellow
$userName = Read-Host "Digite seu nome para o Git"
$userEmail = Read-Host "Digite seu email para o Git"

git config --global user.name $userName
git config --global user.email $userEmail
Write-Host "✅ Git configurado" -ForegroundColor Green

# Adicionar arquivos
Write-Host "`n📦 Adicionando arquivos..." -ForegroundColor Yellow
git add .
Write-Host "✅ Arquivos adicionados" -ForegroundColor Green

# Fazer commit
Write-Host "`n💾 Fazendo commit..." -ForegroundColor Yellow
git commit -m "SorteKids: Sistema completo com Supabase + Vercel"
Write-Host "✅ Commit realizado" -ForegroundColor Green

# Perguntar sobre repositório GitHub
Write-Host "`n🐙 Configuração do GitHub:" -ForegroundColor Yellow
$githubUser = Read-Host "Digite seu username do GitHub"
$repoName = Read-Host "Digite o nome do repositório (ou pressione Enter para 'sortekids')"

if ([string]::IsNullOrWhiteSpace($repoName)) {
    $repoName = "sortekids"
}

# Adicionar remote
Write-Host "`n🔗 Conectando ao GitHub..." -ForegroundColor Yellow
git remote add origin "https://github.com/$githubUser/$repoName.git"
Write-Host "✅ Remote adicionado" -ForegroundColor Green

# Fazer push
Write-Host "`n🚀 Fazendo push para GitHub..." -ForegroundColor Yellow
git branch -M main
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host "`n🎉 SUCESSO! Código enviado para GitHub!" -ForegroundColor Green
    Write-Host "===============================================" -ForegroundColor Green
    Write-Host "📋 Próximos passos:" -ForegroundColor Yellow
    Write-Host "1. Acesse: https://vercel.com" -ForegroundColor Cyan
    Write-Host "2. Faça login com GitHub" -ForegroundColor Cyan
    Write-Host "3. Importe o repositório: $githubUser/$repoName" -ForegroundColor Cyan
    Write-Host "4. Adicione as variáveis de ambiente:" -ForegroundColor Cyan
    Write-Host "   - VITE_SUPABASE_URL" -ForegroundColor White
    Write-Host "   - VITE_SUPABASE_ANON_KEY" -ForegroundColor White
    Write-Host "5. Deploy!" -ForegroundColor Cyan
    Write-Host "`n🌐 Sua aplicação estará em: https://$repoName.vercel.app" -ForegroundColor Green
} else {
    Write-Host "`n❌ Erro no push!" -ForegroundColor Red
    Write-Host "Verifique se o repositório existe no GitHub" -ForegroundColor Yellow
}

Write-Host "`n📖 Para mais detalhes, consulte: GUIA_GITHUB_DEPLOY.md" -ForegroundColor Cyan
