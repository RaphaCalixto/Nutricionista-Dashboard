import { Capacitor } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';
import { Keyboard, KeyboardResize } from '@capacitor/keyboard';

export const PRODUCTION_API_ORIGIN =
  (import.meta as any).env?.VITE_API_BASE_URL || 'https://pacientenutri.com.br';

/**
 * Returns true when running inside the native Android/iOS Capacitor shell.
 */
export function isNativeApp(): boolean {
  try {
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
}

/**
 * Returns 'android' | 'ios' | 'web'.
 */
export function getNativePlatform(): 'android' | 'ios' | 'web' {
  try {
    const platform = Capacitor.getPlatform();
    if (platform === 'android' || platform === 'ios') return platform;
    return 'web';
  } catch {
    return 'web';
  }
}

/**
 * Resolves relative `/api/...` endpoints to the production HTTPS origin
 * when running inside a native mobile container (https://localhost).
 */
export function resolveApiUrl(path: string): string {
  if (!path.startsWith('/')) return path;
  if (isNativeApp()) {
    const base = PRODUCTION_API_ORIGIN.replace(/\/+$/, '');
    return `${base}${path}`;
  }
  return path;
}

/**
 * Initializes native Android/iOS shell chrome (StatusBar, Keyboard, SplashScreen).
 */
export async function initNativeShell(): Promise<void> {
  if (!isNativeApp()) return;

  const platform = getNativePlatform();

  if (typeof document !== 'undefined') {
    document.documentElement.classList.add('native-app', `native-${platform}`);
  }

  try {
    if (platform === 'ios') {
      // Edge-to-edge under notch/Dynamic Island; .safe-top pads the white sticky Navbar
      await StatusBar.setOverlaysWebView({ overlay: true });
      await StatusBar.setStyle({ style: Style.Light });
    } else if (platform === 'android') {
      await StatusBar.setOverlaysWebView({ overlay: false });
      await StatusBar.setStyle({ style: Style.Dark });
      await StatusBar.setBackgroundColor({ color: '#059669' });
    }
  } catch (err) {
    console.warn('[Native] StatusBar config warning:', err);
  }

  try {
    await Keyboard.setResizeMode({ mode: KeyboardResize.Body });
  } catch {
    // Some Android OEM WebViews manage resize via manifest/viewport automatically
  }

  try {
    await SplashScreen.hide();
  } catch {
    // SplashScreen may already be hidden
  }
}

/**
 * Registers the Android hardware/gesture back button listener.
 * If `onBack()` returns true, navigation was handled in-app.
 * Otherwise falls back to history or minimizes the app cleanly.
 */
export function registerAndroidBackHandler(onBack: () => boolean): () => void {
  if (!isNativeApp() || getNativePlatform() !== 'android') {
    return () => {};
  }

  let removed = false;
  let listenerHandle: { remove: () => Promise<void> } | null = null;

  CapApp.addListener('backButton', ({ canGoBack }) => {
    const handled = onBack();
    if (handled) return;

    if (canGoBack && window.history.length > 1) {
      window.history.back();
      return;
    }

    CapApp.minimizeApp().catch(() => {});
  })
    .then((handle) => {
      if (removed) {
        handle.remove().catch(() => {});
      } else {
        listenerHandle = handle;
      }
    })
    .catch(() => {});

  return () => {
    removed = true;
    listenerHandle?.remove().catch(() => {});
  };
}
