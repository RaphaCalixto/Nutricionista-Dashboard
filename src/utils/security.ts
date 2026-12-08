/**
 * Security utilities for NutriPlan Pro
 * Provides URL sanitization, HTML escaping, raster image validation, and query identifier validation.
 */

const ALLOWED_RASTER_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/heic',
  'image/heif',
]);

/**
 * Escapes HTML special characters to prevent HTML/XSS injection in generated strings/templates.
 */
export function escapeHtml(input?: string | null): string {
  if (!input || typeof input !== 'string') return '';
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Sanitizes external URLs to prevent XSS (such as javascript:, data:, vbscript: protocols).
 * Ensures only safe http:// or https:// URLs are allowed.
 */
export function sanitizeExternalUrl(url?: string | null): string {
  if (!url || typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (!trimmed) return '';

  const lower = trimmed.toLowerCase();

  // Block malicious and executable URL schemes
  if (
    lower.startsWith('javascript:') ||
    lower.startsWith('data:') ||
    lower.startsWith('vbscript:') ||
    lower.startsWith('file:') ||
    lower.startsWith('blob:')
  ) {
    return '';
  }

  // Safe protocols allowed
  if (lower.startsWith('http://') || lower.startsWith('https://')) {
    return trimmed;
  }

  // If user entered a plain domain / path (e.g. meet.google.com/abc-defg-hij)
  if (/^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\/.*)?$/.test(trimmed)) {
    return `https://${trimmed}`;
  }

  return '';
}

/**
 * Sanitizes image URLs allowing only http(s) URLs or safe raster data URIs (blocks SVG/XSS data URIs).
 */
export function sanitizeImageUrl(url?: string | null): string {
  if (!url || typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (!trimmed) return '';

  if (/^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=\s]+$/i.test(trimmed)) {
    return trimmed;
  }

  return sanitizeExternalUrl(trimmed);
}

/**
 * Checks whether an uploaded File is a safe raster image (explicitly blocks SVG).
 */
export function isSafeRasterImageFile(file: File): boolean {
  if (!file || typeof file.type !== 'string') return false;
  const normalizedType = file.type.toLowerCase().trim();
  if (normalizedType === 'image/svg+xml' || file.name.toLowerCase().endsWith('.svg')) {
    return false;
  }
  return ALLOWED_RASTER_MIME_TYPES.has(normalizedType);
}

/**
 * Sanitizes IDs/keys used in database queries to prevent PostgREST query filter injection.
 * Only allows safe characters: alphanumeric, hyphens and underscores.
 */
export function sanitizeDbIdentifier(id?: string | null): string {
  if (!id || typeof id !== 'string') return '';
  return id.replace(/[^a-zA-Z0-9_-]/g, '');
}
