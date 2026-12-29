export const serviceIds = ["web", "system", "care", "connect"] as const;
export type ServiceId = (typeof serviceIds)[number];

export const timingIds = ["now", "month", "exploring"] as const;
export type TimingId = (typeof timingIds)[number];
