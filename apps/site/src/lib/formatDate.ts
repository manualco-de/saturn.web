const LOCALE = "en-GB";

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString(LOCALE, { timeZone: "UTC" });

export const formatDateTime = (iso: string) =>
  new Date(iso).toLocaleString(LOCALE, { timeZone: "UTC" });
