export const NEXORA_PHONE = "+91 8688623578";
export const NEXORA_WHATSAPP = "918688623578";

export function whatsappUrl(course?: string) {
  const message = course
    ? `Hello Nexora Institute! I am interested in the ${course} programme. Please share more details.`
    : "Hello Nexora Institute! I am interested in your AI and Technology programmes. Please share more details.";
  return `https://wa.me/${NEXORA_WHATSAPP}?text=${encodeURIComponent(message)}`;
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}
