const BASE58_ALPHABET = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
const DIGITS_PER_CHUNK = 8;
const CHUNK_RADIX = 58n ** BigInt(DIGITS_PER_CHUNK);

function encodeChunk(chunk: number): string {
  let digits = "";
  do {
    digits = BASE58_ALPHABET[chunk % 58]! + digits;
    chunk = Math.floor(chunk / 58);
  } while (chunk > 0);
  return digits;
}

export function encodeBase58Utf8(value: string): string {
  const bytes = new TextEncoder().encode(value);
  let leadingZeros = 0;
  while (bytes[leadingZeros] === 0) leadingZeros += 1;
  const prefix = "1".repeat(leadingZeros);
  if (leadingZeros === bytes.length) return prefix;

  const hex = Array.from(bytes.subarray(leadingZeros), (byte) => byte.toString(16).padStart(2, "0")).join("");
  let number = BigInt(`0x${hex}`);
  const chunks: string[] = [];
  // Eight digits fit in a safe integer and reduce the number of large integer divisions.
  while (number >= CHUNK_RADIX) {
    const chunk = Number(number % CHUNK_RADIX);
    chunks.push(encodeChunk(chunk).padStart(DIGITS_PER_CHUNK, "1"));
    number /= CHUNK_RADIX;
  }
  chunks.push(encodeChunk(Number(number)));
  return prefix + chunks.reverse().join("");
}

export function decodeBase58Utf8(value: string): string {
  const digits = value.replace(/\s+/g, "");
  let leadingZeros = 0;
  while (digits[leadingZeros] === "1") leadingZeros += 1;
  let number = 0n;
  for (let offset = leadingZeros; offset < digits.length; offset += DIGITS_PER_CHUNK) {
    const group = digits.slice(offset, offset + DIGITS_PER_CHUNK);
    let chunk = 0;
    for (const character of group) {
      const digit = BASE58_ALPHABET.indexOf(character);
      if (digit < 0) throw new Error("无效的 Base58 内容");
      chunk = chunk * 58 + digit;
    }
    number = number * (group.length === DIGITS_PER_CHUNK ? CHUNK_RADIX : 58n ** BigInt(group.length)) + BigInt(chunk);
  }

  let hex = number === 0n ? "" : number.toString(16);
  if (hex.length % 2 !== 0) hex = `0${hex}`;
  const bytes = new Uint8Array(leadingZeros + hex.length / 2);
  for (let index = leadingZeros; index < bytes.length; index += 1) {
    const offset = (index - leadingZeros) * 2;
    bytes[index] = Number.parseInt(hex.slice(offset, offset + 2), 16);
  }
  try {
    return new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes);
  } catch {
    throw new Error("无效的 Base58 内容");
  }
}
