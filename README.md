# 🎲 SorteKids - Sistema de Sorteio em Tempo Real

Sistema de sorteio com sincronização em tempo real entre **telão e controle** usando Supabase Realtime, funcionando em **qualquer rede** via nuvem!

## ✨ Características

- 🔄 **Sincronização em tempo real** via Supabase Realtime
- 📱 **Funciona em qualquer rede** - WiFi, 4G, 5G
- 🌍 **Hospedado na nuvem** - Vercel + Supabase
- 🎯 **Sistema de sessão** com código de 6 dígitos
- 💾 **Banco de dados PostgreSQL** na nuvem
- 🔐 **Isolamento de sessões** - Cada evento é independente
- 🎨 **Interface moderna** com animações e feedback visual
- ⚡ **Sincronização instantânea** entre todos os dispositivos

## 🚀 Deploy na Vercel + Supabase

### **Opção 1: Deploy em Produção (Recomendado)**

#### **1. Configurar Supabase:**
1. Criar projeto em https://supabase.com
2. Executar migrations em **SQL Editor**
3. Copiar **Project URL** e **anon key**

#### **2. Deploy na Vercel:**
1. Fazer push para GitHub
2. Importar projeto em https://vercel.com
3. Adicionar variáveis de ambiente:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Deploy automático!

**Resultado**: Sistema funcionando em qualquer rede via nuvem!

### **Opção 2: Desenvolvimento Local**

```bash
# Instalar dependências
npm install

# Configurar variáveis (.env)
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOi...

# Executar
npm run dev
```

### 🖼️ Personalização do Logo

Para personalizar o logo do sistema:

1. **Coloque sua imagem** na pasta `public/` com o nome `logo.png`
2. **Tamanho recomendado**: 400x200 pixels ou similar
3. **Formato**: PNG (com fundo transparente opcional)
4. A imagem será exibida automaticamente em todas as páginas

**Exemplo**: `public/logo.png` → será acessível como `/logo.png`

## 🌐 Acessos

### No PC (Telão):
- **📺 Telão**: http://localhost:5173/display

### No Celular (Painel):
1. Conecte o celular na **mesma rede WiFi** do PC
2. Descubra o IP do PC: O servidor mostrará algo como `http://192.168.3.37:5173`
3. **📱 Painel**: http://192.168.3.37:5173/control (substitua pelo seu IP)

> **💡 Dica**: O servidor mostra automaticamente o IP da rede ao iniciar!

## 🧪 Testes de Sincronização

### Teste PC + Celular
1. **No PC**: Abra `http://localhost:5173/display` (Telão)
2. **No Celular**: Abra `http://192.168.3.37:5173/control` (use seu IP)
3. **No Celular**: Clique em "SORTEAR"
4. **No PC**: Verifique se o número aparece instantaneamente no telão!

### Teste Local (PC apenas)
1. Abra `localhost:5173/display` em uma aba (Telão)
2. Abra `localhost:5173/control` em outra aba (Painel)
3. Sorteia números e verifique sincronização

### Teste de Reconexão
1. Execute o teste básico
2. Recarregue a página do telão (F5)
3. Verifique se o estado é recuperado automaticamente
4. Continue sorteando no painel
5. Confirme que o telão continua sincronizado

### Teste de Validação
1. No painel, vá em Configurações
2. Defina min=50, max=30 (inválido)
3. Tente salvar - deve mostrar erro
4. Defina min=1, max=100 (válido)
5. Salve e teste sorteio

## 🔧 Configuração Avançada

### Portas
- **Frontend**: 5173 (Vite)

### Persistência
- **LocalStorage**: Chaves `sortekids_config`, `sortekids_draws`, `sortekids-session`
- **Dados persistem** no navegador mesmo após fechar e reabrir
- **Para limpar dados**: Use a opção "Limpar Histórico" no painel ou limpe o LocalStorage do navegador

## 🏗️ Arquitetura

```
┌─────────────────┐    ┌─────────────────┐
│   Telão         │◄───┤   Painel        │
│   (Display)     │────►│   (Control)     │
└─────────┬───────┘    └─────────┬───────┘
          │                      │
          └──────────┬───────────┘
                     │
          ┌──────────▼───────────┐
          │  BroadcastChannel    │
          │  (Navegador)         │
          └──────────┬───────────┘
                     │
          ┌──────────▼───────────┐
          │   LocalStorage       │
          │   (Persistência)     │
          └─────────────────────┘
```

### Tecnologias
- **Socket.IO**: Comunicação WebSocket em tempo real entre dispositivos
- **Express**: Servidor HTTP/WebSocket leve e rápido
- **LocalStorage**: Persistência de dados no navegador
- **React + TypeScript**: Interface moderna e type-safe
- **Vite**: Build tool rápido e eficiente
- **Tailwind CSS**: Estilização responsiva

## 🐛 Solução de Problemas

### Problema: Celular não consegue acessar
**Solução**: 
1. Verifique se PC e celular estão na **mesma rede WiFi**
2. Desative firewall temporariamente para testar
3. Use o IP exato que o servidor mostrou ao iniciar
4. Certifique-se que a porta 5173 e 3001 não estão bloqueadas

### Problema: Telão não atualiza ao sortear do celular
**Solução**: 
1. Verifique no console (F12) se o WebSocket está conectado
2. Reinicie o servidor: `Ctrl+C` e `npm start` novamente
3. Recarregue a página do telão (F5)
4. Verifique se ambos mostram "Modo Local (Offline)" na tela

### Problema: "ERR_CONNECTION_REFUSED"
**Solução**: 
1. Certifique-se que o servidor está rodando: `npm start`
2. Aguarde alguns segundos para o servidor iniciar completamente
3. Verifique se a porta 3001 não está em uso por outro programa

### Problema: Erro de validação ao sortear
**Solução**: Certifique-se que número mínimo < número máximo

### Problema: Dados não persistem
**Solução**: 
1. LocalStorage está habilitado no navegador
2. Não use modo anônimo/privado
3. Dados são salvos por dispositivo (PC e celular têm dados independentes)

## 📝 Changelog

### v4.0.0 - Sistema PC + Celular (Rede Local)
- ✅ **Socket.IO** - WebSocket para sincronização entre dispositivos
- ✅ **Servidor Express** local para comunicação em tempo real
- ✅ **Telão no PC + Painel no celular** - funciona na mesma WiFi
- ✅ **LocalStorage** para persistência local
- ✅ Validação robusta de intervalos
- ✅ Interface melhorada com feedback visual
- ✅ **Zero configuração** - só executar e usar

### Problemas Corrigidos
- ❌ Dependência de internet/Supabase → ✅ Funciona na rede local
- ❌ Só funcionava no mesmo navegador → ✅ PC e celular sincronizam
- ❌ Tela branca por falta de configuração → ✅ Funciona imediatamente
- ❌ Configuração complexa → ✅ npm install + npm start
- ❌ Dados na nuvem → ✅ Dados locais e privados

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -m 'Add nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

---

**Desenvolvido com ❤️ para trazer magia e diversão a cada número da sorte!** ✨
