export type Draft = { name: string; count: number }
export type Registration = Draft & { id: string }

export function isSeatCountValid(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= 5
}

export function makeDraft(name: string, count: unknown): Draft | null {
  const cleanName = name.trim()
  return cleanName && isSeatCountValid(count) ? { name: cleanName, count } : null
}
