export function normalizeInput(input: string): string {
  return input.replace(/\s+/g, " ").trim();
}

export function isInputTooShort(input: string): boolean {
  return normalizeInput(input).length < 2;
}

