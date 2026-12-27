import { FoodItem } from '../types';
import { TACO_FOODS } from '../data/tacoFoods';
import { supabase } from './supabase';
import { getActiveUserId, ensureUUID, isUUID } from './db';
import { sanitizeDbIdentifier } from '../utils/security';

// Helper to get user-isolated storage key for custom foods
function getCustomFoodsKey(userId?: string): string {
  const uid = userId || getActiveUserId();
  return `nutriplan_${uid}_custom_foods`;
}

// Normalize string for accent-insensitive search
export function normalizeSearch(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function getCustomFoods(): FoodItem[] {
  const userId = getActiveUserId();
  const storageKey = getCustomFoodsKey(userId);
  try {
    const raw = localStorage.getItem(storageKey);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Failed to load custom foods from storage', e);
    return [];
  }
}

export async function fetchCustomFoods(): Promise<FoodItem[]> {
  const userId = getActiveUserId();
  const safeUserId = sanitizeDbIdentifier(userId);
  const storageKey = getCustomFoodsKey(userId);

  if (!safeUserId) {
    return [];
  }

  try {
    const { data, error } = await supabase
      .from('custom_foods')
      .select('*')
      .eq('owner_id', safeUserId)
      .order('name');

    if (!error && data) {
      const mapped: FoodItem[] = data.map((f: any) => {
        const cleanPortions = (f.common_portions || []).filter(
          (p: any) => p && p.name !== '__OWNER__' && !p._ownerId
        );
        return {
          id: f.id,
          name: f.name,
          category: f.category || 'Personalizados',
          baseQty: f.base_qty || 100,
          baseUnit: f.base_unit || 'g',
          calories: Number(f.calories) || 0,
          protein: Number(f.protein) || 0,
          carbs: Number(f.carbs) || 0,
          fats: Number(f.fats) || 0,
          fiber: Number(f.fiber) || 0,
          sodium: f.sodium ? Number(f.sodium) : undefined,
          source: 'custom' as const,
          commonPortions: cleanPortions.length > 0 ? cleanPortions : [
            { name: 'Porção (100g)', weightGrams: 100 },
            { name: 'Gramas (g)', weightGrams: 1 },
          ],
        };
      });

      localStorage.setItem(storageKey, JSON.stringify(mapped));
      return mapped;
    }
  } catch {}

  return getCustomFoods();
}

export async function saveCustomFood(food: FoodItem): Promise<FoodItem> {
  const userId = getActiveUserId();
  const storageKey = getCustomFoodsKey(userId);
  const existing = getCustomFoods();
  const validId = ensureUUID(food.id);

  const cleanPortions = (food.commonPortions || []).filter(
    (p) => p.name !== '__OWNER__'
  );
  if (!cleanPortions.some((p) => p.weightGrams === 1)) {
    cleanPortions.push({ name: 'Gramas (g)', weightGrams: 1 });
  }

  const savedFood: FoodItem = {
    ...food,
    id: validId,
    source: 'custom',
    commonPortions: cleanPortions,
  };

  const updated = [savedFood, ...existing.filter((f) => f.id !== savedFood.id)];
  try {
    localStorage.setItem(storageKey, JSON.stringify(updated));
  } catch (e) {}

  // Sync to Supabase
  try {
    await supabase.from('custom_foods').upsert({
      id: savedFood.id,
      owner_id: sanitizeDbIdentifier(userId),
      name: savedFood.name,
      category: savedFood.category || 'Personalizados',
      base_qty: savedFood.baseQty || 100,
      base_unit: savedFood.baseUnit || 'g',
      calories: savedFood.calories,
      protein: savedFood.protein,
      carbs: savedFood.carbs,
      fats: savedFood.fats,
      fiber: savedFood.fiber || 0,
      sodium: savedFood.sodium || 0,
      common_portions: cleanPortions,
    });
  } catch {}

  return savedFood;
}

export async function deleteCustomFood(id: string): Promise<void> {
  const userId = getActiveUserId();
  const safeUserId = sanitizeDbIdentifier(userId);
  const storageKey = getCustomFoodsKey(userId);
  const existing = getCustomFoods();
  const updated = existing.filter((f) => f.id !== id);
  localStorage.setItem(storageKey, JSON.stringify(updated));

  if (!isUUID(id) || !safeUserId) return;

  try {
    await supabase.from('custom_foods').delete().eq('id', id).eq('owner_id', safeUserId);
  } catch {}
}

export interface SearchFoodsOptions {
  emptyLimit?: number;
  maxLocalResults?: number;
}

function scoreFoodMatch(item: FoodItem, normalizedQuery: string, terms: string[]): number {
  const normName = normalizeSearch(item.name);
  const normCat = normalizeSearch(item.category);
  let score = 0;

  // Exact or prefix match gets top priority
  if (normName === normalizedQuery) score += 100;
  else if (normName.startsWith(normalizedQuery)) score += 45;
  else if (normName.includes(normalizedQuery)) score += 20;

  // All search terms present inside the food name (not just category)
  if (terms.every((t) => normName.includes(t))) {
    score += 20;
    // Prefer term appearing at the beginning of a word in the name
    const words = normName.split(/[^a-z0-9]+/);
    if (terms.every((t) => words.some((w) => w.startsWith(t)))) {
      score += 12;
    }
  } else if (terms.every((t) => (normName + ' ' + normCat).includes(t))) {
    score += 5;
  }

  // Slightly favor curated core foods and combinations (cleaner names & household portions)
  if (item.id.startsWith('combo-') || item.id.startsWith('ext-') || !item.id.startsWith('taco-off-')) {
    score += 6;
  }

  // Tie-break toward shorter, cleaner names
  score -= Math.min(normName.length * 0.08, 5);
  return score;
}

export async function searchFoods(
  query: string,
  includeOnline: boolean = true,
  options?: SearchFoodsOptions
): Promise<FoodItem[]> {
  const customFoods = getCustomFoods();

  if (!query || query.trim().length === 0) {
    const allLocal = [...customFoods, ...TACO_FOODS];
    if (options?.emptyLimit && options.emptyLimit > 0) {
      return allLocal.slice(0, options.emptyLimit);
    }
    return allLocal;
  }

  const normalizedQuery = normalizeSearch(query);
  const terms = normalizedQuery.split(/\s+/).filter(Boolean);

  // 1. Search custom foods
  const customMatches = customFoods
    .filter((item) => {
      const norm = normalizeSearch(item.name + ' ' + item.category);
      return terms.every((t) => norm.includes(t));
    })
    .sort((a, b) => scoreFoodMatch(b, normalizedQuery, terms) - scoreFoodMatch(a, normalizedQuery, terms));

  // 2. Search local TACO + Curated + Combinations database with relevance ranking
  const tacoMatches = TACO_FOODS
    .filter((item) => {
      const norm = normalizeSearch(item.name + ' ' + item.category);
      return terms.every((t) => norm.includes(t));
    })
    .sort((a, b) => scoreFoodMatch(b, normalizedQuery, terms) - scoreFoodMatch(a, normalizedQuery, terms));

  let localResults = [...customMatches, ...tacoMatches];
  if (options?.maxLocalResults && options.maxLocalResults > 0) {
    localResults = localResults.slice(0, options.maxLocalResults);
  }

  // 3. Online fallback (Open Food Facts Brazilian database API) only when few local matches
  if (includeOnline && normalizedQuery.length >= 3 && localResults.length < 10) {
    try {
      // Debounced or direct fetch with 2.5s timeout
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2500);

      const url = `https://br.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(
        query
      )}&search_simple=1&action=process&json=1&page_size=8&fields=product_name,nutriments,brands,serving_size`;

      const response = await fetch(url, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (response.ok) {
        const data = await response.json();
        if (data.products && Array.isArray(data.products)) {
          const onlineFoods: FoodItem[] = data.products
            .filter((p: any) => p.product_name && p.nutriments)
            .map((p: any, idx: number) => {
              const nut = p.nutriments || {};
              const energyKcal = Math.round(
                nut['energy-kcal_100g'] || (nut['energy_100g'] ? nut['energy_100g'] / 4.184 : 0)
              );
              const protein = Math.round((nut['proteins_100g'] || 0) * 10) / 10;
              const carbs = Math.round((nut['carbohydrates_100g'] || 0) * 10) / 10;
              const fats = Math.round((nut['fat_100g'] || 0) * 10) / 10;
              const fiber = Math.round((nut['fiber_100g'] || 0) * 10) / 10;
              const sodium = Math.round((nut['sodium_100g'] || 0) * 1000);

              const brand = p.brands ? ` (${p.brands.split(',')[0]})` : '';

              return {
                id: `off-${p._id || idx}-${Date.now()}`,
                name: `${p.product_name}${brand}`,
                category: 'Industrializados / Online',
                baseQty: 100,
                baseUnit: 'g',
                calories: energyKcal,
                protein,
                carbs,
                fats,
                fiber,
                sodium: sodium > 0 ? sodium : undefined,
                source: 'openfoodfacts' as const,
                commonPortions: [
                  { name: 'Porção (100g)', weightGrams: 100 },
                  { name: 'Colher de sopa (20g)', weightGrams: 20 },
                  { name: 'Gramas (g)', weightGrams: 1 }
                ]
              };
            })
            .filter((f: FoodItem) => f.calories > 0 || f.protein > 0 || f.carbs > 0);

          return [...localResults, ...onlineFoods];
        }
      }
    } catch (e) {
      // Gracefully fall back to local results if offline or timeout
    }
  }

  return localResults;
}

// Calculate nutrients based on chosen quantity and portion
export function calculateItemNutrients(
  food: FoodItem,
  quantity: number,
  portionWeightMultiplier: number = 1
) {
  const totalGrams = quantity * portionWeightMultiplier;
  const factor = totalGrams / (food.baseQty || 100);

  return {
    grams: Math.round(totalGrams * 10) / 10,
    calories: Math.round(food.calories * factor * 10) / 10,
    protein: Math.round(food.protein * factor * 10) / 10,
    carbs: Math.round(food.carbs * factor * 10) / 10,
    fats: Math.round(food.fats * factor * 10) / 10,
    fiber: Math.round(food.fiber * factor * 10) / 10,
    sodium: food.sodium ? Math.round(food.sodium * factor) : 0
  };
}
