// Form-tracking data layer for the free Growth Portal signup.
//
// Uses the connected form-tracking integration. Browser-only — the fetch
// runs inside the form submit handler after hydration.

export const TRACKING_ID = "tk_c9eb03839611442b9162ed534f9d5684";
export const LOCATION_ID = "uDrkCUWr9CIY1iBpi0Qc";
export const PROJECT_ID = "1794181158723949434";

const TRACKING_ENDPOINT = "https://backend.leadconnectorhq.com/external-tracking/events";

type StandardTrackingFieldKey = string;
type RegisteredCustomFieldId = string;
type TrackingCustomField = { value?: unknown; label: string };
type TrackingFileField = { file?: File; label: string };
type TrackingImageDataField = { dataUrl?: string; label: string };

const postTrackingEvent = (
  trackingPayload: Record<string, unknown> & {
    formData: Record<StandardTrackingFieldKey, unknown>;
    formLabels: Record<StandardTrackingFieldKey, string>;
  },
  options: {
    customFields?: Record<RegisteredCustomFieldId, TrackingCustomField>;
    fileFields?: Record<RegisteredCustomFieldId, TrackingFileField>;
    imageDataFields?: Record<RegisteredCustomFieldId, TrackingImageDataField>;
  } = {},
) => {
  const { customFields = {}, fileFields = {}, imageDataFields = {} } = options;
  const eventPayload = {
    ...trackingPayload,
    formData: { ...trackingPayload.formData },
    formLabels: { ...trackingPayload.formLabels },
  };
  const body = new FormData();

  for (const [key, field] of Object.entries(customFields)) {
    if (field.value === undefined) continue;
    eventPayload.formData[key] = field.value;
    eventPayload.formLabels[key] = field.label;
  }

  for (const [key, field] of Object.entries(imageDataFields)) {
    const dataUrl = field.dataUrl;
    if (!dataUrl) continue;
    if (!dataUrl.startsWith("data:image/")) {
      throw new Error("Image data field must be a data:image/* base64 string");
    }
    eventPayload.formData[key] = dataUrl;
    eventPayload.formLabels[key] = field.label;
  }

  for (const [key, field] of Object.entries(fileFields)) {
    const file = field.file;
    if (!file) continue;
    if (file.size > 50 * 1024 * 1024) {
      throw new Error("File must be 50 MB or smaller");
    }
    eventPayload.formData[key] = {
      filename: file.name,
      size: file.size,
      type: file.type || "application/octet-stream",
    };
    eventPayload.formLabels[key] = field.label;
    body.append(key, file, file.name);
  }

  for (const key of Object.keys(eventPayload.formData)) {
    eventPayload.formLabels[key] ||= key;
  }

  body.append("event", JSON.stringify(eventPayload));

  fetch(TRACKING_ENDPOINT, {
    method: "POST",
    headers: { version: "2021-07-28" },
    body,
  }).catch(() => {}); // Fire-and-forget — don't block form UX
};

const getTrackingSessionId = () => {
  try {
    const sid = document.cookie.match(/(?:^|;\s*)__vibe_sid=([0-9a-f-]{36})(?:;|$)/)?.[1];
    if (sid) return sid;
  } catch {}
  return crypto.randomUUID();
};

export interface PortalSignupInput {
  firstName: string;
  lastName?: string;
  email: string;
  /** human-readable relationship domain, e.g. "Self" */
  domainLabel: string;
  /** 0-100 */
  painLevel: number;
}

export function submitPortalSignup(input: PortalSignupInput): void {
  const trackingPayload = {
    type: "external_form_submission",
    timestamp: Date.now(),
    formId: "growth-portal-signup",
    formData: {
      first_name: input.firstName,
      last_name: input.lastName ?? "",
      email: input.email,
    },
    formLabels: {
      first_name: "First name",
      last_name: "Last name",
      email: "Email",
    },
    url: window.location.href,
    title: document.title,
    path: window.location.pathname,
    userAgent: navigator.userAgent,
    trackingId: TRACKING_ID,
    locationId: LOCATION_ID,
    projectId: PROJECT_ID,
    sessionId: getTrackingSessionId(),
    properties: {
      deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent) ? "mobile" : "desktop",
      source: "ai_studio",
      projectId: PROJECT_ID,
      formName: "Growth Portal Signup",
    },
  };

  postTrackingEvent(trackingPayload, {
    customFields: {
      "86AA6kQflYVz9WqE95Gh": {
        value: input.domainLabel,
        label: "Relationship Domain",
      },
      Fq9UGbeTuz5kQ8WckQ7d: {
        value: String(input.painLevel),
        label: "Pain Level",
      },
    },
  });
}
