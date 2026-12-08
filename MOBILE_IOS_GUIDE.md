# Guia Mobile iOS & App Store — NutriPlan Pro

Este guia explica passo a passo como **compilar na nuvem (sem precisar de Mac)**, **testar no iPhone via TestFlight**, **publicar na Apple App Store** e **lançar atualizações futuras** a partir da branch `mobile-ios`.

---

## 1. Mesmo Banco de Dados (Web + Android + iOS)

O app iOS usa **exatamente o mesmo banco de dados Supabase** (`src/services/supabase.ts`), mesma autenticação (Supabase Auth / Clerk) e mesmas rotas de apoio (`https://pacientenutri.com.br/api/`):

- O nutricionista pode cadastrar um paciente no **iPhone**, montar a dieta no **PC (Web)** e consultar a agenda no **Android** — tudo sincronizado em tempo real na mesma conta.
- O Bundle ID é o mesmo identificador de marca do Android: **`br.com.pacientenutri.app`**.

---

## 2. Como Visualizar e Testar a Versão iOS

Diferente do Android (que aceita instalar `.apk` livremente), a Apple **não permite instalar `.ipa` solto no iPhone** sem assinatura da Apple. Você tem 3 formas de testar:

### Opção A — Testar no seu iPhone via **TestFlight** (Recomendado — sem precisar de Mac!)
1. Envie a branch para o GitHub:
   ```bash
   git push -u origin mobile-ios
   ```
2. Antes de configurar os certificados Apple, o workflow **iOS Build (Simulator & App Store IPA)** no GitHub Actions (`macos-latest`) já compila o projeto Xcode real para validar que não há nenhum erro de Swift/SPM/Capacitor.
3. Assim que você cadastrar os **Secrets da Apple** (Seção 3 abaixo), **todo push em `mobile-ios`** compila no macOS da nuvem, gera o **`.ipa` assinado** e pode enviar **automaticamente para o TestFlight**!
4. No seu iPhone, basta instalar o app oficial **TestFlight** (da Apple) e baixar o **NutriPlan Pro** com 1 toque.

### Opção B — Visualizar layout em tempo real no Safari do iPhone (Wi-Fi local)
Para conferir ajustes visuais instantaneamente no iPhone sem aguardar build:
```bash
npm run dev -- --host
```
Abra o endereço local exibido no terminal (ex: `http://192.168.1.15:5173`) no Safari do iPhone (ou adicione à Tela de Início para testar em tela cheia).

### Opção C — Abrir em um Mac com Xcode (Simulador iOS ou iPhone via cabo)
Se tiver acesso a um Mac com Xcode instalado:
```bash
npm run ios:sync
npm run ios:open
```
O Xcode abrirá `ios/App/App.xcodeproj` (já usando **Swift Package Manager**, sem precisar rodar `pod install`). Basta escolher um **iPhone Simulator** ou conectar seu iPhone via cabo e clicar em **Run (▶)**.

---

## 3. Como Configurar Assinatura Apple & Upload Automático (Sem Mac!)

Para publicar na App Store e testar via TestFlight, é necessário uma conta no **[Apple Developer Program](https://developer.apple.com/programs/)** (US\$ 99/ano).

> **ATENÇÃO DE SEGURANÇA:** Nunca faça commit de certificados `.p12`, perfis `.mobileprovision` ou chaves `.p8` no Git! O `.gitignore` já bloqueia esses arquivos automaticamente.

### Passo 1 — Criar os identificadores no Apple Developer Portal
1. Acesse [developer.apple.com/account](https://developer.apple.com/account) → **Certificates, Identifiers & Profiles**:
   - **Identifiers → App IDs**: registre o Bundle ID explícito **`br.com.pacientenutri.app`**.
   - **Certificates**: gere um certificado **Apple Distribution** e exporte como **`.p12`** (com senha). *(Dica: se não tiver Mac, pode gerar o CSR via OpenSSL no Windows e converter o `.cer` baixado da Apple em `.p12` com OpenSSL.)*
   - **Profiles**: crie um **App Store Connect** Provisioning Profile vinculado ao App ID `br.com.pacientenutri.app` e ao certificado acima, e baixe o `.mobileprovision`.
2. Anote o seu **Team ID** (código de 10 caracteres exibido em *Membership details*).

### Passo 2 — Criar a chave de API do App Store Connect (para upload automático ao TestFlight)
1. Acesse [appstoreconnect.apple.com](https://appstoreconnect.apple.com) → **Users and Access → Integrations → App Store Connect API**.
2. Crie uma chave com permissão **App Manager**, baixe o arquivo **`AuthKey_XXXXXX.p8`** e anote:
   - **Key ID** (`APP_STORE_CONNECT_API_KEY_ID`)
   - **Issuer ID** (`APP_STORE_CONNECT_ISSUER_ID`)

### Passo 3 — Adicionar os Secrets no GitHub
Converta os arquivos para Base64 no PowerShell:
```powershell
[Convert]::ToBase64String([IO.File]::ReadAllBytes("certificado.p12")) | Set-Clipboard
[Convert]::ToBase64String([IO.File]::ReadAllBytes("perfil.mobileprovision")) | Set-Clipboard
[Convert]::ToBase64String([IO.File]::ReadAllBytes("AuthKey_XXXXXX.p8")) | Set-Clipboard
```

No GitHub (**Settings → Secrets and variables → Actions → New repository secret**), cadastre:

| Secret | Obrigatório para | Descrição |
| :--- | :--- | :--- |
| `APPLE_CERTIFICATE_BASE64` | Gerar `.ipa` assinado | Certificado `.p12` em Base64 |
| `APPLE_CERTIFICATE_PASSWORD` | Gerar `.ipa` assinado | Senha do `.p12` |
| `APPLE_PROVISIONING_PROFILE_BASE64` | Gerar `.ipa` assinado | Arquivo `.mobileprovision` em Base64 |
| `APPLE_TEAM_ID` | Gerar `.ipa` assinado | Team ID de 10 caracteres da Apple |
| `APP_STORE_CONNECT_API_KEY_ID` | Upload automático TestFlight | Key ID da chave `.p8` |
| `APP_STORE_CONNECT_ISSUER_ID` | Upload automático TestFlight | Issuer ID do App Store Connect |
| `APP_STORE_CONNECT_API_KEY_BASE64` | Upload automático TestFlight | Conteúdo do `.p8` em Base64 |

---

## 4. Passo a Passo para Publicar na Apple App Store

1. No [App Store Connect](https://appstoreconnect.apple.com), clique em **Meus Apps → (+) Novo App**:
   - Plataforma: **iOS**
   - Nome: **NutriPlan Pro**
   - Idioma principal: **Português (Brasil)**
   - ID do Pacote (Bundle ID): **`br.com.pacientenutri.app`**
   - SKU: `nutriplan-pro-ios`
2. Preencha os dados da ficha da loja:
   - **Política de Privacidade**: URL em `https://pacientenutri.com.br/...`
   - **Privacidade do App**: informe coleta de nome/e-mail para autenticação (sem rastreamento publicitário — `NSPrivacyTracking = false` já vem configurado)
   - **Acesso para Revisão**: informe um e-mail e senha de demonstração para o revisor da Apple testar o app
   - **Capturas de tela iPhone**: 6.7" / 6.9" (pode capturar direto no TestFlight do iPhone ou Simulador)
3. O projeto já traz configurado no `Info.plist`:
   - `ITSAppUsesNonExemptEncryption = false` (evita travar a cada upload no aviso de criptografia)
   - Descrições em português para **Câmera** e **Biblioteca de Fotos** (fotos de evolução dos pacientes)
   - **Privacy Manifest (`PrivacyInfo.xcprivacy`)** incluído automaticamente pelo Capacitor 9
4. Selecione o build enviado pelo GitHub Actions na aba **TestFlight / Distribuição** e clique em **Enviar para Revisão**.

> **Nota sobre pagamentos na App Store (Guideline 3.1.1):** A Apple é rigorosa quanto a botões de assinatura externa dentro do app iOS. Para aprovação tranquila, valide se a assinatura do plano Pro será tratada como conta web/B2B (Reader / SaaS) ou integrada via In-App Purchase no futuro.

---

## 5. Como Lançar Atualizações Futuras (Em 3 Comandos!)

O comando `mobile:bump` agora incrementa **simultaneamente** a versão do `package.json`, do **Android** (`versionCode`/`versionName`) e do **iOS** (`CURRENT_PROJECT_VERSION`/`MARKETING_VERSION`):

```bash
# 1. (Opcional) Trazer novidades da Web (main)
git checkout mobile-ios
git merge main

# 2. Subir a versão + número de build automaticamente
npm run mobile:bump -- patch

# 3. Sincronizar e enviar para o GitHub Actions compilar no macOS
npm run ios:sync
git add -A
git commit -m "chore(ios): release v1.0.1"
git push origin mobile-ios
```

---

## Resumo dos Comandos iOS

| Comando | O que faz |
| :--- | :--- |
| `npm run ios:sync` | Compila TypeScript + Vite (`dist/`) e sincroniza tudo para `ios/` |
| `npm run mobile:sync:all` | Compila e sincroniza **iOS e Android** juntos |
| `npm run mobile:bump -- patch` | Sobe build number e versão em `package.json`, Android e iOS |
| `npm run ios:assets` | Regera ícones e splash screens do iOS |
| `npm run ios:open` | Abre o projeto `ios/` no Xcode (em um Mac) |
