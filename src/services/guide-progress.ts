export function readCompletedSteps(storageKey: string): string[] {
  const stored = window.localStorage.getItem(storageKey);
  if (!stored) {
    return [];
  }
  const parsed: unknown = JSON.parse(stored);
  return Array.isArray(parsed)
    ? parsed.filter((item) => typeof item === "string")
    : [];
}

export function writeCompletedSteps(
  storageKey: string,
  stepIds: string[],
): void {
  window.localStorage.setItem(storageKey, JSON.stringify(stepIds));
}
