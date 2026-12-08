import { supabase } from './supabase';
import type { User } from '../types';

const LEGACY_USERS_STORAGE_KEY = 'nutriplan_auth_users_v1';
const LEGACY_PASSWORD_RESETS_KEY = 'nutriplan_password_resets_v1';
const SESSION_STORAGE_KEY = 'nutriplan_auth_session_v1';

// In-memory authenticated user reference (never stores passwords)
let activeUserMemory: User | null = null;

// Immediately purge any legacy insecure plaintext password/reset entries from localStorage
function purgeLegacyInsecureAuthStorage(): void {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(LEGACY_USERS_STORAGE_KEY);
      localStorage.removeItem(LEGACY_PASSWORD_RESETS_KEY);
    }
  } catch {}
}

purgeLegacyInsecureAuthStorage();

export const DEMO_USER: User = {
  id: 'user-raphael-admin',
  name: 'Raphael',
  email: 'raphacalixto10@gmail.com',
  createdAt: '2026-01-01T00:00:00.000Z',
};

export function getCurrentUser(): User | null {
  if (activeUserMemory) {
    return activeUserMemory;
  }
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<User>;
      if (parsed && typeof parsed.id === 'string' && typeof parsed.email === 'string') {
        // Strip any accidental password property from legacy sessions
        const safeUser: User = {
          id: parsed.id,
          name: parsed.name || parsed.email.split('@')[0],
          email: parsed.email,
          createdAt: parsed.createdAt || new Date().toISOString(),
        };
        activeUserMemory = safeUser;
        return safeUser;
      }
    }
  } catch {}
  return null;
}

export function setCurrentSession(user: User): void {
  const safeUser: User = {
    id: user.id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt || new Date().toISOString(),
  };
  activeUserMemory = safeUser;
  try {
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(safeUser));
  } catch {}
}

export function clearCurrentSession(): void {
  activeUserMemory = null;
  try {
    localStorage.removeItem(SESSION_STORAGE_KEY);
    purgeLegacyInsecureAuthStorage();
  } catch {}
}

/**
 * Returns the active Supabase JWT access token for authenticated server requests.
 */
export async function getAuthAccessToken(): Promise<string | null> {
  try {
    const { data } = await supabase.auth.getSession();
    return data.session?.access_token || null;
  } catch {
    return null;
  }
}

export async function loginUser(
  email: string,
  password: string
): Promise<{ success: boolean; user?: User; error?: string }> {
  const cleanEmail = email.trim().toLowerCase();
  const cleanPassword = password.trim();

  if (!cleanEmail || !cleanPassword) {
    return { success: false, error: 'Por favor, preencha o e-mail e a senha.' };
  }

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: cleanEmail,
      password: cleanPassword,
    });

    if (error || !data.user) {
      return {
        success: false,
        error: 'E-mail ou senha incorretos. Verifique os dados digitados.',
      };
    }

    const supaUser: User = {
      id: data.user.id,
      name:
        data.user.user_metadata?.full_name ||
        data.user.user_metadata?.name ||
        cleanEmail.split('@')[0],
      email: data.user.email || cleanEmail,
      createdAt: data.user.created_at || new Date().toISOString(),
    };

    setCurrentSession(supaUser);
    return { success: true, user: supaUser };
  } catch {
    return {
      success: false,
      error: 'Não foi possível conectar ao servidor de autenticação. Verifique sua conexão.',
    };
  }
}

export async function registerUser(
  name: string,
  email: string,
  password: string
): Promise<{ success: boolean; user?: User; error?: string }> {
  const cleanName = name.trim();
  const cleanEmail = email.trim().toLowerCase();
  const cleanPassword = password.trim();

  if (!cleanName || cleanName.length < 2) {
    return { success: false, error: 'Informe seu nome ou nome profissional (ex: Dra. Joana Silva).' };
  }
  if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return { success: false, error: 'Informe um e-mail válido.' };
  }
  if (!cleanPassword || cleanPassword.length < 8) {
    return { success: false, error: 'A senha deve conter no mínimo 8 caracteres.' };
  }

  try {
    const { data, error } = await supabase.auth.signUp({
      email: cleanEmail,
      password: cleanPassword,
      options: {
        data: { name: cleanName, full_name: cleanName },
      },
    });

    if (error) {
      const msg = error.message?.toLowerCase() || '';
      if (msg.includes('already registered') || msg.includes('already exists')) {
        return { success: false, error: 'Este e-mail já está cadastrado no sistema. Faça login.' };
      }
      return { success: false, error: 'Não foi possível concluir o cadastro. Verifique os dados informados.' };
    }

    if (!data.user) {
      return { success: false, error: 'Cadastro criado. Verifique seu e-mail para confirmar a conta.' };
    }

    const safeUser: User = {
      id: data.user.id,
      name: cleanName,
      email: data.user.email || cleanEmail,
      createdAt: data.user.created_at || new Date().toISOString(),
    };

    if (data.session) {
      setCurrentSession(safeUser);
    }

    return { success: true, user: safeUser };
  } catch {
    return { success: false, error: 'Erro de conexão ao criar conta. Tente novamente.' };
  }
}

export function logoutUser(): void {
  clearCurrentSession();
  try {
    void supabase.auth.signOut();
  } catch {}
}

/**
 * Initiates server-side password recovery via Supabase Auth (never generates tokens in localStorage).
 */
export async function requestPasswordReset(
  email: string
): Promise<{ success: boolean; userName?: string; error?: string }> {
  const cleanEmail = email.trim().toLowerCase();

  if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return { success: false, error: 'Por favor, informe um endereço de e-mail válido.' };
  }

  try {
    const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail);
    if (error) {
      return {
        success: false,
        error: 'Não foi possível solicitar a recuperação agora. Aguarde alguns instantes e tente novamente.',
      };
    }

    // Generic success response prevents account enumeration
    return {
      success: true,
      userName: cleanEmail.split('@')[0],
    };
  } catch {
    return {
      success: false,
      error: 'Erro de conexão ao solicitar recuperação de senha.',
    };
  }
}

/**
 * Validates the server-issued recovery OTP code via Supabase Auth and updates the user's password.
 */
export async function verifyAndResetPassword(
  email: string,
  code: string,
  newPassword: string
): Promise<{ success: boolean; error?: string }> {
  const cleanEmail = email.trim().toLowerCase();
  const cleanCode = code.trim();
  const cleanPassword = newPassword.trim();

  if (!cleanCode || !/^\d{6}$/.test(cleanCode)) {
    return { success: false, error: 'O código de recuperação deve conter 6 dígitos numéricos.' };
  }

  if (!cleanPassword || cleanPassword.length < 8) {
    return { success: false, error: 'A nova senha deve conter no mínimo 8 caracteres.' };
  }

  try {
    const { data, error: verifyError } = await supabase.auth.verifyOtp({
      email: cleanEmail,
      token: cleanCode,
      type: 'recovery',
    });

    if (verifyError || !data.user) {
      return {
        success: false,
        error: 'Código de recuperação inválido ou expirado. Solicite um novo código.',
      };
    }

    const { error: updateError } = await supabase.auth.updateUser({
      password: cleanPassword,
    });

    if (updateError) {
      return {
        success: false,
        error: 'Não foi possível atualizar a senha. Tente uma senha mais forte.',
      };
    }

    const safeUser: User = {
      id: data.user.id,
      name: data.user.user_metadata?.name || cleanEmail.split('@')[0],
      email: data.user.email || cleanEmail,
      createdAt: data.user.created_at || new Date().toISOString(),
    };
    setCurrentSession(safeUser);

    return { success: true };
  } catch {
    return {
      success: false,
      error: 'Erro de conexão ao validar código de recuperação.',
    };
  }
}
