export const trackEvent = (
  name: string,
  data: Record<string, unknown> = {}
) => {
  if (typeof window !== "undefined") {
    console.log("TRACK:", name, data);

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: name,
      ...data,
    });
  }
};
