import type { FoodItem } from '../types';

const r1 = (n: number) => Math.round(n * 10) / 10;

/**
 * Helper para converter os valores nutricionais de uma combinação por porção padrão (P gramas)
 * para a base padronizada 100g do sistema, mantendo porções caseiras exatas.
 */
function combo(
  id: string,
  name: string,
  portionGrams: number,
  kcal: number,
  protein: number,
  carbs: number,
  fats: number,
  fiber: number
): FoodItem {
  const half = Math.max(1, Math.round(portionGrams / 2));
  return {
    id,
    name,
    category: 'Combinações e Pratos Prontos',
    baseQty: 100,
    baseUnit: 'g',
    calories: Math.round((kcal * 100) / portionGrams),
    protein: r1((protein * 100) / portionGrams),
    carbs: r1((carbs * 100) / portionGrams),
    fats: r1((fats * 100) / portionGrams),
    fiber: r1((fiber * 100) / portionGrams),
    source: 'taco',
    commonPortions: [
      { name: `1 porção pronta (${portionGrams}g)`, weightGrams: portionGrams },
      { name: `Meia porção (${half}g)`, weightGrams: half },
      { name: 'Gramas (g)', weightGrams: 1 },
    ],
  };
}

function extra(
  id: string,
  name: string,
  category: string,
  calories: number,
  protein: number,
  carbs: number,
  fats: number,
  fiber: number,
  commonPortions: { name: string; weightGrams: number }[],
  sodium?: number
): FoodItem {
  const hasGrams = commonPortions.some((p) => p.weightGrams === 1);
  return {
    id,
    name,
    category,
    baseQty: 100,
    baseUnit: 'g',
    calories,
    protein,
    carbs,
    fats,
    fiber,
    sodium,
    source: 'taco',
    commonPortions: hasGrams ? commonPortions : [...commonPortions, { name: 'Gramas (g)', weightGrams: 1 }],
  };
}

// =========================================================================
// BLOCO 1: ALIMENTOS MODERNOS, RESTRITOS, ATLETAS & GANHO DE PESO (~85 itens)
// =========================================================================
export const MODERN_EXTRA_FOODS: FoodItem[] = [
  // Cereais / Pães / Sem Glúten / Low Carb
  extra('ext-granola-trad', 'Granola tradicional', 'Cereais e Derivados', 421, 9.8, 66.5, 13.0, 6.8, [
    { name: 'Colher de sopa (15g)', weightGrams: 15 },
    { name: 'Porção (40g)', weightGrams: 40 },
    { name: 'Xícara (80g)', weightGrams: 80 },
  ], 130),
  extra('ext-granola-zero', 'Granola sem açúcar / low carb', 'Cereais e Derivados', 485, 14.2, 24.0, 36.5, 11.2, [
    { name: 'Colher de sopa (15g)', weightGrams: 15 },
    { name: 'Porção (30g)', weightGrams: 30 },
  ], 60),
  extra('ext-rap10-trad', 'Wrap / Tortilha tradicional (tipo Rap10)', 'Pães e Massas', 298, 7.6, 51.2, 6.8, 2.4, [
    { name: '1 unidade (33g)', weightGrams: 33 },
    { name: '2 unidades (66g)', weightGrams: 66 },
  ], 540),
  extra('ext-rap10-int', 'Wrap / Tortilha integral (tipo Rap10 Fit)', 'Pães e Massas', 278, 8.8, 44.5, 6.1, 6.2, [
    { name: '1 unidade (33g)', weightGrams: 33 },
    { name: '2 unidades (66g)', weightGrams: 66 },
  ], 490),
  extra('ext-pao-sirio', 'Pão sírio / árabe branco', 'Pães e Massas', 275, 9.1, 55.7, 1.2, 2.2, [
    { name: '1 folha média (50g)', weightGrams: 50 },
  ], 420),
  extra('ext-pao-sirio-int', 'Pão sírio / árabe integral', 'Pães e Massas', 252, 9.8, 47.0, 2.5, 6.5, [
    { name: '1 folha média (50g)', weightGrams: 50 },
  ], 380),
  extra('ext-biscoito-arroz', 'Biscoito de arroz integral', 'Pães e Massas', 387, 7.8, 81.2, 2.8, 3.6, [
    { name: '1 unidade (8g)', weightGrams: 8 },
    { name: '3 unidades (24g)', weightGrams: 24 },
  ], 160),
  extra('ext-torrada-int', 'Torrada integral', 'Pães e Massas', 380, 12.5, 66.0, 6.2, 7.8, [
    { name: '1 unidade (10g)', weightGrams: 10 },
    { name: '3 unidades (30g)', weightGrams: 30 },
  ], 460),
  extra('ext-pao-sem-gluten', 'Pão de forma sem glúten', 'Pães e Massas', 258, 4.5, 48.0, 5.2, 4.2, [
    { name: '1 fatia (25g)', weightGrams: 25 },
    { name: '2 fatias (50g)', weightGrams: 50 },
  ], 340),
  extra('ext-pao-low-carb', 'Pão low carb (farinha de amêndoas e linhaça)', 'Pães e Massas', 265, 14.5, 8.2, 19.8, 7.6, [
    { name: '1 fatia (30g)', weightGrams: 30 },
    { name: '2 fatias (60g)', weightGrams: 60 },
  ], 280),
  extra('ext-macarrao-int', 'Macarrão integral cozido', 'Pães e Massas', 124, 5.3, 26.5, 0.5, 4.5, [
    { name: 'Pegador (80g)', weightGrams: 80 },
    { name: 'Escumadeira / Prato (140g)', weightGrams: 140 },
  ], 2),
  extra('ext-macarrao-arroz', 'Macarrão de arroz cozido (sem glúten)', 'Pães e Massas', 109, 1.8, 24.0, 0.2, 1.0, [
    { name: 'Porção média (140g)', weightGrams: 140 },
  ], 4),
  extra('ext-macarrao-grao-bico', 'Macarrão de grão-de-bico cozido (sem glúten)', 'Pães e Massas', 142, 8.2, 23.4, 2.0, 5.2, [
    { name: 'Porção média (140g)', weightGrams: 140 },
  ], 10),
  extra('ext-macarrao-konjac', 'Macarrão konjac / shirataki cozido (low carb)', 'Pães e Massas', 9, 0.2, 2.0, 0.0, 2.0, [
    { name: 'Porção (150g)', weightGrams: 150 },
  ], 0),
  extra('ext-quinoa-cozida', 'Quinoa cozida', 'Cereais e Derivados', 120, 4.4, 21.3, 1.9, 2.8, [
    { name: 'Colher de sopa (25g)', weightGrams: 25 },
    { name: 'Colher de servir (50g)', weightGrams: 50 },
    { name: 'Porção (100g)', weightGrams: 100 },
  ], 7),
  extra('ext-farinha-aveia', 'Farinha de aveia', 'Cereais e Derivados', 385, 14.2, 65.8, 7.2, 8.5, [
    { name: 'Colher de sopa (15g)', weightGrams: 15 },
    { name: 'Porção (30g)', weightGrams: 30 },
  ], 5),
  extra('ext-farinha-arroz', 'Farinha de arroz (sem glúten)', 'Cereais e Derivados', 366, 6.0, 80.1, 1.4, 2.4, [
    { name: 'Colher de sopa (15g)', weightGrams: 15 },
    { name: 'Porção (30g)', weightGrams: 30 },
  ], 2),
  extra('ext-farinha-amendoas', 'Farinha de amêndoas (low carb)', 'Oleaginosas e Sementes', 571, 21.4, 20.0, 50.0, 10.7, [
    { name: 'Colher de sopa (12g)', weightGrams: 12 },
    { name: 'Porção (30g)', weightGrams: 30 },
  ], 2),
  extra('ext-farinha-coco', 'Farinha de coco (low carb)', 'Oleaginosas e Sementes', 368, 17.0, 26.0, 13.0, 38.0, [
    { name: 'Colher de sopa (10g)', weightGrams: 10 },
  ], 35),
  extra('ext-farinha-linhaca', 'Farinha de linhaça dourada', 'Oleaginosas e Sementes', 495, 14.1, 43.3, 32.3, 33.5, [
    { name: 'Colher de sopa (15g)', weightGrams: 15 },
  ], 9),
  extra('ext-psyllium', 'Psyllium em pó / casca', 'Cereais e Derivados', 200, 1.5, 89.0, 0.5, 78.0, [
    { name: 'Colher de chá (5g)', weightGrams: 5 },
    { name: 'Colher de sopa (10g)', weightGrams: 10 },
  ], 10),
  extra('ext-polvilho', 'Polvilho doce / azedo (sem glúten)', 'Cereais e Derivados', 351, 0.4, 86.8, 0.0, 0.2, [
    { name: 'Colher de sopa (15g)', weightGrams: 15 },
  ], 6),
  extra('ext-flocao-milho', 'Flocão de milho cru (para cuscuz)', 'Cereais e Derivados', 361, 7.6, 78.5, 1.5, 3.8, [
    { name: 'Colher de sopa (20g)', weightGrams: 20 },
    { name: 'Porção seca (50g)', weightGrams: 50 },
  ], 5),
  extra('ext-pao-queijo', 'Pão de queijo assado', 'Pães e Massas', 310, 5.2, 34.0, 17.0, 0.6, [
    { name: '1 unidade média (40g)', weightGrams: 40 },
    { name: '2 unidades (80g)', weightGrams: 80 },
  ], 410),
  extra('ext-bisnaguinha', 'Bisnaguinha tradicional', 'Pães e Massas', 312, 8.2, 56.0, 6.0, 2.0, [
    { name: '1 unidade (20g)', weightGrams: 20 },
    { name: '2 unidades (40g)', weightGrams: 40 },
  ], 380),
  extra('ext-panqueca-simples', 'Panqueca simples (massa fina)', 'Pães e Massas', 227, 6.4, 28.3, 9.7, 1.2, [
    { name: '1 disco fino (45g)', weightGrams: 45 },
  ], 310),

  // Oleaginosas / Pastas / Gorduras Saudáveis
  extra('ext-amendoim-sem-sal', 'Amendoim torrado sem sal', 'Oleaginosas e Sementes', 585, 25.8, 20.5, 49.0, 8.4, [
    { name: 'Colher de sopa (15g)', weightGrams: 15 },
    { name: 'Punhado (30g)', weightGrams: 30 },
  ], 6),
  extra('ext-pasta-amendoim-prot', 'Pasta de amendoim proteica (com whey)', 'Oleaginosas e Sementes', 540, 34.0, 20.0, 36.0, 5.5, [
    { name: 'Colher de sopa (15g)', weightGrams: 15 },
    { name: 'Colher de sopa cheia (30g)', weightGrams: 30 },
  ], 95),
  extra('ext-pasta-caju', 'Pasta de castanha de caju integral', 'Oleaginosas e Sementes', 588, 18.2, 27.5, 46.8, 3.3, [
    { name: 'Colher de sopa (15g)', weightGrams: 15 },
    { name: 'Colher de sopa cheia (30g)', weightGrams: 30 },
  ], 12),
  extra('ext-mix-oleaginosas', 'Mix de oleaginosas (castanhas, nozes e amêndoas)', 'Oleaginosas e Sementes', 615, 17.5, 17.8, 54.5, 7.6, [
    { name: 'Punhado pequeno (20g)', weightGrams: 20 },
    { name: 'Porção (30g)', weightGrams: 30 },
  ], 5),
  extra('ext-semente-abobora', 'Semente de abóbora torrada sem sal', 'Oleaginosas e Sementes', 559, 30.2, 10.7, 49.1, 6.0, [
    { name: 'Colher de sopa (15g)', weightGrams: 15 },
    { name: 'Punhado (30g)', weightGrams: 30 },
  ], 7),
  extra('ext-semente-girassol', 'Semente de girassol torrada sem sal', 'Oleaginosas e Sementes', 584, 20.8, 20.0, 51.5, 8.6, [
    { name: 'Colher de sopa (15g)', weightGrams: 15 },
  ], 9),
  extra('ext-coco-ralado-seco', 'Coco seco ralado sem açúcar', 'Oleaginosas e Sementes', 660, 6.9, 23.7, 64.5, 16.3, [
    { name: 'Colher de sopa (10g)', weightGrams: 10 },
  ], 37),
  extra('ext-manteiga-ghee', 'Manteiga ghee (clarificada)', 'Óleos e Gorduras', 876, 0.0, 0.0, 99.5, 0.0, [
    { name: 'Colher de chá (5g)', weightGrams: 5 },
    { name: 'Colher de sobremesa (10g)', weightGrams: 10 },
  ], 0),
  extra('ext-oleo-coco', 'Óleo de coco extravirgem', 'Óleos e Gorduras', 862, 0.0, 0.0, 100.0, 0.0, [
    { name: 'Colher de chá (5g)', weightGrams: 5 },
    { name: 'Colher de sopa (12g)', weightGrams: 12 },
  ], 0),
  extra('ext-oleo-tcm', 'Óleo TCM (MCT)', 'Óleos e Gorduras', 855, 0.0, 0.0, 95.0, 0.0, [
    { name: 'Colher de chá (5g)', weightGrams: 5 },
    { name: 'Colher de sopa (14g)', weightGrams: 14 },
  ], 0),
  extra('ext-creme-leite-light', 'Creme de leite light', 'Leites e Derivados', 178, 2.2, 4.0, 17.0, 0.0, [
    { name: 'Colher de sopa (15g)', weightGrams: 15 },
    { name: 'Porção (30g)', weightGrams: 30 },
  ], 45),
  extra('ext-maionese-light', 'Maionese light', 'Óleos e Gorduras', 260, 0.8, 12.0, 23.0, 0.0, [
    { name: 'Colher de sopa (15g)', weightGrams: 15 },
  ], 680),

  // Laticínios Modernos, Zero Lactose & Bebidas Vegetais
  extra('ext-iogurte-grego-trad', 'Iogurte grego tradicional', 'Leites e Derivados', 105, 5.2, 11.2, 4.3, 0.0, [
    { name: 'Pote (90g)', weightGrams: 90 },
    { name: 'Pote (100g)', weightGrams: 100 },
  ], 42),
  extra('ext-iogurte-grego-zero', 'Iogurte grego zero açúcar / natural', 'Leites e Derivados', 62, 6.5, 4.2, 2.0, 0.0, [
    { name: 'Pote (100g)', weightGrams: 100 },
    { name: 'Pote (160g)', weightGrams: 160 },
  ], 38),
  extra('ext-iogurte-nat-int', 'Iogurte natural integral', 'Leites e Derivados', 66, 3.8, 5.0, 3.4, 0.0, [
    { name: 'Pote (160g)', weightGrams: 160 },
    { name: 'Pote (170g)', weightGrams: 170 },
  ], 48),
  extra('ext-kefir', 'Kefir de leite integral', 'Leites e Derivados', 62, 3.6, 4.7, 3.3, 0.0, [
    { name: 'Copo (200ml)', weightGrams: 200 },
  ], 42),
  extra('ext-coalhada', 'Coalhada natural', 'Leites e Derivados', 72, 4.0, 5.2, 3.8, 0.0, [
    { name: 'Colher de sopa (30g)', weightGrams: 30 },
    { name: 'Pote (150g)', weightGrams: 150 },
  ], 45),
  extra('ext-creme-ricota-light', 'Creme de ricota light', 'Leites e Derivados', 135, 9.2, 3.8, 9.1, 0.0, [
    { name: 'Colher de sopa (25g)', weightGrams: 25 },
  ], 290),
  extra('ext-cream-cheese-light', 'Cream cheese light', 'Leites e Derivados', 180, 6.8, 3.5, 15.2, 0.0, [
    { name: 'Colher de sopa (25g)', weightGrams: 25 },
  ], 340),
  extra('ext-requeijao-trad', 'Requeijão cremoso tradicional', 'Leites e Derivados', 257, 9.6, 2.4, 23.4, 0.0, [
    { name: 'Colher de sopa (25g)', weightGrams: 25 },
  ], 540),
  extra('ext-leite-zero-lac-desn', 'Leite zero lactose desnatado', 'Leites e Derivados', 35, 3.3, 4.8, 0.2, 0.0, [
    { name: 'Copo americano (200ml)', weightGrams: 200 },
  ], 50),
  extra('ext-leite-zero-lac-int', 'Leite zero lactose integral', 'Leites e Derivados', 60, 3.1, 4.6, 3.2, 0.0, [
    { name: 'Copo americano (200ml)', weightGrams: 200 },
  ], 48),
  extra('ext-iogurte-zero-lac', 'Iogurte natural zero lactose', 'Leites e Derivados', 58, 4.0, 5.2, 2.1, 0.0, [
    { name: 'Pote (160g)', weightGrams: 160 },
  ], 48),
  extra('ext-minas-zero-lac', 'Queijo minas frescal zero lactose', 'Leites e Derivados', 260, 17.0, 3.0, 19.8, 0.0, [
    { name: 'Fatia média (35g)', weightGrams: 35 },
  ], 32),
  extra('ext-mucarela-zero-lac', 'Queijo muçarela zero lactose', 'Leites e Derivados', 325, 22.4, 2.8, 24.8, 0.0, [
    { name: 'Fatia (20g)', weightGrams: 20 },
  ], 575),
  extra('ext-requeijao-zero-lac', 'Requeijão cremoso zero lactose', 'Leites e Derivados', 248, 9.2, 2.6, 22.5, 0.0, [
    { name: 'Colher de sopa (25g)', weightGrams: 25 },
  ], 520),
  extra('ext-bebida-amendoas', 'Bebida vegetal de amêndoas sem açúcar', 'Bebidas', 17, 0.6, 0.7, 1.3, 0.3, [
    { name: 'Copo (200ml)', weightGrams: 200 },
    { name: 'Copo grande (250ml)', weightGrams: 250 },
  ], 65),
  extra('ext-bebida-aveia', 'Bebida vegetal de aveia', 'Bebidas', 46, 1.0, 7.6, 1.3, 0.8, [
    { name: 'Copo (200ml)', weightGrams: 200 },
  ], 42),
  extra('ext-bebida-soja', 'Bebida vegetal de soja sem açúcar', 'Bebidas', 34, 3.2, 1.6, 1.7, 0.5, [
    { name: 'Copo (200ml)', weightGrams: 200 },
  ], 38),
  extra('ext-bebida-coco', 'Bebida vegetal de coco (para beber)', 'Bebidas', 24, 0.2, 1.2, 2.0, 0.0, [
    { name: 'Copo (200ml)', weightGrams: 200 },
  ], 25),
  extra('ext-leite-coco-cul', 'Leite de coco culinário', 'Leites e Derivados', 197, 1.6, 3.2, 20.5, 0.8, [
    { name: 'Colher de sopa (15g)', weightGrams: 15 },
    { name: 'Porção (50ml)', weightGrams: 50 },
  ], 15),
  extra('ext-leite-po-int', 'Leite em pó integral', 'Leites e Derivados', 496, 26.3, 38.4, 26.7, 0.0, [
    { name: 'Colher de sopa (15g)', weightGrams: 15 },
    { name: '2 colheres de sopa (30g)', weightGrams: 30 },
  ], 370),

  // Vegetarianos / Veganos
  extra('ext-tofu-firme', 'Tofu firme (queijo de soja)', 'Leguminosas', 83, 10.0, 1.9, 4.8, 1.2, [
    { name: 'Fatia média (50g)', weightGrams: 50 },
    { name: 'Porção (100g)', weightGrams: 100 },
  ], 7),
  extra('ext-pts-hidratada', 'Proteína texturizada de soja (PTS hidratada)', 'Leguminosas', 105, 16.5, 9.2, 0.5, 5.2, [
    { name: 'Colher de sopa (25g)', weightGrams: 25 },
    { name: 'Porção (100g)', weightGrams: 100 },
  ], 8),
  extra('ext-pts-seca', 'Proteína texturizada de soja (PTS seca)', 'Leguminosas', 330, 50.0, 30.0, 1.2, 16.0, [
    { name: 'Colher de sopa (15g)', weightGrams: 15 },
    { name: 'Porção (30g)', weightGrams: 30 },
  ], 15),
  extra('ext-edamame', 'Edamame cozido (soja verde)', 'Leguminosas', 121, 11.9, 8.9, 5.2, 5.2, [
    { name: 'Porção (80g)', weightGrams: 80 },
    { name: 'Xícara (150g)', weightGrams: 150 },
  ], 6),
  extra('ext-tempeh', 'Tempeh (soja fermentada)', 'Leguminosas', 193, 20.3, 7.6, 10.8, 6.2, [
    { name: 'Porção (100g)', weightGrams: 100 },
  ], 9),
  extra('ext-seitan', 'Seitan (glúten de trigo cozido)', 'Carnes e Derivados', 142, 24.5, 6.8, 1.8, 0.8, [
    { name: 'Porção (100g)', weightGrams: 100 },
  ], 240),
  extra('ext-homus', 'Homus (pasta de grão-de-bico)', 'Leguminosas', 166, 7.9, 14.3, 9.6, 6.0, [
    { name: 'Colher de sopa (25g)', weightGrams: 25 },
  ], 379),
  extra('ext-tahine', 'Tahine (pasta de gergelim)', 'Oleaginosas e Sementes', 595, 17.0, 21.2, 53.8, 9.3, [
    { name: 'Colher de sopa (15g)', weightGrams: 15 },
  ], 115),
  extra('ext-levedura-nutr', 'Levedura nutricional', 'Outros', 345, 50.0, 32.0, 4.0, 20.0, [
    { name: 'Colher de sopa (10g)', weightGrams: 10 },
  ], 25),
  extra('ext-hamb-vegetal', 'Hambúrguer vegetal (grão-de-bico / lentilha)', 'Leguminosas', 188, 11.2, 22.4, 5.8, 6.5, [
    { name: '1 unidade (80g)', weightGrams: 80 },
  ], 320),

  // Atletas, Suplementos, Hipercalóricos & Práticos do Dia a Dia
  extra('ext-yopro-15g', 'Bebida láctea proteica 15g (tipo YoPRO)', 'Suplementos', 65, 6.0, 6.8, 1.5, 0.4, [
    { name: '1 garrafinha (250ml)', weightGrams: 250 },
  ], 80),
  extra('ext-yopro-25g', 'Bebida láctea proteica 25g (tipo YoPRO)', 'Suplementos', 73, 10.0, 5.2, 1.2, 0.4, [
    { name: '1 garrafinha (250ml)', weightGrams: 250 },
  ], 88),
  extra('ext-barra-proteina', 'Barra de proteína', 'Suplementos', 370, 32.0, 34.0, 12.0, 6.5, [
    { name: '1 unidade (45g)', weightGrams: 45 },
    { name: '1 unidade grande (60g)', weightGrams: 60 },
  ], 240),
  extra('ext-proteina-veg', 'Proteína vegetal em pó (ervilha / arroz)', 'Suplementos', 385, 76.0, 8.5, 5.2, 3.0, [
    { name: '1 Scoop / Dosador (30g)', weightGrams: 30 },
  ], 480),
  extra('ext-albumina', 'Albumina em pó', 'Suplementos', 372, 80.0, 5.0, 0.5, 0.0, [
    { name: '1 Scoop / Dosador (30g)', weightGrams: 30 },
  ], 920),
  extra('ext-caseina', 'Caseína micelar em pó', 'Suplementos', 360, 78.0, 6.0, 2.0, 0.5, [
    { name: '1 Scoop / Dosador (30g)', weightGrams: 30 },
  ], 210),
  extra('ext-hipercalorico', 'Hipercalórico / Massa em pó', 'Suplementos', 380, 18.0, 72.0, 2.2, 1.5, [
    { name: '1 Scoop (40g)', weightGrams: 40 },
    { name: 'Porção padrão (120g)', weightGrams: 120 },
  ], 180),
  extra('ext-maltodextrina', 'Maltodextrina em pó', 'Suplementos', 380, 0.0, 95.0, 0.0, 0.0, [
    { name: 'Colher de sopa (15g)', weightGrams: 15 },
    { name: 'Porção (30g)', weightGrams: 30 },
  ], 10),
  extra('ext-palatinose', 'Palatinose (isomaltulose)', 'Suplementos', 388, 0.0, 97.0, 0.0, 0.0, [
    { name: 'Dosador (15g)', weightGrams: 15 },
    { name: 'Porção (30g)', weightGrams: 30 },
  ], 0),
  extra('ext-dextrose', 'Dextrose em pó', 'Suplementos', 365, 0.0, 91.0, 0.0, 0.0, [
    { name: 'Porção (30g)', weightGrams: 30 },
  ], 0),
  extra('ext-waxy-maize', 'Waxy maize', 'Suplementos', 360, 0.0, 90.0, 0.0, 0.0, [
    { name: 'Dosador (30g)', weightGrams: 30 },
  ], 0),
  extra('ext-gel-carb', 'Gel de carboidrato (esportivo)', 'Suplementos', 280, 0.0, 70.0, 0.0, 0.0, [
    { name: '1 sachê (30g)', weightGrams: 30 },
  ], 190),
  extra('ext-colageno', 'Colágeno hidrolisado em pó', 'Suplementos', 360, 90.0, 0.0, 0.0, 0.0, [
    { name: 'Dosador (10g)', weightGrams: 10 },
  ], 120),
  extra('ext-isotonico', 'Isotônico esportivo (tipo Gatorade)', 'Bebidas', 24, 0.0, 6.0, 0.0, 0.0, [
    { name: 'Copo (200ml)', weightGrams: 200 },
    { name: 'Garrafa (500ml)', weightGrams: 500 },
  ], 45),
  extra('ext-clara-past', 'Clara de ovo pasteurizada líquida', 'Ovos e Derivados', 50, 10.8, 0.7, 0.1, 0.0, [
    { name: 'Porção (100ml)', weightGrams: 100 },
    { name: 'Copo (200ml)', weightGrams: 200 },
  ], 160),
  extra('ext-banana-passa', 'Banana passa (desidratada)', 'Frutas', 300, 3.2, 74.0, 0.8, 7.2, [
    { name: '2 unidades (30g)', weightGrams: 30 },
  ], 8),
  extra('ext-tamara-seca', 'Tâmara seca sem caroço', 'Frutas', 282, 2.5, 75.0, 0.4, 8.0, [
    { name: '2 unidades (16g)', weightGrams: 16 },
    { name: '4 unidades (32g)', weightGrams: 32 },
  ], 2),
  extra('ext-acai-puro', 'Açaí puro sem açúcar (polpa)', 'Frutas', 60, 0.8, 6.2, 3.9, 2.6, [
    { name: 'Porção (100g)', weightGrams: 100 },
    { name: 'Tigela (150g)', weightGrams: 150 },
  ], 7),
  extra('ext-geleia-100', 'Geleia 100% fruta (sem adição de açúcar)', 'Doces e Açúcares', 165, 0.5, 40.0, 0.2, 1.5, [
    { name: 'Colher de sopa (20g)', weightGrams: 20 },
  ], 12),
  extra('ext-choc-70', 'Chocolate amargo 70% cacau', 'Doces e Açúcares', 575, 7.8, 42.0, 42.5, 10.5, [
    { name: '1 quadrado (10g)', weightGrams: 10 },
    { name: '2 quadrados (20g)', weightGrams: 20 },
  ], 20),
  extra('ext-cacau-100', 'Cacau em pó 100% sem açúcar', 'Doces e Açúcares', 228, 19.6, 57.9, 13.7, 33.2, [
    { name: 'Colher de sopa (10g)', weightGrams: 10 },
  ], 21),
  extra('ext-suco-beterraba', 'Suco de beterraba natural', 'Bebidas', 42, 1.5, 9.2, 0.1, 1.2, [
    { name: 'Copo (200ml)', weightGrams: 200 },
  ], 48),
  extra('ext-peito-peru', 'Peito de peru defumado fatiado', 'Carnes e Derivados', 98, 18.5, 1.8, 1.8, 0.0, [
    { name: '1 fatia (15g)', weightGrams: 15 },
    { name: '2 fatias (30g)', weightGrams: 30 },
  ], 790),
  extra('ext-frango-desfiado', 'Frango desfiado cozido temperado (peito)', 'Carnes e Derivados', 165, 31.0, 0.2, 3.6, 0.0, [
    { name: 'Colher de sopa (25g)', weightGrams: 25 },
    { name: 'Porção média (100g)', weightGrams: 100 },
  ], 140),
  extra('ext-ovo-mexido', 'Ovo de galinha mexido', 'Ovos e Derivados', 154, 11.2, 1.1, 11.6, 0.0, [
    { name: '1 ovo (50g)', weightGrams: 50 },
    { name: '2 ovos (100g)', weightGrams: 100 },
  ], 165),
];

// =========================================================================
// BLOCO 2: 60 COMBINAÇÕES E PRATOS PRONTOS (de COMBINACOES_DE_ALIMENTOS.md)
// =========================================================================
export const COMBO_MEAL_FOODS: FoodItem[] = [
  // 1. Café da Manhã & Lanches Tradicionais (19)
  combo('combo-1', 'Pão francês com 2 ovos mexidos', 153, 322, 16.8, 30.2, 14.6, 1.2),
  combo('combo-2', 'Pão francês com manteiga (na chapa)', 60, 222, 4.0, 29.3, 9.8, 1.2),
  combo('combo-3', 'Pão francês com requeijão light', 75, 194, 6.7, 30.0, 5.1, 1.2),
  combo('combo-4', 'Pão francês com queijo minas frescal', 85, 242, 10.1, 30.4, 8.7, 1.2),
  combo('combo-5', 'Pão de forma integral com 2 ovos mexidos', 150, 275, 18.8, 22.5, 12.1, 3.5),
  combo('combo-6', 'Pão de forma integral com queijo minas e tomate', 115, 217, 12.2, 23.6, 8.6, 3.8),
  combo('combo-7', 'Pão de forma integral com requeijão light e peito de peru', 105, 200, 14.9, 22.8, 5.3, 3.5),
  combo('combo-8', 'Pão de forma integral com pasta de amendoim e banana', 105, 249, 10.2, 33.2, 9.0, 5.8),
  combo('combo-9', 'Sanduíche natural de frango desfiado com requeijão (pão integral)', 165, 278, 28.2, 24.1, 7.4, 4.3),
  combo('combo-10', 'Misto quente no pão de forma integral (muçarela e peito de peru)', 100, 215, 16.6, 22.3, 6.4, 3.5),
  combo('combo-11', 'Tapioca com 2 ovos mexidos', 160, 299, 13.0, 33.6, 12.0, 0.1),
  combo('combo-12', 'Tapioca com frango desfiado e queijo', 145, 316, 24.4, 33.3, 9.2, 0.1),
  combo('combo-13', 'Tapioca com queijo coalho / minas frescal', 95, 246, 7.5, 33.4, 9.0, 0.1),
  combo('combo-14', 'Tapioca com queijo e requeijão light', 100, 244, 7.2, 33.9, 8.7, 0.1),
  combo('combo-15', 'Tapioca com pasta de amendoim e banana', 115, 274, 4.5, 44.5, 7.7, 2.4),
  combo('combo-16', 'Crepioca simples (1 ovo + tapioca)', 80, 145, 6.5, 16.8, 5.4, 0.0),
  combo('combo-17', 'Crepioca recheada com frango desfiado e queijo', 150, 289, 26.8, 17.2, 12.3, 0.0),
  combo('combo-18', 'Cuscuz de milho com 2 ovos mexidos', 220, 288, 15.6, 30.9, 10.8, 2.5),
  combo('combo-19', 'Omelete completa (2 ovos, queijo, tomate e orégano)', 155, 229, 18.4, 2.8, 15.8, 0.4),

  // 2. Bowls, Vitaminas, Mingaus & Lanches Fit / Ganho de Peso (14)
  combo('combo-20', 'Mingau de aveia proteico (aveia + leite + whey + canela)', 275, 367, 36.9, 39.9, 6.3, 4.1),
  combo('combo-21', 'Overnight oats (aveia + iogurte + chia + morango)', 280, 258, 14.5, 34.2, 6.4, 7.8),
  combo('combo-22', 'Iogurte natural com granola e mel', 205, 251, 10.3, 42.6, 4.4, 2.3),
  combo('combo-23', 'Iogurte natural com aveia, chia e banana', 260, 265, 12.1, 40.6, 6.1, 7.0),
  combo('combo-24', 'Iogurte natural com whey protein e frutas vermelhas', 290, 228, 32.2, 16.8, 2.7, 2.0),
  combo('combo-25', 'Panqueca de banana com aveia e ovo', 200, 340, 18.0, 39.2, 12.8, 4.5),
  combo('combo-26', 'Vitamina hipercalórica de banana (leite + aveia + pasta amendoim + whey)', 430, 636, 39.8, 66.4, 23.5, 6.6),
  combo('combo-27', 'Vitamina de abacate com leite integral, mel e aveia', 360, 344, 10.4, 39.2, 16.7, 6.4),
  combo('combo-28', 'Açaí na tigela com banana, granola e mel', 265, 350, 5.4, 54.6, 12.2, 8.4),
  combo('combo-29', 'Salada de frutas com chia e iogurte natural', 310, 222, 7.7, 38.9, 4.2, 7.5),
  combo('combo-30', 'Wrap / Rap10 integral com frango desfiado e creme de ricota', 148, 254, 26.4, 18.2, 8.0, 2.4),
  combo('combo-31', 'Wrap / Rap10 integral com atum, milho e requeijão light', 143, 224, 20.2, 22.5, 5.6, 2.7),
  combo('combo-32', 'Biscoito de arroz com pasta de amendoim e banana', 79, 242, 7.8, 28.2, 10.7, 3.1),
  combo('combo-33', 'Pão de queijo (2 un.) com café com leite integral', 280, 308, 7.6, 32.0, 16.6, 0.8),

  // 3. Almoço & Jantar — Pratos Prontos Brasileiros (17)
  combo('combo-34', 'Strogonoff de frango leve (com creme de leite light e champignon)', 200, 261, 38.5, 4.2, 9.5, 0.8),
  combo('combo-35', 'Strogonoff de carne (patinho / filé mignon e champignon)', 200, 325, 42.6, 4.4, 14.6, 0.8),
  combo('combo-36', 'Frango xadrez com legumes e amendoim', 220, 286, 41.2, 8.4, 9.6, 2.1),
  combo('combo-37', 'Escondidinho de patinho moído com purê de batata doce', 260, 375, 38.4, 29.2, 11.4, 3.4),
  combo('combo-38', 'Escondidinho de frango desfiado com purê de mandioquinha', 270, 350, 35.2, 35.4, 7.1, 2.5),
  combo('combo-39', 'Carne moída (patinho) refogada com legumes', 204, 284, 38.7, 6.4, 11.4, 2.4),
  combo('combo-40', 'Carne de panela (músculo/acém) com batata e cenoura', 230, 292, 34.2, 16.6, 9.4, 2.3),
  combo('combo-41', 'Macarrão à bolonhesa (patinho moído e molho de tomate)', 300, 428, 39.1, 48.4, 8.2, 3.6),
  combo('combo-42', 'Macarrão integral com frango desfiado, brócolis e requeijão light', 325, 428, 41.2, 41.6, 10.8, 7.4),
  combo('combo-43', 'Arroz branco com feijão carioca (proporção 2:1)', 185, 203, 6.1, 42.5, 0.6, 7.4),
  combo('combo-44', 'Baião de dois (arroz, feijão fradinho, carne seca e queijo coalho)', 235, 389, 26.8, 40.2, 12.8, 4.6),
  combo('combo-45', 'Risoto de frango com legumes e parmesão', 290, 398, 34.4, 43.2, 9.2, 2.2),
  combo('combo-46', 'Panqueca salgada de frango ou carne com molho de tomate', 175, 272, 29.6, 19.4, 8.2, 1.6),
  combo('combo-47', 'Torta salgada fit de frango com aveia e iogurte', 170, 308, 28.4, 21.6, 11.4, 2.8),
  combo('combo-48', 'Salada completa com frango grelhado e azeite', 287, 287, 39.2, 6.8, 11.2, 2.8),
  combo('combo-49', 'Salada completa com atum, ovo cozido e azeite', 255, 234, 27.8, 4.2, 11.4, 1.8),
  combo('combo-50', 'Sopa / caldo de legumes com frango desfiado', 264, 241, 27.5, 17.4, 6.5, 3.1),

  // 4. Combinações para Dietas Restritas (10)
  combo('combo-51', 'Omelete low carb (3 ovos, espinafre, tomate e queijo)', 245, 328, 26.8, 4.2, 22.6, 1.6),
  combo('combo-52', 'Abobrinha recheada low carb com patinho moído e queijo', 245, 321, 40.2, 4.8, 15.6, 1.8),
  combo('combo-53', 'Salada caprese low carb com frango grelhado e azeite', 233, 356, 43.2, 3.8, 18.4, 1.2),
  combo('combo-54', 'Tapioca com frango desfiado, tomate e azeite (sem glúten / sem lactose)', 164, 308, 22.8, 34.2, 8.4, 0.6),
  combo('combo-55', 'Cuscuz de milho com carne seca desfiada (sem glúten / sem lactose)', 210, 284, 21.6, 30.2, 8.2, 2.8),
  combo('combo-56', 'Vitamina vegetal de banana com pasta de amendoim (sem lactose / sem glúten)', 360, 296, 8.6, 41.2, 12.1, 5.4),
  combo('combo-57', 'Prato vegano completo (arroz integral, feijão, tofu e brócolis)', 365, 396, 19.2, 46.8, 15.2, 12.4),
  combo('combo-58', 'Macarrão à bolonhesa de PTS (soja / vegano)', 305, 378, 20.8, 56.2, 7.4, 6.8),
  combo('combo-59', 'Wrap integral vegano com homus, grão-de-bico e folhas', 158, 268, 9.8, 36.4, 9.4, 6.2),
  combo('combo-60', 'Bowl vegano de quinoa com lentilha, abacate e legumes assados', 310, 328, 12.6, 42.8, 12.2, 12.8),
];

export const CURATED_EXTRA_AND_COMBO_FOODS: FoodItem[] = [
  ...COMBO_MEAL_FOODS,
  ...MODERN_EXTRA_FOODS,
];
