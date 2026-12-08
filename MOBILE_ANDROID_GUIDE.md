# Guia Mobile Android & Google Play — NutriPlan Pro

Este guia explica passo a passo como **visualizar no celular**, **gerar o pacote `.aab` oficial**, **publicar na Google Play Store** e **lançar atualizações futuras** a partir da branch `mobile-android`.

---

## 1. Banco de Dados Único (Web + Android + iOS)

O app Android usa exatamente a **mesma instância do Supabase** (`src/services/supabase.ts`) e o **mesmo backend de apoio** (`https://pacientenutri.com.br/api/`) que a versão Web:

- Qualquer paciente, anamnese, antropometria, dieta, foto de evolução, suplemento ou consulta salva no **celular** aparece imediatamente no **PC/Web** (e futuramente no **iOS**), e vice-versa.
- O login (e-mail/senha, Supabase Auth e Clerk) autentica o mesmo nutricionista nas três plataformas, respeitando o isolamento de dados por usuário (`owner_id`).

---

## 2. Como Visualizar e Testar a Versão Mobile Android

Você tem **3 opções** — escolha a mais prática para o momento:

### Opção A — Testar direto no seu celular Android SEM instalar Android Studio (Mais Rápida)
1. Envie esta branch para o GitHub:
   ```bash
   git push -u origin mobile-android
   ```
2. Abra o repositório no GitHub → aba **Actions** → clique no workflow **Android Build (APK & Google Play AAB)**.
3. Quando concluir (cerca de 3–5 minutos), role até **Artifacts** e baixe **`nutriplan-pro-debug-apk`**.
4. Extraia o arquivo `.apk`, envie para o seu celular Android (WhatsApp, Drive ou cabo USB) e toque para instalar (habilite *"Instalar apps desconhecidos"* se o Android pedir).
5. Pronto! Você já vê o app nativo instalado com ícone, splash screen, barra de status verde `#059669` e botão voltar nativo.

### Opção B — Visualizar em tempo real no navegador do celular (Desenvolvimento Rápido)
Para testar mudanças visuais instantaneamente no seu celular na mesma rede Wi-Fi:
```bash
npm run dev -- --host
```
O terminal exibirá um endereço de rede local (ex: `http://192.168.1.15:5173`). Abra esse endereço no celular para conferir o layout em tela real.

### Opção C — Visualizar no Emulador ou Celular via USB (Android Studio)
Se quiser rodar e depurar localmente no PC:
1. Instale o [Android Studio](https://developer.android.com/studio) (já inclui o Android SDK e JDK).
2. No terminal do projeto, rode:
   ```bash
   npm run mobile:sync
   npm run mobile:open
   ```
3. O Android Studio abrirá automaticamente a pasta `android/`.
4. Aguarde a sincronização do Gradle terminar, escolha um **Emulador Android** (Device Manager) ou conecte seu celular com **Depuração USB** ativada e clique no botão verde **Run (▶)**.

---

## 3. Como Gerar a Chave de Assinatura (Upload Keystore) — Faça Apenas 1 Vez

A Google Play exige que todo `.aab` enviado seja assinado com uma chave criptográfica sua (**Upload Key**).

> **ATENÇÃO DE SEGURANÇA:** Nunca faça commit do arquivo `.jks` nem de senhas no Git! O `.gitignore` já bloqueia `*.jks`, `*.keystore` e `android/keystore.properties` automaticamente. Guarde uma cópia de backup segura do arquivo `.jks` e das senhas (ex: cofre de senhas), pois você precisará da mesma chave para todas as atualizações futuras na Google Play.

### Gerando a chave (no terminal com Java / Android Studio instalado):
```bash
keytool -genkey -v -keystore android/app/upload-keystore.jks -alias nutriplan-upload -keyalg RSA -keysize 2048 -validity 10000
```
Ele vai pedir:
- Senha do keystore (`storePassword`)
- Senha da chave (`keyPassword` — pode usar a mesma)
- Seu nome, organização (ex: `NutriPlan Pro`), cidade, estado e país (`BR`).

### Configurando a assinatura para build automático no GitHub Actions (Recomendado)
1. Converta o arquivo `upload-keystore.jks` para Base64 no PowerShell:
   ```powershell
   [Convert]::ToBase64String([IO.File]::ReadAllBytes("android\app\upload-keystore.jks")) | Set-Clipboard
   ```
2. No GitHub, vá em **Settings → Secrets and variables → Actions → New repository secret** e crie estes 4 segredos:
   - `ANDROID_KEYSTORE_BASE64`: cole o texto Base64 copiado acima
   - `ANDROID_KEYSTORE_PASSWORD`: senha do keystore
   - `ANDROID_KEY_ALIAS`: `nutriplan-upload`
   - `ANDROID_KEY_PASSWORD`: senha da chave
3. A partir daí, **todo push na branch `mobile-android`** gera automaticamente o artifact **`nutriplan-pro-google-play-aab-signed`** já assinado e pronto para subir na Google Play!

### (Alternativa) Assinatura local pelo Android Studio
1. Copie `android/keystore.properties.example` para `android/keystore.properties`.
2. Preencha `storeFile=upload-keystore.jks`, `storePassword`, `keyAlias` e `keyPassword`.
3. Gere o `.aab` assinado via terminal:
   ```bash
   cd android
   ./gradlew bundleRelease
   ```
   O arquivo final ficará em: `android/app/build/outputs/bundle/release/app-release.aab`.

---

## 4. Passo a Passo para Publicar na Google Play Console

1. **Conta de Desenvolvedor**: Crie/acesse sua conta em [play.google.com/console](https://play.google.com/console) (taxa única de US\$ 25 do Google).
2. **Criar App**:
   - Nome do app: **NutriPlan Pro**
   - Idioma padrão: **Português (Brasil)**
   - Tipo: **App** | Preço: **Gratuito** (assinatura Pro gerenciada na conta do profissional)
3. **Configurar App (Checklist do Painel)**:
   - **Política de Privacidade**: informe a URL da sua política em `https://pacientenutri.com.br/...`
   - **Acesso ao App**: forneça uma conta de teste (e-mail e senha) para a equipe de revisão do Google conseguir fazer login e testar as telas
   - **Classificação de Conteúdo**, **Público-alvo**, **Segurança de Dados** (informe que o app coleta nome/e-mail para autenticação e dados de prontuário criptografados em trânsito via HTTPS/Supabase)
   - **Categoria**: *Saúde e fitness* ou *Medicina*
4. **Ficha da Loja**:
   - **Ícone do app (512 × 512 px)**: use `public/pwa-512x512.png` (ou redimensione `assets/icon-only.png`)
   - **Gráfico de recursos (1024 × 500 px)**: banner promocional da marca
   - **Capturas de tela (mín. 2 telas mobile)**: você já tem prints em `src/Vídeo/prints/` ou pode tirar direto do celular
5. **Enviar o `.aab` (Produção ou Teste Fechado)**:
   - Vá em **Testar e lançar → Teste fechado** (contas pessoais novas exigem 12 testadores por 14 dias antes de liberar Produção) ou **Produção**.
   - Clique em **Criar nova versão**.
   - Ative a **Assinatura de apps do Google Play** (Google Play App Signing — recomendada pelo Google).
   - Faça upload do arquivo **`app-release.aab`** (baixado do GitHub Actions ou gerado localmente).
   - Escreva as notas da versão e envie para revisão!

> **Nota importante sobre pagamentos na Google Play**: Se o botão de assinatura abrir checkout externo (Asaas), verifique as regras atuais do Google Play Billing para apps de assinatura B2B/SaaS ou direcione o upgrade para a conta web do profissional caso o revisor solicite adequação.

---

## 5. Como Lançar Atualizações Futuras (Em 3 Passos!)

Sempre que você fizer melhorias no sistema Web (`main`) ou ajustes no app Android:

### 1. Trazer novidades da Web (`main`) para o Android (quando houver):
```bash
git checkout mobile-android
git merge main
```

### 2. Incrementar a versão automaticamente (obrigatório na Google Play):
```bash
# Correção / melhoria pequena (1.0.0 -> 1.0.1, versionCode +1)
npm run mobile:bump -- patch

# Novo recurso (1.0.0 -> 1.1.0, versionCode +1)
npm run mobile:bump -- minor
```

### 3. Sincronizar e gerar o novo `.aab`:
```bash
npm run mobile:sync
git add -A
git commit -m "chore(android): release v1.0.1"
git push origin mobile-android
```
O GitHub Actions vai gerar automaticamente o novo **`app-release.aab`** assinado (e um novo `.apk` de teste). Basta baixar e subir em **Criar nova versão** na Google Play Console!

---

## 6. Preparado para iOS no Futuro

Como toda a camada nativa (`src/services/native.ts` + `capacitor.config.ts`) já usa **Capacitor**, quando você quiser lançar para **iPhone (App Store)** bastará rodar em um Mac:
```bash
npm install @capacitor/ios
npx cap add ios
npx cap sync ios
```
Conectando no **mesmo banco de dados Supabase** sem reescrever o app.

---

## Resumo dos Comandos Úteis

| Comando | O que faz |
| :--- | :--- |
| `npm run mobile:sync` | Compila TypeScript + Vite (`dist/`) e sincroniza tudo para `android/` |
| `npm run mobile:bump -- patch` | Sobe `versionCode` (+1) e `versionName` no Gradle e `package.json` |
| `npm run mobile:assets` | Regera todos os ícones adaptativos e splash screens do Android |
| `npm run mobile:open` | Abre o projeto nativo `android/` no Android Studio |
| `npm run mobile:run` | Compila e executa direto no emulador ou celular conectado via USB |
