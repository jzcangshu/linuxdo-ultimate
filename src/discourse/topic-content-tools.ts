import { copyText, openInNewTab } from "../ui/browser-actions";
import { InlineBase64, INLINE_BASE64_SELECTOR } from "./inline-base64";

const POST_CONTENT_SELECTOR = ".topic-post .cooked";
const EXTERNAL_LINK_SELECTOR = "a.normal-external-link-icon[href]";
const EXTERNAL_RIGHT_BUTTON_EVENTS = ["pointerdown", "mousedown", "pointerup", "mouseup", "auxclick"] as const;

export class TopicContentTools {
  private active = false;
  private autoBase64Enabled = false;
  private externalLinksEnabled = false;
  private readonly inlineBase64: InlineBase64;
  private readonly pendingRoots = new Set<Element | Text>();
  private scanTimer: number | null = null;
  private scanAll = false;
  private copyStatus: HTMLElement | null = null;
  private statusTimer: number | null = null;

  constructor(private readonly win: Window, private readonly doc: Document) {
    this.inlineBase64 = new InlineBase64(doc);
  }

  setState(active: boolean, autoBase64Enabled: boolean, externalLinksEnabled: boolean): void {
    const wasDecoding = this.active && this.autoBase64Enabled;
    const wasListening = this.active && (this.autoBase64Enabled || this.externalLinksEnabled);
    const wasEnhancingLinks = this.active && this.externalLinksEnabled;
    const restore = this.autoBase64Enabled && !autoBase64Enabled;
    this.active = active;
    this.autoBase64Enabled = autoBase64Enabled;
    this.externalLinksEnabled = externalLinksEnabled;
    const decoding = active && autoBase64Enabled;
    const listening = active && (autoBase64Enabled || externalLinksEnabled);
    const enhanceLinks = active && externalLinksEnabled;

    if (listening !== wasListening) {
      if (listening) {
        this.win.addEventListener("click", this.handleClick, true);
        this.win.addEventListener("contextmenu", this.handleRightClick, true);
      } else {
        this.win.removeEventListener("click", this.handleClick, true);
        this.win.removeEventListener("contextmenu", this.handleRightClick, true);
        this.clearCopyStatus();
      }
    }
    if (enhanceLinks !== wasEnhancingLinks) {
      for (const type of EXTERNAL_RIGHT_BUTTON_EVENTS) {
        if (enhanceLinks) this.win.addEventListener(type, this.handleRightClick, true);
        else this.win.removeEventListener(type, this.handleRightClick, true);
      }
    }

    if (decoding !== wasDecoding) {
      if (decoding) {
        this.win.addEventListener("keydown", this.handleKey, true);
        this.scanAll = true;
        this.scheduleScan();
      } else {
        this.win.removeEventListener("keydown", this.handleKey, true);
        if (this.scanTimer !== null) this.win.clearTimeout(this.scanTimer);
        this.scanTimer = null;
        this.pendingRoots.clear();
        this.scanAll = false;
      }
    }
    if (restore) this.inlineBase64.restore();
  }

  handleMutations(records: MutationRecord[]): void {
    if (!this.active || !this.autoBase64Enabled || this.scanAll) return;
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (!node.isConnected) continue;
        if (node instanceof Text) {
          if (this.inlineBase64.canScan(node) && node.parentElement?.closest(POST_CONTENT_SELECTOR)) this.pendingRoots.add(node);
        } else if (node instanceof Element) {
          if (node.closest(POST_CONTENT_SELECTOR)) {
            if (this.inlineBase64.canScan(node)) this.pendingRoots.add(node);
          } else {
            for (const post of node.querySelectorAll(POST_CONTENT_SELECTOR)) this.pendingRoots.add(post);
          }
        }
      }
    }
    if (this.pendingRoots.size) this.scheduleScan();
  }

  private scheduleScan(): void {
    if (this.scanTimer !== null) return;
    this.scanTimer = this.win.setTimeout(() => {
      this.scanTimer = null;
      if (this.scanAll) {
        this.scanAll = false;
        for (const post of this.doc.querySelectorAll(POST_CONTENT_SELECTOR)) this.inlineBase64.scan(post);
      } else {
        for (const root of this.pendingRoots) {
          const element = root instanceof Text ? root.parentElement : root;
          if (root.isConnected && element?.closest(POST_CONTENT_SELECTOR)) this.inlineBase64.scan(root);
        }
      }
      this.pendingRoots.clear();
    }, 0);
  }

  private externalLink(target: Element): string | null {
    const link = target.closest<HTMLAnchorElement>(EXTERNAL_LINK_SELECTOR);
    if (!link?.closest(POST_CONTENT_SELECTOR)) return null;
    if ((link.protocol !== "http:" && link.protocol !== "https:") || link.hostname === this.win.location.hostname) return null;
    return link.href;
  }

  private readonly handleClick = (event: MouseEvent): void => {
    if (event.button !== 0 || event.defaultPrevented || !(event.target instanceof Element)) return;
    const plain = this.autoBase64Enabled ? event.target.closest(INLINE_BASE64_SELECTOR) : null;
    if (plain) {
      const selection = this.doc.getSelection();
      if (!selection || selection.isCollapsed || !selection.containsNode(plain, true)) this.copy(event, plain.textContent ?? "");
      return;
    }
    if (!this.externalLinksEnabled) return;
    const url = this.externalLink(event.target);
    if (!url) return;
    // Window capture prevents the forum from receiving this click and creating its warning dialog.
    event.stopImmediatePropagation();
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    openInNewTab(this.doc, url);
  };

  private readonly handleRightClick = (event: MouseEvent): void => {
    if (event.button !== 2 || !(event.target instanceof Element)) return;
    const isContextMenu = event.type === "contextmenu";
    if (isContextMenu && this.autoBase64Enabled) {
      const decoded = event.target.closest<HTMLElement>(INLINE_BASE64_SELECTOR);
      if (decoded) {
        event.preventDefault();
        event.stopImmediatePropagation();
        this.inlineBase64.restoreOne(decoded);
        return;
      }
    }
    if (!this.externalLinksEnabled) return;
    const url = this.externalLink(event.target);
    if (!url) return;
    if (isContextMenu) {
      this.copy(event, url);
      return;
    }
    // Keep forum handlers from opening a modal before the browser requests its menu.
    event.preventDefault();
    event.stopImmediatePropagation();
  };

  private readonly handleKey = (event: KeyboardEvent): void => {
    if ((event.key !== "Enter" && event.key !== " ") || event.repeat || !(event.target instanceof Element)) return;
    if (event.target.matches(INLINE_BASE64_SELECTOR)) this.copy(event, event.target.textContent ?? "");
  };

  private copy(event: Event, text: string): void {
    event.preventDefault();
    event.stopImmediatePropagation();
    void copyText(this.doc, text).then((copied) => {
      if (this.active) this.showCopyStatus(copied ? "已复制" : "复制失败");
    });
  }

  private showCopyStatus(text: string): void {
    if (!this.copyStatus) {
      this.copyStatus = this.doc.createElement("div");
      this.copyStatus.className = "ldu-post-copy-status";
      this.copyStatus.setAttribute("role", "status");
      this.doc.body.append(this.copyStatus);
    }
    this.copyStatus.textContent = text;
    if (this.statusTimer !== null) this.win.clearTimeout(this.statusTimer);
    this.statusTimer = this.win.setTimeout(() => this.clearCopyStatus(), 1200);
  }

  private clearCopyStatus(): void {
    if (this.statusTimer !== null) this.win.clearTimeout(this.statusTimer);
    this.statusTimer = null;
    this.copyStatus?.remove();
    this.copyStatus = null;
  }
}
