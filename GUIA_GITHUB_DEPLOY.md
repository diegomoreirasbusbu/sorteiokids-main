# 🚀 GUIA COMPLETO: GITHUB + VERCEL + SUPABASE

## 📋 **PASSO A PASSO COMPLETO:**

### **1. INSTALAR GIT (se não tiver)**

#### **Windows:**
1. Baixar: https://git-scm.com/download/win
2. Instalar com configurações padrão
3. Reiniciar o terminal/PowerShell

#### **Verificar instalação:**
```bash
git --version
```

### **2. CONFIGURAR CREDENCIAIS SUPABASE**

#### **2.1. Criar arquivo `.env`:**
1. Na raiz do projeto, criar arquivo `.env`
2. Copiar conteúdo de `supabase-config.txt`:
```bash
VITE_SUPABASE_URL=https://lekhtpqkwrghkjxnyxbe.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imxla2h0cHFrd3JnaGtqeG55eGJlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA4MTU4MTcsImV4cCI6MjA3NjM5MTgxN30.rH9Q2Nk30m1RCzcrMYT64Cucfpz1BOrSoV3h-1gGTrQ
VITE_APP_NAME=SorteKids
VITE_APP_VERSION=1.0.0
```

### **3. CONFIGURAR SUPABASE (IMPORTANTE!)**

#### **3.1. Executar Migrations:**
1. Acessar: https://supabase.com/dashboard/project/lekhtpqkwrghkjxnyxbe
2. Ir em **SQL Editor**
3. Clicar em **"New Query"**
4. Copiar e colar o conteúdo de `supabase/migrations/20251016011457_create_lottery_system.sql`
5. Clicar em **"Run"**
6. Repetir para `supabase/migrations/20251016012329_enable_realtime.sql`

### **4. INICIALIZAR GIT E FAZER PUSH**

#### **4.1. Abrir PowerShell/Terminal na pasta do projeto:**
```bash
cd "C:\Users\São Bento do Una\Desktop\sorteiokids-main"
```

#### **4.2. Inicializar Git:**
```bash
git init
```

#### **4.3. Configurar Git (primeira vez):**
```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu@email.com"
```

#### **4.4. Adicionar arquivos:**
```bash
git add .
```

#### **4.5. Fazer commit:**
```bash
git commit -m "SorteKids: Sistema completo com Supabase + Vercel"
```

#### **4.6. Criar repositório no GitHub:**
1. Acessar: https://github.com
2. Fazer login
3. Clicar em **"New repository"**
4. Nome: `sortekids`
5. Descrição: `Sistema de sorteio em tempo real com Supabase`
6. **NÃO** marcar "Add README" (já temos)
7. Clicar em **"Create repository"**

#### **4.7. Conectar e fazer push:**
```bash
# Substituir SEU_USUARIO pelo seu username do GitHub
git remote add origin https://github.com/SEU_USUARIO/sortekids.git
git branch -M main
git push -u origin main
```

### **5. DEPLOY NA VERCEL**

#### **5.1. Acessar Vercel:**
1. Ir em: https://vercel.com
2. Fazer login com GitHub
3. Clicar em **"Add New"** → **"Project"**

#### **5.2. Importar projeto:**
1. Selecionar repositório `sortekids`
2. Clicar em **"Import"**

#### **5.3. Configurar variáveis de ambiente:**
1. Na seção **"Environment Variables"**
2. Adicionar:
   - **Name**: `VITE_SUPABASE_URL`
   - **Value**: `https://lekhtpqkwrghkjxnyxbe.supabase.co`
3. Adicionar:
   - **Name**: `VITE_SUPABASE_ANON_KEY`
   - **Value**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imxla2h0cHFrd3JnaGtqeG55eGJlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA4MTU4MTcsImV4cCI6MjA3NjM5MTgxN30.rH9Q2Nk30m1RCzcrMYT64Cucfpz1BOrSoV3h-1gGTrQ`

#### **5.4. Deploy:**
1. Clicar em **"Deploy"**
2. Aguardar build (~ 2-3 minutos)
3. **SUCESSO!** 🎉

### **6. TESTAR APLICAÇÃO**

#### **6.1. URLs da aplicação:**
- **Principal**: `https://sortekids.vercel.app`
- **Telão**: `https://sortekids.vercel.app/display`
- **Controle**: `https://sortekids.vercel.app/control`

#### **6.2. Teste de sincronização:**
1. **Celular**: Abrir controle
2. **Gerar** código de sessão (6 dígitos)
3. **PC**: Abrir telão
4. **Conectar** com mesmo código
5. **Sortear** número no celular
6. **Verificar** se aparece no telão

## ✅ **RESULTADO FINAL:**

### **🌐 Funciona em qualquer rede:**
- ✅ WiFi diferente
- ✅ 4G/5G
- ✅ Qualquer lugar do mundo
- ✅ Sem configuração de IP

### **⚡ Sincronização garantida:**
- ✅ Supabase Realtime
- ✅ Atualização instantânea
- ✅ Sistema de sessão
- ✅ Banco de dados na nuvem

## 🔧 **COMANDOS RESUMIDOS:**

```bash
# 1. Instalar Git (se necessário)
# Baixar de: https://git-scm.com/download/win

# 2. Configurar projeto
cd "C:\Users\São Bento do Una\Desktop\sorteiokids-main"
git init
git config --global user.name "Seu Nome"
git config --global user.email "seu@email.com"

# 3. Fazer push
git add .
git commit -m "SorteKids: Sistema completo com Supabase + Vercel"
git remote add origin https://github.com/SEU_USUARIO/sortekids.git
git branch -M main
git push -u origin main

# 4. Deploy na Vercel
# Acessar: https://vercel.com
# Importar repositório
# Adicionar variáveis de ambiente
# Deploy!
```

## 🎯 **IMPORTANTE:**

1. **Execute as migrations no Supabase ANTES do deploy**
2. **Crie o arquivo `.env` com as credenciais**
3. **Substitua SEU_USUARIO pelo seu username do GitHub**
4. **Teste a sincronização após o deploy**

**Agora o sistema funcionará PERFEITAMENTE em qualquer rede!** 🚀✨🎉
