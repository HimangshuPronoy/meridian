export interface LeadPayload {
  firstName: string;
  lastName: string;
  phone: string;
  state: string;
  zip: string;
  householdSize: string;
  incomeRange: string;
  coverageInterests: string[];
  tcpaOptIn: boolean;
  consentText: string;
  consentTimestampIso: string;
  effectiveDateVersion: string;
  attribution: {
    referringUrl: string;
    pageUrl: string;
    utmSource: string | null;
    utmMedium: string | null;
    utmCampaign: string | null;
    utmTerm: string | null;
    utmContent: string | null;
    userAgent: string;
  };
}

export interface LeadSubmissionResult {
  ok: boolean;
  referenceId: string;
  deliveredToWebhook: boolean;
  consentTimestampIso: string;
  errorMessage?: string;
}

export const CONSENT_COPY =
  'I agree to get calls and texts from Meridian Coverage Group LLC about health, life, dental, or vision options. Msg & data rates may apply. Reply STOP to opt out.';

export function collectAttribution() {
  const params = new URLSearchParams(window.location.search);
  return {
    referringUrl: document.referrer || 'direct',
    pageUrl: window.location.href,
    utmSource: params.get('utm_source'),
    utmMedium: params.get('utm_medium'),
    utmCampaign: params.get('utm_campaign'),
    utmTerm: params.get('utm_term'),
    utmContent: params.get('utm_content'),
    userAgent: navigator.userAgent,
  };
}

/**
 * Posts lead + TCPA consent record directly to the configured CRM endpoint
 * (set VITE_CRM_WEBHOOK_URL in .env to route straight into GoHighLevel, HubSpot,
 * Salesforce, Zapier, Make, or your private backend API).
 *
 * No leads are ever stored in public browser state or displayed publicly.
 */
export async function submitLeadToCrm(payload: LeadPayload): Promise<LeadSubmissionResult> {
  const webhookUrl = import.meta.env.VITE_CRM_WEBHOOK_URL as string | undefined;
  const referenceId = `MCG-${Date.now().toString(36).toUpperCase().slice(-6)}`;

  if (webhookUrl && webhookUrl.trim().length > 0) {
    try {
      const targetUrl = webhookUrl.trim();
      const isGoogleAppsScript = targetUrl.includes('script.google.com');
      const response = await fetch(targetUrl, {
        method: 'POST',
        // Google Apps Script Web Apps do not answer CORS preflight OPTIONS requests,
        // so text/plain lets browsers POST a JSON body straight to a Google Sheet.
        headers: {
          'Content-Type': isGoogleAppsScript
            ? 'text/plain;charset=utf-8'
            : 'application/json',
        },
        body: JSON.stringify({
          referenceId,
          ...payload,
        }),
      });
      if (!response.ok) {
        return {
          ok: false,
          referenceId,
          deliveredToWebhook: false,
          consentTimestampIso: payload.consentTimestampIso,
          errorMessage: 'We could not reach our intake server right now. Please try again shortly.',
        };
      }
      return {
        ok: true,
        referenceId,
        deliveredToWebhook: true,
        consentTimestampIso: payload.consentTimestampIso,
      };
    } catch {
      return {
        ok: false,
        referenceId,
        deliveredToWebhook: false,
        consentTimestampIso: payload.consentTimestampIso,
        errorMessage: 'Network issue while sending your request. Please check your connection and retry.',
      };
    }
  }

  // Demo mode when no CRM webhook URL is configured yet:
  // wait briefly to simulate network delivery without persisting PII in client storage.
  await new Promise((resolve) => setTimeout(resolve, 650));

  return {
    ok: true,
    referenceId,
    deliveredToWebhook: false,
    consentTimestampIso: payload.consentTimestampIso,
  };
}
