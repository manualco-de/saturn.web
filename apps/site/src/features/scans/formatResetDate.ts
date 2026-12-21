export const formatResetDate = (resetsAt: string) =>
  new Date(resetsAt).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
