# Auditoria do Catálogo de Alimentos — NutriPlan Pro

> **Data da auditoria:** 27/12/2026  
> **Branch atual:** `main` (nenhum arquivo de código foi alterado nesta etapa)  
> **Escopo:** Inventário completo da base atual (`src/data/tacoFoods.ts`), diagnóstico técnico (API vs base local curada) e lista estruturada de alimentos faltantes por perfil nutricional para aprovação antes da implementação.

---

## 1. Diagnóstico do Catálogo Atual (`50 alimentos`)

Atualmente o arquivo [tacoFoods.ts](file:///c:/Users/NaoDr/Downloads/Nutri/src/data/tacoFoods.ts) possui apenas **50 alimentos** distribuídos em **12 categorias**.

> [!WARNING]
> **Bug de exibição identificado em [foodService.ts](file:///c:/Users/NaoDr/Downloads/Nutri/src/services/foodService.ts#L148-L150):**  
> Quando a barra de busca está vazia, `searchFoods('')` retorna apenas `TACO_FOODS.slice(0, 20)`. Isso faz com que a tela **Tabela de Alimentos** ([FoodDatabaseView.tsx](file:///c:/Users/NaoDr/Downloads/Nutri/src/components/foods/FoodDatabaseView.tsx)) exiba só **20 itens inicialmente**, escondendo os outros 30 alimentos e passando a impressão de que o banco é ainda menor. Esse limite será corrigido junto com a expansão do catálogo (exibindo a lista completa com filtro por categoria / paginação leve).

### Inventário Exato dos 50 Alimentos Atuais

#### Carnes e Ovos (5)
1. Peito de frango grelhado sem pele
2. Ovo de galinha inteiro cozido
3. Clara de ovo cozida
4. Patinho bovino moído / grelhado
5. Filé mignon bovino grelhado

#### Cereais e Derivados (5)
1. Arroz branco cozido
2. Arroz integral cozido
3. Aveia em flocos
4. Farelo de aveia
5. Tapioca (goma hidratada pronta)

#### Frutas (7)
1. Banana prata crua
2. Maçã gala com casca
3. Mamão papaia cru
4. Abacate cru
5. Morango cru
6. Laranja pera crua
7. Uva roxa / Thompson

#### Leguminosas (4)
1. Feijão carioca cozido (50% grão/caldo)
2. Feijão preto cozido
3. Grão de bico cozido
4. Lentilha cozida

#### Leites e Derivados (7)
1. Leite desnatado
2. Leite integral
3. Iogurte natural desnatado
4. Queijo cottage
5. Queijo minas frescal
6. Queijo muçarela
7. Requeijão cremoso light

#### Oleaginosas e Sementes (3)
1. Pasta de amendoim integral 100%
2. Castanha-do-pará (Castanha-do-Brasil)
3. Semente de chia

#### Pescados e Frutos do Mar (3)
1. Tilápia / Peixe branco grelhado
2. Salmão fresco grelhado
3. Atum ralado em água (conserva)

#### Pães e Massas (4)
1. Pão de forma tradicional
2. Pão de forma 100% integral
3. Pão francês
4. Macarrão cozido (espaguete/penne)

#### Suplementos (3)
1. Whey Protein Concentrado 80%
2. Whey Protein Isolado 90%
3. Creatina Monohidratada

#### Tubérculos e Raízes (3)
1. Batata doce cozida
2. Batata inglesa cozida
3. Mandioca / Aipim cozido

#### Verduras e Hortaliças (5)
1. Alface americana / crespa crua
2. Tomate cru
3. Cenoura crua ralada
4. Brócolis cozido no vapor
5. Abobrinha italiana cozida

#### Óleos e Gorduras (1)
1. Azeite de oliva extravirgem

---

## 2. Recomendação Técnica: Base Local Curada (TACO/TBCA) vs Nova API Externa

**Recomendação:** **Expandir a base local curada** (referência TACO/TBCA + nova categoria `Combinações e Pratos Prontos`) e **manter a API do Open Food Facts BR apenas como fallback online** para produtos industrializados de marca.

| Critério | Base Local Curada (TACO/TBCA + Combinações) | Nova API Externa (USDA / Nutritionix / Edamam) |
|---|---|---|
| **Velocidade de busca** | Instantânea (`< 1 ms`), sem travamentos | Latência de rede + timeouts (hoje `2.5s`) |
| **Funciona offline (Web / Android / iOS)** | **Sim**, 100% disponível sem internet | Não — falha sem conexão |
| **Realidade alimentar brasileira** | Cortes e preparos locais (*coração de frango*, *acém*, *coxão mole*, *cuscuz*, *requeijão*, *tapioca*, *pão de queijo*, *açaí*) | Em inglês, com foco em padrões americanos e nomes inconsistentes |
| **Custo & limites** | R$ 0, sem chaves nem *rate limits* | Exige API keys, cotas gratuitas baixas ou planos pagos |
| **Porções caseiras de consultório** | Padronizadas (`colher de sopa`, `fatia`, `unidade`, `concha`, `filé`, `g`) | Geralmente apenas `100g` ou medidas imperiais (`oz`, `cup`) |
| **Peso no aplicativo** | ~250–300 alimentos + ~60 combinações ≈ **50–70 KB gzipped** | Zero no bundle, mas alto custo operacional |

---

## 3. Lista de Alimentos Faltantes (~200 itens por perfil nutricional)

Os itens **em negrito** foram citados diretamente na sua revisão.

---

### Seção A — Dia a Dia Brasileiro

#### Carnes Bovinas, Suínas e Miúdos (19)
- Alcatra bovina grelhada
- Contrafilé bovino grelhado (sem gordura / com gordura)
- Coxão mole bovino cozido / grelhado
- Coxão duro bovino cozido
- Músculo bovino cozido
- Acém bovino cozido / moído
- Maminha bovina assada / grelhada
- Picanha bovina grelhada (sem gordura aparente)
- Picanha bovina grelhada (com capa de gordura)
- Carne seca / charque dessalgada e cozida
- Carne moída de primeira (patinho/coxão mole) refogada
- Carne moída de segunda (acém/paleta) refogada
- Fígado bovino grelhado / acebolado
- Lombo suíno assado / grelhado
- Filé mignon suíno grelhado
- Pernil suíno assado
- Bisteca suína grelhada
- Bacon em cubos / fatia (porção controlada)
- Peito de peru fatiado / presunto magro cozido

#### Aves e Ovos (10)
- **Coração de frango grelhado / assado**
- Coxa de frango (com pele / sem pele)
- Sobrecoxa de frango (com pele / sem pele)
- Frango desfiado cozido (peito temperado)
- Asa / tulipa de frango assada
- Fígado de frango cozido / grelhado
- Moela de frango cozida
- Ovo de galinha mexido
- Ovo de galinha frito (pouco óleo)
- Ovo de codorna cozido

#### Pescados e Frutos do Mar (13)
- Sardinha fresca assada
- Sardinha em lata (conserva em óleo / em molho de tomate / água)
- Filé de merluza grelhado / cozido
- Pescada branca grelhada
- Bacalhau dessalgado cozido
- Camarão cozido / grelhado
- Cação em posta cozido
- Cavala assada / grelhada
- Truta grelhada
- Pintado / surubim grelhado
- Atum em lata (conserva em óleo, escorrido)
- Lula cozida / grelhada
- Polvo cozido / kani kama

#### Cereais, Grãos e Farinhas (14)
- **Granola tradicional**
- **Granola sem açúcar / low carb**
- Arroz parboilizado cozido
- Arroz negro cozido
- Arroz 7 grãos cozido
- Cuscuz de milho cozido (flocão)
- Quinoa cozida
- Milho verde cozido
- Pipoca estourada (sem óleo / com pouco óleo)
- Polenta / angu cozido
- Farinha de aveia
- Farinha de mandioca torrada
- Farofa pronta tradicional
- Gérmen de trigo

#### Pães, Massas e Biscoitos (9)
- Pão sírio / árabe (branco e integral)
- Wrap / tortilha (tipo Rap10 tradicional e integral)
- Pão de queijo assado
- Biscoito de arroz integral
- Torrada integral
- Pão de centeio / pão australiano
- Macarrão integral cozido
- Nhoque de batata cozido
- Biscoito água e sal / cream cracker

#### Oleaginosas e Sementes (12)
- **Amendoim torrado sem sal**
- Castanha de caju torrada
- Nozes
- Amêndoas
- Avelã
- Pistache
- Macadâmia
- Semente de linhaça (dourada e marrom)
- Semente de abóbora torrada
- Semente de girassol
- Gergelim (branco / preto)
- Coco seco ralado (sem açúcar)

#### Frutas (21)
- Banana nanica crua
- Banana da terra cozida / grelhada
- Maçã fuji / maçã verde
- Pera crua
- Abacaxi cru
- Melancia crua
- Melão cru
- Manga palmer / tommy crua
- Kiwi cru
- Goiaba vermelha / branca crua
- Maracujá (polpa crua)
- Limão tahiti / siciliano (suco)
- Mexerica / tangerina crua
- Ameixa fresca e ameixa seca
- Caqui cru
- Figo fresco
- Jabuticaba crua
- Pitaya crua
- Coco fresco (polpa)
- Uva passa
- Tâmara seca e açaí puro (polpa sem açúcar)

#### Verduras, Legumes e Hortaliças (22)
- Couve manteiga (crua / refogada)
- Espinafre (cru / refogado)
- Rúcula crua
- Agrião cru
- Pepino cru
- Beterraba crua e cozida
- Abóbora cabotiá cozida / assada
- Chuchu cozido
- Vagem cozida
- Couve-flor cozida no vapor
- Repolho branco e repolho roxo
- Berinjela cozida / grelhada
- Pimentão (verde, vermelho e amarelo)
- Quiabo refogado
- Palmito em conserva
- Aspargos cozidos / grelhados
- Milho / ervilha fresca
- Cogumelo champignon
- Cogumelo shimeji / shiitake refogado
- Cebola crua / refogada
- Alho cru

#### Tubérculos e Raízes (6)
- Inhame cozido
- Cará cozido
- Batata baroa (mandioquinha) cozida
- Purê de batata inglesa
- Purê de batata doce
- Batata inglesa assada / airfryer

#### Leguminosas (5)
- Feijão fradinho cozido
- Feijão branco cozido
- Feijão vermelho cozido
- Ervilha cozida
- Fava cozida

#### Leites e Derivados (14)
- Leite semidesnatado
- Iogurte grego tradicional
- Iogurte grego zero açúcar
- Iogurte natural integral
- Coalhada natural
- Kefir de leite
- Queijo ricota fresca
- Creme de ricota light
- Queijo prato
- Queijo parmesão ralado
- Queijo coalho
- Queijo meia cura
- Queijo provolone
- Cream cheese light e requeijão tradicional

#### Óleos, Gorduras, Doces e Temperos (13)
- Manteiga com sal / sem sal
- Manteiga ghee
- Óleo de coco extravirgem
- Creme de leite (tradicional e light)
- Maionese (tradicional e light)
- Mel de abelha
- Melado de cana
- Açúcar demerara / mascavo
- Geleia de frutas tradicional
- Geleia 100% fruta (sem adição de açúcar)
- Chocolate 70% cacau
- Cacau em pó 100%
- Doce de leite e extrato/molho de tomate natural

#### Bebidas (5)
- Café coado sem açúcar
- Chá verde / camomila / hibisco (sem açúcar)
- Água de coco natural
- Suco de laranja natural (sem açúcar)
- Suco de uva integral (sem açúcar)

---

### Seção B — Dietas Restritas

#### Sem Lactose / APLV (9)
- Leite zero lactose (desnatado e integral)
- Iogurte zero lactose
- Queijo minas frescal zero lactose
- Queijo muçarela zero lactose
- Requeijão cremoso zero lactose
- Bebida vegetal de amêndoas (sem açúcar)
- Bebida vegetal de aveia
- Bebida vegetal de soja
- Bebida vegetal de coco e leite de coco culinário

#### Sem Glúten (8)
- Pão sem glúten (forma)
- Macarrão de arroz cozido
- Macarrão de grão-de-bico / lentilha cozido
- Farinha de arroz
- Farinha de amêndoas
- Farinha de coco
- Polvilho doce / azedo
- Cuscuz de arroz e flocão de milho (certificado sem glúten)

#### Low Carb / Cetogênica (9)
- Pão low carb (farinha de amêndoas/linhaça)
- Macarrão konjac cozido
- Farinha de linhaça dourada
- Psyllium em pó / casca
- Óleo TCM (MCT)
- Azeitona verde / preta
- Queijo brie / gorgonzola
- Torresmo magro / pele de frango assada
- Guacamole / creme de leite fresco (nata)

#### Vegetariana / Vegana (10)
- Tofu firme / tofu soft
- Proteína texturizada de soja — PTS (hidratada e seca)
- Edamame cozido
- Tempeh
- Seitan
- Homus (pasta de grão-de-bico)
- Tahine (pasta de gergelim)
- Levedura nutricional
- Hambúrguer vegetal (grão-de-bico / lentilha)
- Proteína vegetal em pó (ervilha / arroz)

---

### Seção C — Dietas de Atletas & Performance

#### Proteínas Práticas (6)
- Bebida láctea proteica (tipo YoPRO / Whey pronto 15g–25g)
- Barra de proteína (média 45–60g)
- Albumina em pó
- Caseína micelar
- Carne bovina magra (lagarto / coxão mole cozido)
- Clara de ovo pasteurizada líquida

#### Carboidratos Pré / Intra / Pós-treino (12)
- Maltodextrina
- Palatinose (isomaltulose)
- Dextrose
- Waxy maize
- Gel de carboidrato (sachê)
- Banana passa
- Rapadura
- Goiabada cascão
- Doce de leite pastoso (pré-treino)
- Pão de forma branco / bisnaguinha
- Arroz doce fit
- Suco de beterraba

#### Hidratação & Ergogênicos (4)
- Isotônico esportivo (tipo Gatorade)
- Água de coco (reidratação)
- Pasta de amendoim proteica (com whey)
- Colágeno hidrolisado

---

### Seção D — Dietas de Ganho de Peso / Hipercalóricas (Bulking & Recuperação Ponderal)

- Hipercalórico / Massa em pó
- Pasta de amendoim integral / com cacau
- Pasta de castanha de caju
- Mix de oleaginosas (castanhas + nozes + amêndoas)
- Abacate com mel / aveia *(ver também em [COMBINACOES_DE_ALIMENTOS.md](file:///c:/Users/NaoDr/Downloads/Nutri/COMBINACOES_DE_ALIMENTOS.md))*
- Açaí batido com banana e granola *(ver combinações)*
- Leite em pó integral
- Queijo parmesão / muçarela (para enriquecer preparações)
- Azeite de oliva extravirgem (adição calórica em pratos prontos)
- Mel / melado de cana
- Banana nanica + aveia + pasta de amendoim *(ver combinações)*
- Carboidratos de fácil ingestão em maiores porções (batata inglesa, mandioca, macarrão)
- Ovos inteiros (em vez de somente claras)
- Cortes proteicos de maior densidade calórica (sobrecoxa de frango, salmão, sardinha, contrafilé)

---

## 4. Próximos Passos Sugeridos (Aguardando Sua Aprovação)

1. Aprovar a lista acima (e informar se deseja incluir/remover algum alimento específico).
2. Revisar o documento de combinações prontas em [COMBINACOES_DE_ALIMENTOS.md](file:///c:/Users/NaoDr/Downloads/Nutri/COMBINACOES_DE_ALIMENTOS.md).
3. Após sua aprovação, implementamos tudo na branch `main`:
   - Expansão de `src/data/tacoFoods.ts` com **~200 novos alimentos** + nova categoria **`Combinações e Pratos Prontos`** (~60 itens);
   - Correção do limite `TACO_FOODS.slice(0, 20)` em `src/services/foodService.ts` para exibir todos os alimentos/categorias na busca vazia;
   - Preservação do fallback online no **Open Food Facts BR** para produtos industrializados de marca.
