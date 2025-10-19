# 🔧 DEBUG SUPABASE - PROBLEMA DE CONEXÃO

## 🎯 **PROBLEMA IDENTIFICADO:**

O sistema foi migrado para Supabase, mas as páginas ainda estavam usando `localService` em vez de `supabaseService`.

## ✅ **CORREÇÕES APLICADAS:**

### **1. Atualização das Páginas:**
- ✅ `ControlPage.tsx` - Migrado para `supabaseService`
- ✅ `DisplayPage.tsx` - Migrado para `supabaseService`
- ✅ Funções async corrigidas
- ✅ Eventos ajustados para Supabase

### **2. Arquivo de Teste Criado:**
- ✅ `test-supabase.html` - Teste completo do Supabase

## 🧪 **TESTE O SUPABASE:**

### **1. Abrir arquivo de teste:**
```bash
# Abrir no navegador:
test-supabase.html
```

### **2. Verificar:**
- ✅ **Conexão**: Deve mostrar "✅ Conectado ao Supabase"
- ✅ **Realtime**: Deve configurar sem erros
- ✅ **Banco**: Deve listar tabelas corretamente
- ✅ **Sorteio**: Deve inserir números no banco

## 🔍 **VERIFICAR MIGRATIONS:**

### **1. Acessar Supabase:**
- URL: https://supabase.com/dashboard/project/lekhtpqkwrghkjxnyxbe
- Ir em **SQL Editor**

### **2. Executar Migrations:**
```sql
-- Migration 1: Criar tabelas
-- Copiar conteúdo de: supabase/migrations/20251016011457_create_lottery_system.sql

-- Migration 2: Habilitar Realtime
-- Copiar conteúdo de: supabase/migrations/20251016012329_enable_realtime.sql
```

### **3. Verificar Tabelas:**
- **Table Editor** → `lottery_config` (deve ter 1 registro)
- **Table Editor** → `lottery_draws` (pode estar vazia)

## 🚀 **TESTAR APLICAÇÃO:**

### **1. Deploy Atualizado:**
```bash
# Fazer commit das correções
git add .
git commit -m "Fix: Migrate to Supabase service"
git push
```

### **2. Vercel vai rebuildar automaticamente**

### **3. Testar URLs:**
- **Controle**: `https://sortekids.vercel.app/control`
- **Telão**: `https://sortekids.vercel.app/display`

## 🔧 **SE AINDA NÃO FUNCIONAR:**

### **1. Verificar Console do Navegador:**
- F12 → Console
- Procurar por erros relacionados ao Supabase

### **2. Verificar Network:**
- F12 → Network
- Ver se há requisições para `lekhtpqkwrghkjxnyxbe.supabase.co`

### **3. Verificar Variáveis de Ambiente:**
- No Vercel: Settings → Environment Variables
- Deve ter:
  - `VITE_SUPABASE_URL`
  - `VITE_SUPABASE_ANON_KEY`

## 📋 **CHECKLIST DE DEBUG:**

### **✅ Supabase:**
- [ ] Migrations executadas
- [ ] Tabelas criadas
- [ ] Realtime habilitado
- [ ] Teste HTML funcionando

### **✅ Código:**
- [ ] `ControlPage.tsx` usa `supabaseService`
- [ ] `DisplayPage.tsx` usa `supabaseService`
- [ ] Funções async corretas
- [ ] Eventos configurados

### **✅ Deploy:**
- [ ] Código commitado
- [ ] Vercel rebuildado
- [ ] Variáveis de ambiente configuradas
- [ ] URLs funcionando

## 🎯 **RESULTADO ESPERADO:**

### **✅ Funcionamento:**
1. **Controle**: Gerar código de sessão
2. **Telão**: Conectar com mesmo código
3. **Sorteio**: Número aparece instantaneamente no telão
4. **Sincronização**: Via Supabase Realtime

### **✅ Logs Esperados:**
```
[ControlPage] Step 1: Connecting to Supabase...
[ControlPage] Step 2: Getting session ID...
[ControlPage] Step 3: Loading config...
[ControlPage] Step 4: Loading last draw...
[SupabaseService] New draw received: {...}
[DisplayPage] New draw received: {...}
```

## 🆘 **SE PERSISTIR O PROBLEMA:**

### **1. Verificar se migrations foram executadas:**
- Acessar Supabase Dashboard
- Table Editor → Verificar se tabelas existem

### **2. Testar com arquivo HTML:**
- Abrir `test-supabase.html`
- Verificar se conecta e funciona

### **3. Verificar logs do Vercel:**
- Vercel Dashboard → Functions → Logs
- Procurar por erros

**O problema principal era que o código ainda usava `localService` em vez de `supabaseService`. Agora está corrigido!** 🎯✨
