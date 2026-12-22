export function tag(name: string, value: string | number): string {
  return `[${name}] ${value}`;
}

export function chars(n: number): string {
  return `${n} char${n === 1 ? "" : "s"}`;
}

export function bytes(text: string): number {
  return Buffer.byteLength(text, "utf8");
}
