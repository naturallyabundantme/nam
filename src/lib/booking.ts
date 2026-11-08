// Calendar booking data layer for the clarity-session offer.
//
// Uses the connected calendar integration. Browser-only — the fetch calls
// below run inside event handlers after hydration.

export const CALENDAR_ID = "lFH3h5VEl42qJLXUdCRP";
export const LOCATION_ID = "uDrkCUWr9CIY1iBpi0Qc";

const BOOKING_API_URL = "https://backend.leadconnectorhq.com";
const VIBE_API_URL = "https://backend.leadconnectorhq.com/vibe-ai";

export type RegisteredCustomFieldId = string;
export type CustomFieldValue = { id: RegisteredCustomFieldId; field_value: string };

export interface BookingPayload {
  locationId: string;
  calendarId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  selectedSlot: string;
  selectedTimezone?: string;
  sessionId?: string;
  notes?: string;
  customFields?: CustomFieldValue[];
}

const getBrowserTimezone = () => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    return "UTC";
  }
};

const clampAvailabilityRange = (startMs: number, endMs: number) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const startDate = Math.max(startMs, today.getTime());
  const maxEndDate = startDate + 31 * 24 * 60 * 60 * 1000;
  const endDate = Math.min(Math.max(endMs, startDate), maxEndDate);

  return { startDate, endDate };
};

export interface FreeSlotsResult {
  [dateKey: string]: { slots: string[] };
}

/**
 * Fetch available calendar slots for a range starting today.
 * `daysAhead` is clamped to the 31-day maximum.
 */
export async function fetchFreeSlots(daysAhead = 14): Promise<FreeSlotsResult> {
  const now = Date.now();
  const end = now + daysAhead * 24 * 60 * 60 * 1000;
  const { startDate, endDate } = clampAvailabilityRange(now, end);

  const params = new URLSearchParams({
    startDate: String(startDate),
    endDate: String(endDate),
    timezone: getBrowserTimezone(),
  });

  const response = await fetch(`${BOOKING_API_URL}/calendars/${CALENDAR_ID}/free-slots?${params}`);
  if (!response.ok) {
    throw new Error("Failed to fetch calendar availability");
  }
  return response.json() as Promise<FreeSlotsResult>;
}

export async function submitBooking(payload: BookingPayload): Promise<unknown> {
  const response = await fetch(`${VIBE_API_URL}/booking/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...payload,
      selectedTimezone: payload.selectedTimezone ?? getBrowserTimezone(),
      sessionId: payload.sessionId ?? crypto.randomUUID(),
      customFields: payload.customFields ?? [],
    }),
  });

  if (!response.ok) {
    throw new Error("Booking submission failed");
  }
  return response.json();
}
