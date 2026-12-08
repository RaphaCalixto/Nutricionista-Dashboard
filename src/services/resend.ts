/**
 * Clinical Notification Email Service for NutriPlan Pro
 * All email sending is performed exclusively server-side via authenticated PHP proxy.
 * No private Resend API keys are stored or used in client bundles or localStorage.
 */

import { escapeHtml } from '../utils/security';
import { getAuthAccessToken } from './auth';
import { resolveApiUrl } from './native';

export const SENDER_DOMAIN = 'pacientenutri.com.br';
export const SUPPORT_EMAIL = 'nutrihealthplan@gmail.com';
export const DEFAULT_FROM_EMAIL = 'NutriPlan Pro <suporte@pacientenutri.com.br>';

// Purge any legacy Resend API key previously saved in localStorage
try {
  if (typeof localStorage !== 'undefined') {
    localStorage.removeItem('nutriplan_resend_api_key_v1');
  }
} catch {}

export interface SendEmailResult {
  success: boolean;
  simulated?: boolean;
  messageId?: string;
  error?: string;
}

/**
 * Sends a structured clinical notification email through the authenticated server endpoint.
 */
export async function sendClinicalNotificationEmail(
  toEmail: string,
  recipientName: string,
  title: string,
  message: string
): Promise<SendEmailResult> {
  const cleanToEmail = toEmail.trim().toLowerCase();
  if (!cleanToEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanToEmail)) {
    return { success: false, error: 'E-mail de destinatário inválido.' };
  }

  const token = await getAuthAccessToken();
  if (!token) {
    return { success: false, error: 'Sessão expirada. Faça login novamente para enviar e-mails.' };
  }

  try {
    const response = await fetch(resolveApiUrl('/api/send-email.php'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        template: 'clinical_notification',
        to: cleanToEmail,
        recipientName: escapeHtml(recipientName.trim()),
        title: title.trim(),
        message: message.trim(),
      }),
    });

    const data = await response.json().catch(() => ({}));
    if (response.ok && data.success) {
      return {
        success: true,
        messageId: data.id || undefined,
      };
    }

    return {
      success: false,
      error: data.error || 'Não foi possível enviar o e-mail no momento.',
    };
  } catch {
    return {
      success: false,
      error: 'Erro de conexão com o servidor de e-mail.',
    };
  }
}
