/**
 * A phone or a tablet: a device WhatsApp can export a chat from. WhatsApp's
 * desktop and web apps can't, so a visitor on a computer has to make their
 * Wrapped from the phone that has the chat. The iPad that calls itself a
 * Mac counts as the tablet it is.
 *
 * @param {{ userAgent?: string, platform?: string, maxTouchPoints?: number }} [device]
 */
export function isMobileDevice(device = globalThis.navigator ?? {}) {
  const ua = (device.userAgent ?? "").toLowerCase();
  if (/iphone|ipad|ipod|android/.test(ua)) return true;
  return device.platform === "MacIntel" && (device.maxTouchPoints ?? 0) > 1;
}
