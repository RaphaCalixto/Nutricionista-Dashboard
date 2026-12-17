# Passo a Passo: O Que Conectar no Site (`pacientenutri.com.br`) para Rastreamento e Google Ads

> Você lembrou certinho: para o **Google Ads** (e o **Instagram/Meta Ads**) saberem quem clicou no anúncio, visitou a landing page, criou conta grátis e pagou o plano Pro, é obrigatório conectar **tags de rastreamento** em todas as páginas do site.
>
> **Regra de Ouro (nunca quebre isso):**  
> **NUNCA dispare uma conversão no clique do botão "Testar grátis"!** O clique no botão não garante que a pessoa criou conta. Dispare a conversão **somente quando a ação realmente for confirmada** (ex.: conta criada com sucesso no Supabase Auth, ou pagamento Pro confirmado).

---

## Visão Geral — O Que Você Precisa Conectar

| Ferramenta | Para que serve | Obrigatória? |
|---|---|---|
| **1. Google Tag Manager (GTM)** | Um único código instalado no site que gerencia todas as outras tags (Google Ads, GA4, Meta Pixel) sem precisar mexer no código toda vez. | **Sim (Recomendado)** |
| **2. Google Tag do Google Ads (`AW-XXXXXXXXXX`)** | Permite remarketing e registra conversões (Cadastro Grátis + Assinatura Pro) para o algoritmo encontrar mais nutricionistas. | **Sim (Obrigatória)** |
| **3. Google Analytics 4 (`G-XXXXXXXXXX`)** | Mostra de onde vêm os visitantes, quanto tempo ficam, em qual dispositivo convertem e qual anúncio traz nutricionistas de verdade. | **Sim (Recomendado)** |
| **4. Meta Pixel (Instagram/Facebook Ads)** | Necessário para rodar anúncios no Instagram e fazer remarketing para quem visitou `pacientenutri.com.br`. | **Sim (se rodar Instagram Ads)** |
| **5. Google Search Console** | Indexação orgânica no Google (SEO), envio do `sitemap.xml` e monitoramento de buscas gratuitas. | **Sim (Grátis)** |

---

## Passo 1 — Criar sua Conta no Google Tag Manager (GTM)

1. Acesse [tagmanager.google.com](https://tagmanager.google.com/) e clique em **Criar conta**.
2. Nome da conta: `NutriPlan Pro` | País: `Brasil`.
3. Nome do contêiner: `pacientenutri.com.br` | Plataforma-alvo: **Web**.
4. O GTM vai gerar um ID no formato **`GTM-XXXXXXX`** e **2 trechos de código**:
   - **Trecho 1 (`<script>`):** vai dentro do `<head>` de todas as páginas.
   - **Trecho 2 (`<noscript>`):** vai logo após a abertura da tag `<body>`.

---

## Passo 2 — Onde Colar o Código no Seu Projeto React/Vite

Como o NutriPlan Pro (e a landing page da branch `website`) é uma aplicação SPA em React/Vite, **todas as páginas carregam a partir de um único arquivo: `index.html`** na raiz do projeto!

Abra o arquivo **`index.html`** e insira o GTM assim (substituindo `GTM-XXXXXXX` pelo seu ID real):

```html
<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <!-- Google Tag Manager (COLE O MAIS ALTO POSSÍVEL NO <head>) -->
    <script>
      (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
      new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
      j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
      'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
      })(window,document,'script','dataLayer','GTM-XXXXXXX');
    </script>
    <!-- End Google Tag Manager -->
    ...
  </head>
  <body>
    <!-- Google Tag Manager (noscript) (COLE LOGO APÓS <body>) -->
    <noscript>
      <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-XXXXXXX"
        height="0" width="0" style="display:none;visibility:hidden"></iframe>
    </noscript>
    <!-- End Google Tag Manager (noscript) -->
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

> **Alternativa sem GTM (direto com `gtag.js`):** Se preferir começar ainda mais simples sem GTM, você pode colar a **Tag do Google (`AW-XXXXXXXXXX`)** gerada dentro do Google Ads diretamente no `<head>` do `index.html`. Porém, usar o **GTM** evita retrabalho quando você conectar GA4 e Meta Pixel.

---

## Passo 3 — Configurar os Eventos Reais de Conversão no Código (`dataLayer`)

Para o Google Ads e o Meta Pixel otimizarem corretamente (sem contar cliques falsos), envie eventos para o `window.dataLayer` **somente após a confirmação real**:

### Evento 1 — `sign_up_confirmed` (Conversão Primária Inicial: Nutricionista Criou Conta Grátis)
Dispare dentro da função de cadastro **somente depois que o `supabase.auth.signUp()` retornar sucesso sem erro**:

```ts
// Exemplo no handler de cadastro confirmado (após sucesso real no Supabase)
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
  event: 'sign_up_confirmed',
  method: 'email',
  user_email: email.trim().toLowerCase(), // usado para Conversões Otimizadas (hash automático no GTM)
});
```

### Evento 2 — `pro_subscription_confirmed` (Conversão de Receita: Assinou o Plano Pro)
Dispare **somente após confirmação do pagamento** (retorno aprovado do Asaas / página de sucesso da assinatura, idealmente com um `transaction_id` único para **evitar duplicidade** caso o usuário recarregue a página!):

```ts
// Exemplo após confirmação real de assinatura Pro
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
  event: 'pro_subscription_confirmed',
  transaction_id: subscriptionId, // OBRIGATÓRIO para desduplicação
  currency: 'BRL',
  value: planType === 'annual' ? 238.80 : 29.90,
  plan_type: planType, // 'annual' ou 'monthly'
  user_email: userEmail.trim().toLowerCase(),
});
```

### Evento 3 — Rastreamento de Mudança de Página (SPA)
Como o site usa navegação sem recarregar a página (SPA):
- No **GA4** (dentro da interface do Google Analytics → Fluxo de dados da Web → Medição otimizada), mantenha ativada a opção **"Alterações de página com base em eventos do histórico do navegador"**. Assim o GA4 detecta automaticamente `/`, `/login`, `/dashboard`, etc.

---

## Passo 4 — Criar as Tags Dentro do Google Tag Manager (GTM)

No painel do GTM (`tagmanager.google.com`), crie estas **5 tags** e clique em **Enviar / Publicar**:

1. **Tag: Vinculador de Conversões (Conversion Linker)** *(Obrigatória no Google Ads!)*
   - Tipo: `Vinculador de conversões`
   - Acionador: `Initialization - All Pages`
   - *Por quê?* Sem ela, o Safari/iOS e navegadores modernos perdem o clique do Google Ads (`gclid`) e suas conversões somem.

2. **Tag: Tag do Google (Google Ads + GA4)**
   - Tipo: `Tag do Google`
   - ID da Tag: seu `AW-XXXXXXXXXX` (e crie outra com seu `G-XXXXXXXXXX` do GA4)
   - Acionador: `Initialization - All Pages`

3. **Tag: Conversão Google Ads — Cadastro Grátis (Primária)**
   - No Google Ads: **Metas → Conversões → Nova ação de conversão → Site → Adicionar manualmente**
   - Categoria: **Inscrever-se (Sign-up)** | Contagem: **Uma** (nunca "Todas", para não duplicar o mesmo lead!)
   - Copie o **ID de conversão (`AW-...`)** e o **Rótulo de conversão (`label`)**.
   - No GTM: Tipo `Acompanhamento de conversões do Google Ads`, cole ID + Rótulo, marque **"Incluir dados fornecidos pelo usuário"** (Conversões Otimizadas / Enhanced Conversions) mapeando `user_email`.
   - Acionador: Evento personalizado **`sign_up_confirmed`**.

4. **Tag: Conversão Google Ads — Assinatura Pro (Valor Real)**
   - No Google Ads: Categoria **Compra (Purchase)** | Contagem: **Todas** (com `transaction_id` para desduplicação) | Valor: **Usar valores diferentes para cada conversão**.
   - No GTM: mapeie `Valor da conversão` = variável `value`, `ID da transação` = `transaction_id`, `Código da moeda` = `BRL`.
   - Acionador: Evento personalizado **`pro_subscription_confirmed`**.

5. **Tag: Meta Pixel (Instagram Ads)**
   - No Gerenciador de Eventos do Meta (`business.facebook.com/events_manager`): crie seu Pixel e copie o ID numérico.
   - No GTM: adicione o template oficial **Facebook Pixel** (na Galeria de Modelos da Comunidade) disparando `PageView` em todas as páginas, `CompleteRegistration` no evento `sign_up_confirmed` e `Subscribe` (com valor + moeda `BRL` + `event_id` para CAPI) em `pro_subscription_confirmed`.

---

## Passo 5 — Ativar Conversões Otimizadas (Enhanced Conversions) e Vincular Contas

1. **No Google Ads:** Vá em **Metas → Conversões → Configurações → Conversões otimizadas** e ative via **Google Tag Manager**. Isso envia o e-mail com hash SHA-256 seguro, recuperando de 10% a 25% das conversões perdidas por bloqueio de cookies.
2. **Vincular GA4 ↔ Google Ads:** No GA4 vá em **Administrador → Vinculações de produtos → Vinculações do Google Ads** e conecte sua conta (libera públicos de remarketing automáticos).
3. **Vincular YouTube ↔ Google Ads:** No Google Ads vá em **Ferramentas → Contas vinculadas → YouTube** e conecte o canal onde você subiu os 5 vídeos de anúncios.
4. **Google Search Console (SEO Orgânico):** Acesse [search.google.com/search-console](https://search.google.com/search-console), adicione a propriedade de domínio `pacientenutri.com.br` via registro TXT no DNS e envie o sitemap `https://pacientenutri.com.br/sitemap.xml`.

---

## Passo 6 — Padrão de UTMs nos Links dos Anúncios

Configure o **Modelo de Acompanhamento (Tracking Template)** no nível da conta do Google Ads para saber exatamente qual campanha e palavra-chave gerou cada nutricionista:

```text
{lpurl}?utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_content={creative}&utm_term={keyword}
```

Para os links do Instagram (Bio e Meta Ads):
- **Bio do Instagram:** `https://pacientenutri.com.br/?utm_source=instagram&utm_medium=organic&utm_campaign=bio`
- **Anúncios Meta Ads (Parâmetro de URL):** `utm_source=instagram&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}`

---

## Passo 7 — Checklist Obrigatório de Validação (Antes de Gastar R$ 1)

Não ative a campanha sem confirmar todos os itens abaixo:

- [ ] **Tag Assistant (`tagassistant.google.com`):** Abra `pacientenutri.com.br` no modo Preview do GTM e confirme que `Conversion Linker`, `Google Tag (AW-...)`, `GA4` e `Meta Pixel` dispararam **uma única vez** no carregamento.
- [ ] **Teste real de ponta a ponta:** Crie uma conta de teste real usando `?gclid=test123` na URL e confirme que `sign_up_confirmed` dispara **exatamente 1 vez** após a conta ser criada (e **NÃO** dispara ao clicar no botão da landing page nem ao dar erro de formulário).
- [ ] **GA4 DebugView:** Verifique em `GA4 → Administrador → DebugView` que `page_view` e `sign_up_confirmed` chegaram sem duplicidade.
- [ ] **Meta Pixel Helper (extensão Chrome):** Confirme sinal verde para `PageView` e `CompleteRegistration`.
- [ ] **Consentimento / LGPD:** Garanta que a Política de Privacidade de `pacientenutri.com.br` informa o uso de cookies de análise e publicidade (Google/Meta).
