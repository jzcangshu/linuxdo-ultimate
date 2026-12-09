// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { installTopicTools } from "../src/discourse/topic-tools";
import { encodeBase64Utf8 } from "../src/ui/base64-tool";

const PLAINTEXT = ".ldu-inline-base64";
const EXTERNAL = "https://example.org/path?q=hello#fragment";

function addPost(content: string): HTMLElement {
  const post = document.createElement("article");
  post.className = "topic-post";
  post.innerHTML = `<div class="cooked">${content}</div>`;
  document.querySelector(".post-stream")!.append(post);
  return post;
}

function mouse(target: Element, type = "click", options: MouseEventInit = {}): MouseEvent {
  const event = new MouseEvent(type, { bubbles: true, cancelable: true, ...options });
  target.dispatchEvent(event);
  return event;
}

describe("topic content tools", () => {
  const writeText = vi.fn<(text: string) => Promise<void>>();

  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal("__LDU_TEST_MODE__", true);
    history.replaceState(null, "", "/t/topic/123/1");
    document.body.innerHTML = '<div class="post-stream"></div>';
    writeText.mockReset().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });
  });

  afterEach(() => {
    window.__LDU_TOPIC_TOOLS__?.stop();
    Reflect.deleteProperty(window, "__LDU_TOPIC_TOOLS__");
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    document.body.replaceChildren();
    history.replaceState(null, "", "/");
  });

  it("opens only marked off-site links before the forum click handler and preserves modified clicks", () => {
    const post = addPost(`
      <a id="external" class="normal-external-link-icon" href="${EXTERNAL}"><span>外链</span></a>
      <a id="internal" class="normal-external-link-icon" href="/t/topic/456">站内</a>
      <a id="unmarked" href="${EXTERNAL}">无箭头</a>
      <a id="other-protocol" class="normal-external-link-icon" href="mailto:demo@example.org">邮件</a>
    `);
    const nativeClick = vi.fn((event: Event) => event.preventDefault());
    const opened: Array<{ url: string; target: string; rel: string }> = [];
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (this: HTMLAnchorElement) {
      opened.push({ url: this.href, target: this.target, rel: this.rel });
    });
    post.addEventListener("click", nativeClick, true);
    installTopicTools();

    const direct = mouse(post.querySelector("#external span")!);
    expect(direct.defaultPrevented).toBe(true);
    expect(nativeClick).not.toHaveBeenCalled();
    expect(opened).toEqual([{ url: EXTERNAL, target: "_blank", rel: "noopener noreferrer" }]);
    expect(post.querySelector("#external")?.getAttribute("target")).toBeNull();

    const modified = mouse(post.querySelector("#external")!, "click", { ctrlKey: true });
    expect(modified.defaultPrevented).toBe(false);
    expect(opened).toHaveLength(1);
    for (const selector of ["#internal", "#unmarked", "#other-protocol"]) mouse(post.querySelector(selector)!);
    expect(nativeClick).toHaveBeenCalledTimes(3);
    expect(opened).toHaveLength(1);
  });

  it("copies the exact href of a newly inserted external link and lets the internal context menu through", async () => {
    const controller = installTopicTools({ autoBase64Enabled: false });
    const post = addPost(`
      <a class="normal-external-link-icon" href="${EXTERNAL}"><em>自定义链接文字</em></a>
      <a href="/t/topic/456">站内</a>
    `);
    const copy = mouse(post.querySelector("em")!, "contextmenu", { button: 2 });
    const internal = mouse(post.querySelector('a[href^="/"]')!, "contextmenu", { button: 2 });
    expect(copy.defaultPrevented).toBe(true);
    expect(internal.defaultPrevented).toBe(false);
    expect(writeText).toHaveBeenCalledExactlyOnceWith(EXTERNAL);
    await vi.waitFor(() => expect(document.querySelector('[role="status"]')?.textContent).toBe("已复制"));

    controller.setConfig({ externalLinksEnabled: false });
    expect(mouse(post.querySelector("em")!, "contextmenu", { button: 2 }).defaultPrevented).toBe(false);
    expect(writeText).toHaveBeenCalledOnce();
  });

  it("blocks the forum throughout an external right-click gesture and copies exactly once", () => {
    const post = addPost(`<a class="normal-external-link-icon" href="${EXTERNAL}">外链</a><a href="/t/topic/456">站内</a>`);
    const [external, internal] = [...post.querySelectorAll("a")];
    const native = vi.fn();
    const gesture = ["pointerdown", "mousedown", "pointerup", "mouseup", "contextmenu", "auxclick"];
    for (const type of gesture) post.addEventListener(type, native, true);
    installTopicTools({ autoBase64Enabled: false });

    for (const type of gesture) expect(mouse(external!, type, { button: 2 }).defaultPrevented, type).toBe(true);
    expect(native).not.toHaveBeenCalled();
    expect(writeText).toHaveBeenCalledExactlyOnceWith(EXTERNAL);

    for (const type of gesture) expect(mouse(internal!, type, { button: 2 }).defaultPrevented, type).toBe(false);
    expect(native).toHaveBeenCalledTimes(gesture.length);
    expect(writeText).toHaveBeenCalledOnce();
  });

  it("renders readable Base64 as inert copyable text and leaves normal text, links, and inputs intact", async () => {
    const literal = "<b>这只是文本</b>";
    const urlSafe = encodeBase64Utf8("😀 test").replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
    const literalToken = encodeBase64Utf8(literal);
    const post = addPost(`
      <p id="mixed">正文：SGVsbG8=，${urlSafe}；<code>${literalToken}</code> 和 YQ==。</p>
      <p id="invalid">release YR== /w== AA== eHl6 TG9s abc.SGVsbG8=.def https://example.org/?value=SGVsbG8=</p>
      <a href="/t/topic/456">${literalToken}</a><button>${literalToken}</button>
      <span contenteditable="true">${literalToken}</span>
    `);
    document.body.prepend(Object.assign(document.createElement("p"), { id: "outside", textContent: literalToken }));
    installTopicTools();
    await vi.runOnlyPendingTimersAsync();

    const decoded = [...post.querySelectorAll<HTMLElement>(PLAINTEXT)];
    expect(decoded.map((node) => node.textContent)).toEqual(["Hello", "😀 test", literal, "a"]);
    expect(post.querySelector("#mixed")?.textContent).toBe(`正文：Hello，😀 test；${literal} 和 a。`);
    expect(post.querySelector("b")).toBeNull();
    expect(post.querySelector("#invalid")?.textContent).toContain("YR== /w== AA== eHl6 TG9s abc.SGVsbG8=.def");
    expect(post.querySelector("a")?.textContent).toBe(literalToken);
    expect(post.querySelector("button")?.textContent).toBe(literalToken);
    expect(post.querySelector("[contenteditable]")?.textContent).toBe(literalToken);
    expect(document.querySelector("#outside")?.textContent).toBe(literalToken);
    expect(decoded[2]?.title).toBe("左键复制明文，右键恢复原文");
    mouse(decoded[2]!);
    decoded[0]?.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, cancelable: true, key: "Enter" }));
    expect(writeText.mock.calls).toEqual([[literal], ["Hello"]]);
  });

  it("restores only the right-clicked encoding and remembers the restored text across rescans", async () => {
    const post = addPost('<p><em>SGVsbG8=</em> 和 <strong>5L2g5aW9</strong></p>');
    const controller = installTopicTools({ externalLinksEnabled: false });
    await vi.runOnlyPendingTimersAsync();

    const emphasis = post.querySelector("em")!;
    const decoded = emphasis.querySelector(PLAINTEXT)!;
    const nativeMenu = vi.fn();
    post.addEventListener("contextmenu", nativeMenu);
    expect(decoded.textContent).toBe("Hello");
    expect(mouse(decoded, "contextmenu", { button: 2 }).defaultPrevented).toBe(true);
    expect(nativeMenu).not.toHaveBeenCalled();
    expect(writeText).not.toHaveBeenCalled();
    expect(emphasis.textContent).toBe("SGVsbG8=");
    expect(emphasis.childElementCount).toBe(0);
    expect(post.querySelector(`strong ${PLAINTEXT}`)?.textContent).toBe("你好");
    await vi.runOnlyPendingTimersAsync();

    controller.setActive(false);
    controller.setActive(true);
    await vi.runOnlyPendingTimersAsync();
    expect(emphasis.textContent).toBe("SGVsbG8=");
    expect(mouse(emphasis, "contextmenu", { button: 2 }).defaultPrevented).toBe(false);
    expect(nativeMenu).toHaveBeenCalledOnce();
  });

  it("decodes added text and wrapped blocks, pauses observers with the frame, and restores originals on disable", async () => {
    document.body.insertAdjacentHTML("beforeend", '<div data-identifier="post-text-selection-toolbar"><div class="quote-button"><div class="buttons"></div></div></div>');
    const controller = installTopicTools();
    await vi.runOnlyPendingTimersAsync();
    const first = addPost('<p>新楼层：aGVsbG8</p>');
    await vi.runOnlyPendingTimersAsync();
    expect(first.querySelector(PLAINTEXT)?.textContent).toBe("hello");

    const section = first.querySelector("p")!;
    section.replaceChildren(document.createTextNode("编辑后：5L2g5aW9"));
    await vi.runOnlyPendingTimersAsync();
    expect(section.textContent).toBe("编辑后：你好");

    controller.setActive(false);
    const plain = "在折行边界解码中文。".repeat(7);
    const wrapped = encodeBase64Utf8(plain).match(/.{1,64}/g)!.join("\n");
    const second = addPost(`<pre><code>${wrapped}</code></pre>`);
    await vi.runOnlyPendingTimersAsync();
    expect(second.querySelector(PLAINTEXT)).toBeNull();
    controller.setActive(true);
    await vi.runOnlyPendingTimersAsync();
    expect(second.querySelectorAll(PLAINTEXT)).toHaveLength(1);
    expect(second.querySelector(PLAINTEXT)?.textContent).toBe(plain);

    controller.setConfig({ autoBase64Enabled: false });
    expect(section.textContent).toBe("编辑后：5L2g5aW9");
    expect(second.querySelector("code")?.textContent).toBe(wrapped);
    expect(document.querySelector(PLAINTEXT)).toBeNull();
    expect(document.querySelector(".ldu-base64-trigger")).not.toBeNull();
    controller.setConfig({ autoBase64Enabled: true, base64Enabled: false });
    await vi.runOnlyPendingTimersAsync();
    expect(section.textContent).toBe("编辑后：你好");
    expect(second.querySelector(PLAINTEXT)?.textContent).toBe(plain);
    expect(document.querySelector(".ldu-base64-trigger")).toBeNull();
  });
});
