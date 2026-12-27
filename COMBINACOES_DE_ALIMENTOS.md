# Combinações de Alimentos & Pratos Prontos — NutriPlan Pro

> **Finalidade:** Catálogo pronto para importação na futura categoria **`Combinações e Pratos Prontos`** dentro de `src/data/tacoFoods.ts`, evitando que o nutricionista precise lançar ingrediente por ingrediente em preparações recorrentes do consultório.  
> **Referência nutricional:** Valores **por porção padrão indicada** (soma realista estimada com base nas tabelas TACO / TBCA). No app, cada item será salvo com base `100g` + `commonPortions` contendo a porção caseira exata para manter o cálculo proporcional correto ao alterar gramas ou unidades.  
> **Total catalogado:** **60 combinações** em 4 grupos.

---

## 1. Café da Manhã & Lanches Tradicionais (19 combinações)

| # | Nome da Combinação | Composição Base (Ingredientes) | Porção Padrão | Kcal | Prot (g) | Carb (g) | Gord (g) | Fibras (g) |
|---:|---|---|---:|---:|---:|---:|---:|---:|
| 1 | Pão francês com 2 ovos mexidos | 1 pão francês (50g) + 2 ovos mexidos (100g) + fio de azeite (3g) | 153 g | 322 | 16,8 | 30,2 | 14,6 | 1,2 |
| 2 | Pão francês com manteiga (na chapa) | 1 pão francês (50g) + 1 col. sobremesa manteiga (10g) | 60 g | 222 | 4,0 | 29,3 | 9,8 | 1,2 |
| 3 | Pão francês com requeijão light | 1 pão francês (50g) + 1 col. sopa requeijão light (25g) | 75 g | 194 | 6,7 | 30,0 | 5,1 | 1,2 |
| 4 | Pão francês com queijo minas frescal | 1 pão francês (50g) + 1 fatia média queijo minas (35g) | 85 g | 242 | 10,1 | 30,4 | 8,7 | 1,2 |
| 5 | Pão de forma integral com 2 ovos mexidos | 2 fatias pão 100% integral (50g) + 2 ovos mexidos (100g) | 150 g | 275 | 18,8 | 22,5 | 12,1 | 3,5 |
| 6 | Pão de forma integral com queijo minas e tomate | 2 fatias pão integral (50g) + queijo minas (35g) + 2 rodelas tomate (30g) | 115 g | 217 | 12,2 | 23,6 | 8,6 | 3,8 |
| 7 | Pão de forma integral com requeijão light e peito de peru | 2 fatias pão integral (50g) + requeijão light (25g) + 2 fatias peito de peru (30g) | 105 g | 200 | 14,9 | 22,8 | 5,3 | 3,5 |
| 8 | Pão de forma integral com pasta de amendoim e banana | 2 fatias pão integral (50g) + 1 col. sopa pasta de amendoim (15g) + ½ banana prata (40g) | 105 g | 249 | 10,2 | 33,2 | 9,0 | 5,8 |
| 9 | Sanduíche natural de frango desfiado com requeijão | 2 fatias pão integral (50g) + frango desfiado (60g) + requeijão light (25g) + cenoura/alface (30g) | 165 g | 278 | 28,2 | 24,1 | 7,4 | 4,3 |
| 10 | Misto quente no pão de forma integral | 2 fatias pão integral (50g) + 1 fatia muçarela (20g) + 2 fatias peito de peru/presunto magro (30g) | 100 g | 215 | 16,6 | 22,3 | 6,4 | 3,5 |
| 11 | Tapioca com 2 ovos mexidos | 4 col. sopa goma de tapioca (60g) + 2 ovos mexidos (100g) | 160 g | 299 | 13,0 | 33,6 | 12,0 | 0,1 |
| 12 | Tapioca com frango desfiado e queijo | Goma de tapioca (60g) + frango desfiado (60g) + queijo muçarela/minas (25g) | 145 g | 316 | 24,4 | 33,3 | 9,2 | 0,1 |
| 13 | Tapioca com queijo coalho / minas frescal | Goma de tapioca (60g) + queijo coalho ou minas frescal (35g) | 95 g | 246 | 7,5 | 33,4 | 9,0 | 0,1 |
| 14 | Tapioca com queijo e requeijão light | Goma de tapioca (60g) + muçarela (20g) + requeijão light (20g) | 100 g | 244 | 7,2 | 33,9 | 8,7 | 0,1 |
| 15 | Tapioca com pasta de amendoim e banana | Goma de tapioca (60g) + pasta de amendoim (15g) + ½ banana prata (40g) | 115 g | 274 | 4,5 | 44,5 | 7,7 | 2,4 |
| 16 | Crepioca simples | 1 ovo inteiro (50g) + 2 col. sopa goma de tapioca (30g) + sal | 80 g | 145 | 6,5 | 16,8 | 5,4 | 0,0 |
| 17 | Crepioca recheada com frango desfiado e queijo | 1 ovo (50g) + tapioca (30g) + frango desfiado (50g) + queijo muçarela (20g) | 150 g | 289 | 26,8 | 17,2 | 12,3 | 0,0 |
| 18 | Cuscuz de milho com 2 ovos mexidos | Cuscuz de milho cozido (120g) + 2 ovos mexidos (100g) | 220 g | 288 | 15,6 | 30,9 | 10,8 | 2,5 |
| 19 | Omelete completa (queijo, tomate e orégano) | 2 ovos (100g) + queijo minas/muçarela (25g) + tomate (30g) *(opção: +frango desfiado 50g)* | 155 g | 229 | 18,4 | 2,8 | 15,8 | 0,4 |

> **Variações rápidas já previstas para o app:**  
> - *Cuscuz com frango desfiado e queijo coalho* (210g → ~332 kcal | 28g P | 31g C | 10g G)  
> - *Omelete simples de 2 ovos* (100g → ~154 kcal | 13g P | 1,1g C | 10,6g G)

---

## 2. Bowls, Vitaminas, Mingaus & Lanches Fit / Ganho de Peso (14 combinações)

| # | Nome da Combinação | Composição Base (Ingredientes) | Porção Padrão | Kcal | Prot (g) | Carb (g) | Gord (g) | Fibras (g) |
|---:|---|---|---:|---:|---:|---:|---:|---:|
| 20 | Mingau de aveia proteico | 3 col. sopa aveia (45g) + leite desnatado (200ml) + 1 scoop whey (30g) + canela | 275 g | 367 | 36,9 | 39,9 | 6,3 | 4,1 |
| 21 | Overnight oats (aveia adormecida) | Aveia (30g) + iogurte natural desnatado (160g) + chia (10g) + morangos (80g) | 280 g | 258 | 14,5 | 34,2 | 6,4 | 7,8 |
| 22 | Iogurte natural com granola e mel | Iogurte natural desnatado (160g) + granola tradicional (30g) + 1 col. sopa mel (15g) | 205 g | 251 | 10,3 | 42,6 | 4,4 | 2,3 |
| 23 | Iogurte natural com aveia, chia e banana | Iogurte natural desnatado (160g) + aveia (20g) + chia (10g) + 1 banana prata (70g) | 260 g | 265 | 12,1 | 40,6 | 6,1 | 7,0 |
| 24 | Iogurte natural com whey protein e frutas vermelhas | Iogurte natural desnatado (160g) + 1 scoop whey (30g) + morangos (100g) | 290 g | 228 | 32,2 | 16,8 | 2,7 | 2,0 |
| 25 | Panqueca de banana com aveia e ovo | 2 ovos (100g) + 1 banana prata (70g) + 2 col. sopa aveia (30g) | 200 g | 340 | 18,0 | 39,2 | 12,8 | 4,5 |
| 26 | Vitamina hipercalórica de banana | Leite integral (250ml) + 1 banana nanica (90g) + aveia (40g) + pasta de amendoim (20g) + 1 scoop whey (30g) | 430 g | 636 | 39,8 | 66,4 | 23,5 | 6,6 |
| 27 | Vitamina de abacate com leite e mel | Leite integral (250ml) + abacate (80g) + 1 col. sopa mel (15g) + aveia (15g) | 360 g | 344 | 10,4 | 39,2 | 16,7 | 6,4 |
| 28 | Açaí na tigela com banana e granola | Polpa de açaí puro (150g) + 1 banana prata (70g) + granola (30g) + 1 col. mel (15g) | 265 g | 350 | 5,4 | 54,6 | 12,2 | 8,4 |
| 29 | Salada de frutas com chia e iogurte natural | Frutas variadas (200g: banana, mamão, maçã, morango) + iogurte desnatado (100g) + chia (10g) | 310 g | 222 | 7,7 | 38,9 | 4,2 | 7,5 |
| 30 | Wrap / Rap10 integral com frango desfiado e creme de ricota | 1 Rap10 integral (33g) + frango desfiado (70g) + creme de ricota light (25g) + alface (20g) | 148 g | 254 | 26,4 | 18,2 | 8,0 | 2,4 |
| 31 | Wrap / Rap10 com atum, milho e requeijão light | 1 Rap10 integral (33g) + atum em água (60g) + milho (25g) + requeijão light (25g) | 143 g | 224 | 20,2 | 22,5 | 5,6 | 2,7 |
| 32 | Biscoito de arroz com pasta de amendoim e banana | 3 biscoitos de arroz integral (24g) + pasta de amendoim (20g) + ½ banana prata (35g) | 79 g | 242 | 7,8 | 28,2 | 10,7 | 3,1 |
| 33 | Pão de queijo com café com leite | 2 pães de queijo médios (80g) + café com leite integral (200ml: 120ml leite + 80ml café) | 280 g | 308 | 7,6 | 32,0 | 16,6 | 0,8 |

---

## 3. Almoço & Jantar — Pratos Prontos Brasileiros (17 combinações)

| # | Nome da Combinação | Composição Base (Ingredientes) | Porção Padrão | Kcal | Prot (g) | Carb (g) | Gord (g) | Fibras (g) |
|---:|---|---|---:|---:|---:|---:|---:|---:|
| 34 | Strogonoff de frango (versão leve) | Peito de frango em cubos (120g) + molho de tomate (30g) + creme de leite light (30g) + champignon (20g) | 200 g | 261 | 38,5 | 4,2 | 9,5 | 0,8 |
| 35 | Strogonoff de carne (patinho / filé mignon) | Patinho em tiras (120g) + molho de tomate (30g) + creme de leite light (30g) + champignon (20g) | 200 g | 325 | 42,6 | 4,4 | 14,6 | 0,8 |
| 36 | Frango xadrez com legumes | Peito de frango (120g) + pimentão/cebola/cenoura (80g) + amendoim (10g) + shoyu (10ml) | 220 g | 286 | 41,2 | 8,4 | 9,6 | 2,1 |
| 37 | Escondidinho de patinho moído com purê de batata doce | Purê de batata doce (150g) + patinho moído refogado (100g) + queijo parmesão (10g) | 260 g | 375 | 38,4 | 29,2 | 11,4 | 3,4 |
| 38 | Escondidinho de frango com purê de mandioquinha | Purê de batata baroa/mandioca (150g) + frango desfiado (100g) + requeijão light (20g) | 270 g | 350 | 35,2 | 35,4 | 7,1 | 2,5 |
| 39 | Carne moída (patinho) refogada com legumes | Patinho moído (110g) + cenoura, abobrinha e vagem (90g) + fio de azeite (4g) | 204 g | 284 | 38,7 | 6,4 | 11,4 | 2,4 |
| 40 | Carne de panela (músculo/acém) com batata e cenoura | Músculo/acém cozido (110g) + batata inglesa (80g) + cenoura (40g) + caldo leve | 230 g | 292 | 34,2 | 16,6 | 9,4 | 2,3 |
| 41 | Macarrão à bolonhesa | Macarrão cozido (150g) + patinho moído (90g) + molho de tomate natural (60g) | 300 g | 428 | 39,1 | 48,4 | 8,2 | 3,6 |
| 42 | Macarrão integral com frango desfiado e brócolis | Macarrão integral cozido (140g) + frango desfiado (100g) + brócolis (60g) + requeijão light (25g) | 325 g | 428 | 41,2 | 41,6 | 10,8 | 7,4 |
| 43 | Arroz com feijão carioca (proporção clássica 2:1) | Arroz branco cozido (120g) + feijão carioca cozido (65g) | 185 g | 203 | 6,1 | 42,5 | 0,6 | 7,4 |
| 44 | Baião de dois | Arroz (100g) + feijão fradinho (60g) + carne seca desfiada (50g) + queijo coalho (25g) | 235 g | 389 | 26,8 | 40,2 | 12,8 | 4,6 |
| 45 | Risoto de frango com legumes | Arroz arbóreo/branco cremoso (150g) + frango em cubos (90g) + legumes (40g) + parmesão (10g) | 290 g | 398 | 34,4 | 43,2 | 9,2 | 2,2 |
| 46 | Panqueca salgada de frango ou carne com molho | 1 massa fina (45g) + recheio frango/patinho (80g) + molho de tomate natural (50g) | 175 g | 272 | 29,6 | 19,4 | 8,2 | 1,6 |
| 47 | Torta salgada fit de frango com aveia | Massa de ovo + aveia + iogurte (70g) + frango desfiado (70g) + tomate/milho (30g) | 170 g | 308 | 28,4 | 21,6 | 11,4 | 2,8 |
| 48 | Salada completa com frango grelhado | Folhas/alface/rúcula (60g) + tomate (60g) + cenoura ralada (40g) + frango grelhado (120g) + azeite (7g) | 287 g | 287 | 39,2 | 6,8 | 11,2 | 2,8 |
| 49 | Salada completa com atum e ovo cozido | Folhas (60g) + tomate (60g) + atum em água (80g) + 1 ovo cozido (50g) + azeite (5g) | 255 g | 234 | 27,8 | 4,2 | 11,4 | 1,8 |
| 50 | Sopa / caldo de legumes com frango desfiado | Mix legumes batidos (180g: batata, cenoura, abobrinha, chuchu) + frango desfiado (80g) + azeite (4g) | 264 g | 241 | 27,5 | 17,4 | 6,5 | 3,1 |

> **Variação extra sugerida:** *Caldo de abóbora cabotiá com carne seca desfiada* (250g → ~212 kcal | 19g P | 18g C | 7g G | 3,6g Fibra).

---

## 4. Combinações para Dietas Restritas (10 combinações)

| # | Perfil / Restrição | Nome da Combinação | Composição Base | Porção Padrão | Kcal | Prot (g) | Carb (g) | Gord (g) | Fibras (g) |
|---:|---|---|---|---:|---:|---:|---:|---:|---:|
| 51 | **Low Carb** | Omelete de 3 ovos com espinafre, tomate e queijo | 3 ovos (150g) + espinafre refogado (40g) + tomate (30g) + muçarela (25g) | 245 g | 328 | 26,8 | 4,2 | 22,6 | 1,6 |
| 52 | **Low Carb** | Abobrinha recheada com patinho moído e queijo | ½ abobrinha grande (120g) + patinho moído (100g) + muçarela gratinada (25g) | 245 g | 321 | 40,2 | 4,8 | 15,6 | 1,8 |
| 53 | **Low Carb** | Salada caprese com frango grelhado e azeite | Frango grelhado (120g) + muçarela de búfala/minas (35g) + tomate (70g) + manjericão + azeite (8g) | 233 g | 356 | 43,2 | 3,8 | 18,4 | 1,2 |
| 54 | **Sem Glúten / Sem Lactose** | Tapioca com frango desfiado, tomate e azeite | Goma de tapioca (60g) + frango desfiado (70g) + tomate picado (30g) + fio de azeite (4g) | 164 g | 308 | 22,8 | 34,2 | 8,4 | 0,6 |
| 55 | **Sem Glúten / Sem Lactose** | Cuscuz de milho com carne seca desfiada | Cuscuz cozido (120g) + carne seca dessalgada e desfiada (60g) + cebola/tomate (30g) | 210 g | 284 | 21,6 | 30,2 | 8,2 | 2,8 |
| 56 | **Sem Glúten / Sem Lactose** | Vitamina vegetal de banana com pasta de amendoim | Bebida vegetal de amêndoas (250ml) + banana prata (70g) + aveia sem glúten (25g) + pasta de amendoim (15g) | 360 g | 296 | 8,6 | 41,2 | 12,1 | 5,4 |
| 57 | **Vegano** | Prato vegano completo (arroz integral, feijão, tofu e brócolis) | Arroz integral (110g) + feijão carioca (80g) + tofu grelhado (100g) + brócolis (70g) + azeite (5g) | 365 g | 396 | 19,2 | 46,8 | 15,2 | 12,4 |
| 58 | **Vegano** | Macarrão à bolonhesa de PTS (soja) | Macarrão cozido (150g) + PTS hidratada refogada (90g) + molho de tomate natural (60g) + azeite (5g) | 305 g | 378 | 20,8 | 56,2 | 7,4 | 6,8 |
| 59 | **Vegano** | Wrap integral com homus, grão-de-bico e folhas | 1 Rap10 integral (33g) + homus (35g) + grão-de-bico temperado (50g) + folhas/tomate (40g) | 158 g | 268 | 9,8 | 36,4 | 9,4 | 6,2 |
| 60 | **Vegano** | Bowl de quinoa com lentilha, abacate e legumes assados | Quinoa cozida (100g) + lentilha cozida (80g) + abacate (50g) + cenoura/abobrinha assadas (80g) | 310 g | 328 | 12,6 | 42,8 | 12,2 | 12,8 |

---

## Como Isso Será Integrado ao Sistema (Após Sua Aprovação)

- Todas as **60 combinações** entrarão em [tacoFoods.ts](file:///c:/Users/NaoDr/Downloads/Nutri/src/data/tacoFoods.ts) com a categoria **`Combinações e Pratos Prontos`**.
- Cada item incluirá os ingredientes no nome/descrição de busca para que o nutricionista encontre digitando **tanto o nome do prato** (ex.: `"strogonoff"`, `"crepioca"`, `"misto quente"`) **quanto o ingrediente** (ex.: `"pao ovo"`, `"tapioca frango"`, `"amendoim banana"`).
- As porções caseiras (`1 unidade pronta`, `1 prato raso`, `1 concha`, `1 copo`, além de `Gramas (g)`) aparecerão automaticamente no seletor do **Montador de Dietas**.
