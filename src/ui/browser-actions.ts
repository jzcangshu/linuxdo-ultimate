export function openInNewTab(doc: Document, url: string): void {
  const anchor = doc.createElement("a");
  anchor.href = url;
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
  anchor.click();
}

export async function copyText(doc: Document, text: string, output?: HTMLTextAreaElement): Promise<boolean> {
  try {
    const clipboard = doc.defaultView?.navigator.clipboard;
    if (clipboard) {
      await clipboard.writeText(text);
      return true;
    }
  } catch { /* Use the document's copy command when clipboard access is unavailable. */ }

  if (!doc.body || !doc.execCommand) return false;
  const field = output ?? doc.createElement("textarea");
  const previousFocus = doc.activeElement as HTMLElement | null;
  if (!output) {
    field.value = text;
    field.readOnly = true;
    field.style.cssText = "position: fixed; opacity: 0; pointer-events: none;";
    doc.body.append(field);
  }
  try {
    field.focus({ preventScroll: true });
    field.select();
    return doc.execCommand("copy");
  } catch {
    return false;
  } finally {
    if (!output) {
      field.remove();
      previousFocus?.focus?.({ preventScroll: true });
    }
  }
}
