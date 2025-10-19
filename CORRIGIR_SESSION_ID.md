# 🔧 CORRIGIR SESSION_ID NO SUPABASE

## 🎯 **PROBLEMA IDENTIFICADO:**

O campo `session_id` na tabela `lottery_draws` está configurado como `uuid`, mas estamos enviando strings, causando erro:

```
❌ Erro no sorteio: invalid input syntax for type uuid: "test-session-1760850933761"
```

## ✅ **SOLUÇÃO:**

### **1. Executar Migration de Correção:**

#### **1.1. Acessar Supabase:**
- URL: https://supabase.com/dashboard/project/lekhtpqkwrghkjxnyxbe
- Ir em **SQL Editor**

#### **1.2. Executar Migration:**
```sql
-- Fix session_id type from uuid to text
-- This migration fixes the session_id column type to accept text values

-- First, drop the existing index if it exists
DROP INDEX IF EXISTS idx_lottery_draws_session_id;

-- Alter the column type from uuid to text
ALTER TABLE lottery_draws 
ALTER COLUMN session_id TYPE text;

-- Recreate the index
CREATE INDEX IF NOT EXISTS idx_lottery_draws_session_id ON lottery_draws(session_id);
```

#### **1.3. Verificar Alteração:**
- Ir em **Table Editor** → `lottery_draws`
- Verificar se `session_id` agora é do tipo `text`

### **2. Testar Novamente:**

#### **2.1. Abrir arquivo de teste:**
- Abrir `test-supabase.html` no navegador

#### **2.2. Testar sorteio:**
- Clicar em "Sortear Número"
- Deve funcionar sem erro

#### **2.3. Verificar resultado:**
- Deve aparecer: `✅ Número 42 sorteado com sucesso!`
- Número deve aparecer na lista de sorteios

## 🔍 **VERIFICAÇÃO:**

### **✅ Antes da correção:**
```
❌ Erro no sorteio: invalid input syntax for type uuid: "test-session-1760850933761"
```

### **✅ Após a correção:**
```
✅ Número 42 sorteado com sucesso!
```

## 📋 **CHECKLIST:**

### **✅ Migration executada:**
- [ ] SQL executado no Supabase
- [ ] Campo `session_id` alterado para `text`
- [ ] Índice recriado

### **✅ Teste funcionando:**
- [ ] `test-supabase.html` conecta
- [ ] Sorteio funciona sem erro
- [ ] Números aparecem na lista

### **✅ Aplicação funcionando:**
- [ ] Deploy na Vercel
- [ ] Controle e telão sincronizam
- [ ] Sorteios funcionam

## 🚀 **APÓS CORREÇÃO:**

### **1. Fazer Deploy:**
```bash
git add .
git commit -m "Fix: Change session_id from uuid to text"
git push
```

### **2. Testar Aplicação:**
- **Controle**: `https://sortekids.vercel.app/control`
- **Telão**: `https://sortekids.vercel.app/display`

### **3. Resultado Esperado:**
- ✅ Sorteios funcionam
- ✅ Sincronização via Realtime
- ✅ Números aparecem instantaneamente

## 🎯 **RESUMO:**

**O problema era que o campo `session_id` estava configurado como `uuid` mas recebendo strings. A correção altera o tipo para `text`, permitindo qualquer string como session_id.**

**Execute a migration no Supabase e teste novamente!** 🚀✨
