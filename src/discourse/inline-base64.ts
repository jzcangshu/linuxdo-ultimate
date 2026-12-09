import { decodeBase64Utf8, encodeBase64Utf8 } from "../ui/base64-tool";

export const INLINE_BASE64_SELECTOR = ".ldu-inline-base64[data-ldu-base64-original]";

const SKIP_TEXT_SELECTOR = `a, button, select, textarea, script, style, svg, [contenteditable], ${INLINE_BASE64_SELECTOR}`;
const BASE64_TOKEN = /[A-Za-z0-9+/_-]+=*/g;
const MAX_ENCODED_LENGTH = 32_768;
const NON_PRINTING = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f]/;

function decodeCandidate(token: string): string | null {
  if (token.length < 4 || token.length > MAX_ENCODED_LENGTH || token.length % 4 === 1) return null;
  const padded = token.endsWith("=");
  if (!padded && (token.length < 6 || !/[0-9+/_-]|[a-z][A-Z]/.test(token))) return null;
  try {
    const decoded = decodeBase64Utf8(token);
    if (!decoded.trim() || NON_PRINTING.test(decoded)) return null;
    const canonical = encodeBase64Utf8(decoded);
    const normalized = token.replaceAll("-", "+").replaceAll("_", "/");
    return normalized === (padded ? canonical : canonical.replace(/=+$/, "")) ? decoded : null;
  } catch {
    return null;
  }
}

function isPartOfAddress(source: string, start: number, end: number): boolean {
  const left = source.slice(Math.max(0, start - 2), start);
  const right = source.slice(end, end + 2);
  return /[=@%]$|[\w-]\.$/.test(left) || /^[@%]|^\.[\w-]/.test(right);
}

function findWrappedBase64(source: string): string | null {
  if (!source.includes("\n") || source.length > MAX_ENCODED_LENGTH) return null;
  const lines = source.split(/\r?\n/);
  const width = lines[0]?.length;
  if (width !== 64 && width !== 76) return null;
  const last = lines.at(-1)!;
  if (last.length > width || !/^[A-Za-z0-9+/_-]+={0,2}$/.test(last)) return null;
  if (!lines.slice(0, -1).every((line) => line.length === width && /^[A-Za-z0-9+/_-]+$/.test(line))) return null;
  return decodeCandidate(lines.join(""));
}

export class InlineBase64 {
  private readonly scannedText = new WeakSet<Text>();

  constructor(private readonly doc: Document) {}

  canScan(root: Element | Text): boolean {
    if (root instanceof Text && (root.length < 4 || this.scannedText.has(root))) return false;
    const container = root instanceof Text ? root.parentElement : root;
    return Boolean(container && !container.closest(SKIP_TEXT_SELECTOR));
  }

  scan(root: Element | Text): void {
    if (!this.canScan(root)) return;
    if (root instanceof Text) {
      this.scanText(root);
      return;
    }
    const walker = this.doc.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, (node) => {
      if (node instanceof Text) return NodeFilter.FILTER_ACCEPT;
      return (node as Element).matches(SKIP_TEXT_SELECTOR) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP;
    });
    // Advance the walker before changing the current text node's position in the tree.
    let text = walker.nextNode() as Text | null;
    while (text) {
      const next = walker.nextNode() as Text | null;
      this.scanText(text);
      text = next;
    }
  }

  restore(): void {
    for (const decoded of this.doc.querySelectorAll<HTMLElement>(INLINE_BASE64_SELECTOR)) {
      decoded.replaceWith(decoded.dataset.lduBase64Original!);
    }
  }

  restoreOne(decoded: HTMLElement): void {
    const original = decoded.dataset.lduBase64Original;
    if (original !== undefined) decoded.replaceWith(this.createScannedText(original));
  }

  private scanText(text: Text): void {
    if (text.length < 4 || this.scannedText.has(text)) return;
    this.scannedText.add(text);
    const source = text.data;
    const trimmed = source.trim();
    const wrapped = findWrappedBase64(trimmed);
    if (wrapped !== null) {
      const start = source.indexOf(trimmed);
      const fragment = this.doc.createDocumentFragment();
      this.appendCheckedText(fragment, source.slice(0, start));
      fragment.append(this.makePlaintext(trimmed, wrapped));
      this.appendCheckedText(fragment, source.slice(start + trimmed.length));
      text.replaceWith(fragment);
      return;
    }

    let fragment: DocumentFragment | null = null;
    let offset = 0;
    for (const match of source.matchAll(BASE64_TOKEN)) {
      const token = match[0];
      const start = match.index;
      const end = start + token.length;
      if (token.length < 4 || isPartOfAddress(source, start, end)) continue;
      const decoded = decodeCandidate(token);
      if (decoded === null) continue;
      fragment ??= this.doc.createDocumentFragment();
      this.appendCheckedText(fragment, source.slice(offset, start));
      fragment.append(this.makePlaintext(token, decoded));
      offset = end;
    }
    if (fragment) {
      this.appendCheckedText(fragment, source.slice(offset));
      text.replaceWith(fragment);
    }
  }

  private appendCheckedText(fragment: DocumentFragment, value: string): void {
    if (value) fragment.append(this.createScannedText(value));
  }

  private createScannedText(value: string): Text {
    const text = this.doc.createTextNode(value);
    this.scannedText.add(text);
    return text;
  }

  private makePlaintext(original: string, decoded: string): HTMLElement {
    const plain = this.doc.createElement("span");
    plain.className = "ldu-inline-base64";
    plain.dataset.lduBase64Original = original;
    plain.tabIndex = 0;
    plain.setAttribute("role", "button");
    plain.title = "左键复制明文，右键恢复原文";
    plain.textContent = decoded;
    return plain;
  }
}
