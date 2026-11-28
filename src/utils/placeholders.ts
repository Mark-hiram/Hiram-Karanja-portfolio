export function hasPlaceholder(value?: string | null): boolean {
  if (!value) return false;
  return /\[[^\]]*\]/.test(value);
}

export function validText(value?: string | null): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim();
  if (!trimmed || hasPlaceholder(trimmed)) return undefined;
  return trimmed;
}
